from database.config import load_config
from database.stories import image_values
from llmFunctions.cluster_summary import describe_story, generate_timeline_details
from pipeline_functions.story_images import find_story_image
import psycopg2

"""

Fills in titles, images and categories for stories and timelines that were saved before
the database had them. Run it once, after the migration:

    python backfill.py

Everything is saved as it goes, so it can be stopped and run again. A second run only looks at
what is still missing, including stories that have no image yet.

Source links can't be filled in, because older stories never recorded their articles.

"""


def backfill_stories(conn):

    with conn.cursor() as cur:

        cur.execute("""SELECT id, content, title, image_search FROM stories
                    WHERE content IS NOT NULL AND (title IS NULL OR image_url IS NULL)
                    ORDER BY date DESC;""")

        stories = cur.fetchall()

    for number, (story_id, content, title, image_search) in enumerate(stories, start=1):

        if title is None or image_search is None:

            details = describe_story(content)
            title = title or details["title"]
            image_search = details["image_search"]

        image = find_story_image(title, content, image_search)

        with conn.cursor() as cur:

            cur.execute("""UPDATE stories SET title = %s, image_search = %s, image_url = %s,
                        image_page_url = %s, image_credit = %s, image_license = %s, image_license_url = %s
                        WHERE id = %s;""", (title, image_search, *image_values(image), story_id))

        conn.commit()

        print(f"Story {number}/{len(stories)}: {title} ({'image found' if image else 'no image'})")


def backfill_timelines(conn):

    with conn.cursor() as cur:

        # Each timeline with its first story, which is what new timelines are categorized by
        cur.execute("""SELECT DISTINCT ON (t.id) t.id, t.title, s.content
                    FROM timelines t JOIN stories s ON s.timeline_id = t.id
                    WHERE t.category IS NULL AND s.content IS NOT NULL
                    ORDER BY t.id, s.date;""")

        timelines = cur.fetchall()

    for timeline_id, title, content in timelines:

        # The timeline keeps the title it already has
        category = generate_timeline_details(f"{title}\n\n{content}")["category"]

        with conn.cursor() as cur:

            cur.execute("UPDATE timelines SET category = %s WHERE id = %s;", (category, timeline_id))

        conn.commit()

        print(f"Timeline: {title} ({category})")


if __name__ == '__main__':

    conn = psycopg2.connect(**load_config())

    try:
        backfill_timelines(conn)
        backfill_stories(conn)
    finally:
        conn.close()
