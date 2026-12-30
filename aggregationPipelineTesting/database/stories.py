import psycopg2
from database.config import load_config


# Columns in story table:
# id | timeline_id | content | centroid | date | title | image_search | image_url |
# image_page_url | image_credit | image_license | image_license_url
#
# The articles behind a story are in story_sources: story_id | url | outlet | title

IMAGE_COLUMNS = ('url', 'page_url', 'credit', 'license', 'license_url')


def image_values(image):

    """The image columns of a story, all empty when it has no image"""

    return [image[name] if image else None for name in IMAGE_COLUMNS]


def insert_story(story):

    """Inserting a new story into stories postgres table"""


    # Date is automatically added via DEFAULT
    sql = """INSERT INTO stories (id, timeline_id, centroid, content, title, image_search,
                image_url, image_page_url, image_credit, image_license, image_license_url)
            VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s);"""

    source_sql = """INSERT INTO story_sources (story_id, url, outlet, title)
            VALUES (%s, %s, %s, %s)
            ON CONFLICT DO NOTHING;"""
    
    config = load_config()

    try:

        with psycopg2.connect(**config) as conn:

            with conn.cursor() as cur:

                cur.execute(sql, (
                    str(story.id),
                    str(story.timeline_id),
                    story.centroid.tolist(),
                    story.text,
                    story.title,
                    story.image_search,
                    *image_values(story.image)
                ))

                for source in story.sources:

                    cur.execute(source_sql, (
                        str(story.id),
                        source['url'],
                        source['outlet'],
                        source['title']
                    ))

                conn.commit()
    
    except (Exception, psycopg2.DatabaseError) as Error:

        print(Error)



def latest_timeline_stories(timeline_id: str):

    """Given a timeline, I get at most 3 of the latest stories in the timeline.
    This is for context when the llm is deciding on whether a story fits in a timeline candidate."""

    sql = """SELECT * FROM stories
            WHERE timeline_id = %s
            ORDER BY date DESC
            LIMIT 3;"""


    config = load_config()

    try:

        with psycopg2.connect(**config) as conn:

            with conn.cursor() as cur:

                cur.execute(sql, (
                    timeline_id,
                ))
                
                return cur.fetchall()

    except (Exception, psycopg2.DatabaseError) as Error:

        print(Error)