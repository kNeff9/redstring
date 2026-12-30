from dotenv import load_dotenv
import json
import os
import anthropic
from news_objects import *
from news_objects.categories import CATEGORIES

load_dotenv()

claude_key = os.getenv("ANTHROPIC_API_KEY")

client = anthropic.Anthropic()


TITLE_RULES = """a headline for the story, 2 to 6 words long, in title case, with no period at the end"""

IMAGE_SEARCH_RULES = """what to type into the Wikimedia Commons search box to find a photo for the story, 1 to 4 words
    long. Name the main person, place, organization or object in the story, such as "Jerome Powell" or "Strait of Hormuz".
    Commons matches words literally, so don't describe an event, a mood or an abstract idea"""


def ask_for_json(content, properties, max_tokens=1500):

    """Asks Claude for an object with exactly these properties, and returns it as a dict"""

    message = client.messages.create(
        model="claude-haiku-4-5",
        max_tokens=max_tokens,
        messages=[
            {
                "role": "user",
                "content": content
            }
        ],
        output_config={
            "format": {
                "type": "json_schema",
                "schema": {
                    "type": "object",
                    "properties": properties,
                    "required": list(properties),
                    "additionalProperties": False
                }
            }
        },
    )

    if message.stop_reason != "end_turn":
        raise RuntimeError(f"Claude did not finish its answer: {message.stop_reason}")

    return json.loads(message.content[0].text)


# Summarizes a set of articles on the same event.
# Returns a dict with title, summary and image_search
def summarize_articles(articles):

    prompt = f"""

    Your job is to summarize a set of news articles in up to 4 sentences. In this summary, you should use AT MOST one quote from the articles,
    and you should not directly copy so as to avoid plagiarism. 
    Return:
    - summary: the summary text, nothing else
    - title: {TITLE_RULES}
    - image_search: {IMAGE_SEARCH_RULES}

    These are the articles:

    """

    article_context = []

    article_context.append({
        "type" : "text",
        "text": prompt
    })

    for i in range(len(articles)):

        article_context.append(

            
            {
                "type": "document",
                "source": {"type": "text", "media_type": "text/plain", "data": articles[i]},
                "title": f'Article {i+1}'
            }
        )

    return ask_for_json(article_context, {
        "title": {"type": "string"},
        "summary": {"type": "string"},
        "image_search": {"type": "string"},
    })


# Titles a story that was saved before stories had titles.
# Returns a dict with title and image_search
def describe_story(story_text):

    prompt = f"""
    Below is a news story. Return:
    - title: {TITLE_RULES}
    - image_search: {IMAGE_SEARCH_RULES}

    The story:

    {story_text}
    """

    return ask_for_json(prompt, {
        "title": {"type": "string"},
        "image_search": {"type": "string"},
    })


# Names and categorizes a timeline given its first story.
# Returns a dict with title and category
def generate_timeline_details(story_text):

    prompt = f"""
    You are an experienced Journalist and headline writer who is trying to prepare a news timeline that could
    possibly brew from a story. The given story will be the first in the timeline of events. Return:
    - title: a short headline for the timeline based off of the given story, no more than 8 words
    - category: the one section of a news site that the timeline fits best. Use World for international affairs and
      conflicts, and Politics for elections, lawmaking and domestic government. Prefer a more specific section, such as
      Health or Climate, when the story is mainly about that subject

    The story:

    {story_text}
    """

    return ask_for_json(prompt, {
        "title": {"type": "string"},
        "category": {"type": "string", "enum": CATEGORIES},
    })


# Picks the photo that fits a story, going by what the photos' pages say.
# Returns a position in descriptions, or None when no photo fits
def choose_image(title, story_text, descriptions):

    photos = "\n".join(f"{i + 1}. {text}" for i, text in enumerate(descriptions))

    prompt = f"""
    Choose a file photo to run next to a news story. You only see what each photo's page says about it.

    A photo fits if it clearly shows the main person, place, organization or kind of thing that the story is about.
    It does not fit if it shows someone else with a similar name, a different place, or an unrelated or much older event
    that readers could mistake for this one. A wrong photo is worse than no photo, so answer 0 if none clearly fits.

    The story: {title}
    {story_text}

    The photos:
    {photos}

    Return choice: the number of the best photo, or 0.
    """

    choice = ask_for_json(prompt, {"choice": {"type": "integer"}}, max_tokens=100)["choice"]

    return choice - 1 if 1 <= choice <= len(descriptions) else None
