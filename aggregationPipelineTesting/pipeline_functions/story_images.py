import time
import requests
from bs4 import BeautifulSoup
from llmFunctions.cluster_summary import choose_image

# Finds a free photo for a story on Wikimedia Commons. No API key is needed, but
# Wikimedia limits how fast it can be asked, and wants each app to name itself.

COMMONS_API = "https://commons.wikimedia.org/w/api.php"
WIKIPEDIA_API = "https://en.wikipedia.org/w/api.php"

HEADERS = {"User-Agent": "NewsTimelinePipeline/1.0"}

# Licenses that allow reuse on any site, as long as the credit is shown
FREE_LICENSES = ("cc0", "cc by", "public domain", "pd")

IMAGE_WIDTH = 960
MAX_CANDIDATES = 10
MAX_TRIES = 3


def plain_text(html, max_length=300):

    """Commons sends authors and descriptions as HTML"""

    text = " ".join(BeautifulSoup(html, "html.parser").get_text(" ").split())

    return text if len(text) <= max_length else text[:max_length].rstrip() + "..."


def ask_for_files(api, search):

    """The files that one request finds, with what read_candidate() needs to know about each"""

    params = {
        "action": "query",
        "format": "json",
        "formatversion": 2,
        "prop": "imageinfo",
        "iiprop": "url|mime|extmetadata",
        "iiurlwidth": IMAGE_WIDTH,
        "iiextmetadatafilter": "Artist|ImageDescription|DateTimeOriginal|LicenseShortName|LicenseUrl",
        "iiextmetadatalanguage": "en",
        **search,
    }

    for attempt in range(MAX_TRIES):

        response = requests.get(api, params=params, headers=HEADERS, timeout=20)

        # 429 means too many requests, and says how many seconds to wait
        if response.status_code == 429:

            problem = "too many requests"
            retry_after = response.headers.get("Retry-After", "")
            wait = min(int(retry_after), 90) + 1 if retry_after.isdigit() else 30

        else:

            response.raise_for_status()
            result = response.json()

            # A busy search also answers 200, with an error in place of the results
            if "error" not in result:
                return result.get("query", {}).get("pages", [])

            problem = result["error"].get("info", "unknown error")
            wait = 5

        if attempt < MAX_TRIES - 1:
            time.sleep(wait)

    raise RuntimeError(f"Wikimedia: {problem}")


def search_commons(phrase):

    """The raw search results for a phrase, best match first"""

    pages = ask_for_files(COMMONS_API, {
        "generator": "search",
        "gsrnamespace": 6, # Files
        "gsrsearch": f"{phrase} filemime:image/jpeg filew:>{IMAGE_WIDTH}",
        "gsrlimit": MAX_CANDIDATES,
    })

    return sorted(pages, key=lambda page: page["index"])


def article_photos(phrase):

    """The Commons photos in the Wikipedia article named by a phrase, or an empty list
    when there is no such article. This looks the article up without searching."""

    pages = ask_for_files(WIKIPEDIA_API, {
        "titles": phrase.replace("|", " "), # A | would ask for two articles
        "redirects": 1,
        "generator": "images",
        "gimlimit": 50,
    })

    # Leaves out icons and maps, and files that only Wikipedia itself may use
    return [page for page in pages if page.get("imagerepository") == "shared"
            and (page.get("imageinfo") or [{}])[0].get("mime") == "image/jpeg"]


def find_photos(phrase):

    """Searches Commons, or uses the subject's Wikipedia article when the search is down.

    All scripts that aren't logged in share a few places in the Commons search, so it can be
    too busy however slowly we ask. Looking up an article doesn't use those places."""

    try:
        return search_commons(phrase)

    except Exception as error:

        print("Commons search failed for", phrase, "-", error, "- trying its Wikipedia article")
        return article_photos(phrase)


def read_candidate(page):

    """One search result as an image to save, or None if it can't be used"""

    info = (page.get("imageinfo") or [{}])[0]
    details = {name: str(item["value"]) for name, item in info.get("extmetadata", {}).items()}

    license_name = plain_text(details.get("LicenseShortName", ""))

    if not info.get("thumburl") or not license_name.lower().startswith(FREE_LICENSES):
        return None

    name = page["title"].removeprefix("File:").rsplit(".", 1)[0]
    taken = plain_text(details.get("DateTimeOriginal", ""), 40)

    return {
        "url": info["thumburl"].split("?")[0], # Without Wikimedia's tracking parameters
        "page_url": info["descriptionurl"],
        "credit": plain_text(details.get("Artist", ""), 120) or "Unknown author",
        "license": license_name,
        "license_url": details.get("LicenseUrl") or None,
        "description": f"{name}. Taken: {taken or 'unknown'}. {plain_text(details.get('ImageDescription', ''))}",
    }


def find_story_image(title, story_text, phrase):

    """A free image for a story, or None when nothing fits. A story is still worth
    saving without its image, so problems are printed and never stop the pipeline."""

    try:

        candidates = [read_candidate(page) for page in find_photos(phrase)]
        candidates = [candidate for candidate in candidates if candidate]

        if not candidates:
            print("No free images for:", phrase)
            return None

        choice = choose_image(title, story_text, [c["description"] for c in candidates])

        if choice is None:
            print("No fitting image for:", phrase)
            return None

        return candidates[choice]

    except Exception as error:

        print("Image search failed for", phrase, "-", error)
        return None
