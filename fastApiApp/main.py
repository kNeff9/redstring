from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from database.timelines import *
from database.stories import *

from pydantic import BaseModel

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

def story_image(row):

    """A story's image with the credit the site has to show, or None"""

    if row["image_url"] is None:
        return None

    return {
        "url": row["image_url"],
        "page_url": row["image_page_url"],
        "credit": row["image_credit"],
        "license": row["image_license"],
        "license_url": row["image_license_url"]
    }

@app.get("/")
def read_root():
    
    timelines_rows = fetch_all_timelines()

    if len(timelines_rows) == 0:
        return []

    json_timelines = []

    for i in range(len(timelines_rows)):

        row = timelines_rows[i]

        json_timelines.append({
            "number" : i+1,
            "title" : row[1],
            "id" : row[0],
            "category" : row[2]
        })

    return json_timelines

    
@app.get("/timelines")
def get_all_timelines():

    timelines_rows = fetch_all_timelines()

    if len(timelines_rows) == 0:
        return []

    json_timelines = []

    for i in range(len(timelines_rows)):

        row = timelines_rows[i]

        json_timelines.append({
            "number" : i+1,
            "title" : row[1],
            "id" : row[0],
            "category" : row[2]
        })

    return json_timelines

@app.get("/timelines/{timeline_id}")
def get_timeline(timeline_id: str):

    json_stories = []

    print(timeline_id)

    stories = fetch_timeline_stories(timeline_id)

    if len(stories) == 0:
        return {}

    for i in range(len(stories)):

        row = stories[i]

        json_stories.append({
            "num": i+1,
            "id": row["id"],
            "title": row["title"],
            "content": row["content"],
            "date": row["date"],
            "image": story_image(row),
            "sources": row["sources"]
        })

    return json_stories


@app.get("/items/{item_id}")
def read_item(item_id: int, q: str | None = None):
    return {"item_id": item_id, "q": q}