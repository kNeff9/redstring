import psycopg2
from psycopg2.extras import RealDictCursor
from database.config import load_config

def fetch_timeline_stories(timeline_id: str):

    """Getting all stories from timeline with id"""

    # sources is a JSON list with one entry per article behind the story
    sql = """SELECT id, content, date, title, image_url, image_page_url,
                image_credit, image_license, image_license_url,
                (SELECT COALESCE(json_agg(json_build_object(
                        'outlet', outlet, 'url', url, 'title', src.title
                    ) ORDER BY outlet, url), '[]')
                FROM story_sources src WHERE src.story_id = stories.id) AS sources
            FROM stories
            WHERE timeline_id = %s
            ORDER BY date DESC;"""

    config = load_config()

    try:

        with psycopg2.connect(**config) as conn:

            with conn.cursor(cursor_factory=RealDictCursor) as cur:

                cur.execute(sql, (
                    timeline_id,
                ))

                rows = cur.fetchall()

                return rows
    
    except (Exception, psycopg2.DatabaseError) as Error:

        print(Error)

