from pipeline_functions.article_embedding import *
from llmFunctions.cluster_summary import *
from llmFunctions.timeline_decisions import *
from news_objects.Story import *
from news_objects.Timeline import *
from database.similarity_screen import *
from database.timelines import *
from database.stories import *
from pipeline_functions.story_images import *
import os


# TODO:
# Add ai sorting of stories into fitting timeline candidates. Right now I just have the
# stories being inserted into the first timeline they fit into. However, as data grows I will
# have to adjust similarity thresholds and implement nuanced sorting because there will be multiple 
# candidates. 

"""

In this file I will be creating the pipeline for getting articles, summarizing them, and adding
them to timelines.

"""
# Array of Story() objects after clusters are summarized. They inherit the ai summary and cluster centroid
stories = []

# An array of Cluster() objects
_, article_texts, article_sources = fetch_articles()

article_clusters = get_article_clusters(article_texts, article_sources)

popular_stories = []


for cluster in article_clusters:

    if len(cluster.articles) < 2:
        continue

    curr_summary = summarize_articles(cluster.articles)

    print(len(cluster.articles))
    print(curr_summary["title"])
    print(curr_summary["summary"])
    print("======================================")

    newStory = Story(
        cluster.centroid,
        curr_summary["summary"],
        title=curr_summary["title"],
        image_search=curr_summary["image_search"],
        sources=cluster.sources
    )

    newStory.image = find_story_image(newStory.title, newStory.text, newStory.image_search)

    stories.append(newStory)


for s in stories:

    timeline_candidates = get_timeline_candidates(s)

    found_timeline = False

    for row in timeline_candidates:

        candidate_id = row[0]

        latest_tl_stories = [item[2] for item in latest_timeline_stories(candidate_id)]

        timeline_fit_res = determine_timeline_fit(latest_tl_stories, s.text)

        if timeline_fit_res:

            s.timeline_id = candidate_id
            insert_story(s)

            found_timeline = True

            # I realize now that if a story fits into multiple timelines, I either have to have duplicate
            # stories in the db with different timeline_id's, or have timeline_id contain multiple ids

            # Both of these seem inneficient, so I will do some research. 

            break

    if not found_timeline:

        # If the story has no timelines it fits into, a new one is created

        timeline_details = generate_timeline_details(s.text)
        timeline_title = timeline_details["title"]

        print("New timeline created: ", timeline_title)
        print("")

        new_timeline = Timeline(s.timeline_id, s.centroid, timeline_title, category=timeline_details["category"])

        insert_timeline(new_timeline)

        insert_story(s)

    











