import psycopg2
from database.config import load_config

def insert_timeline(timeline):

    """Inserting a new timeline object that holds one story"""

    # Columns in timeline table:
    # id | title | centroid | category

    sql = """INSERT INTO timelines (id, title, centroid, category)
            VALUES (%s, %s, %s, %s);"""
    
    config = load_config()

    try:

        with psycopg2.connect(**config) as conn:

            with conn.cursor() as cur:

                cur.execute(sql, (
                    str(timeline.id),
                    timeline.title,
                    timeline.centroid.tolist(),
                    timeline.category
                ))

                conn.commit()
    
    except (Exception, psycopg2.DatabaseError) as Error:

        print(Error)


def get_timeline_title(timeline_id: str):


    """Getting the title of the timeline via id"""


    sql = """SELECT title FROM timelines
            WHERE id = %s;"""
    
    config = load_config()

    try:

        with psycopg2.connect(**config) as conn:

            with conn.cursor() as cur:

                cur.execute(sql, (
                    timeline_id,
                ))

                return cur.fetchone()
    
    except (Exception, psycopg2.DatabaseError) as Error:

        print(Error)