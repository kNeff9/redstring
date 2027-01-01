# REDSTRINGNEWS
Local news aggregator and timeline creator. 

## About Project

Redstringnews uses RSS Feeds, Natural Language Processing, and LLM summaries to gather current news stories and sort them into relevant timelines. 

The process looks like this:

1. Stories gathered from RSS feeds
2. Stories are given a vector embedding and clustered based on similarity/subject matter
3. Clusters are turned into a title and a new short summary via anthropic api, and a free photo is found on Wikimedia Commons
4. Vector embedding of new score is compared to existing timelines to find possible fits
5. Final sorting process uses LLM to gauge candidates for timeline fit

I created this project because I was tired of being dropped into the middle of ongoing stories on social media with no context. With this project, I am able to see how timelines develop and make informed conclusions about stories. 

## Media

![Timelines View](images/cardViewImage.png)

![Story Chain](images/storyViewImage.png)

## Dependencies

For this project you need to have:
- Docker
- An Anthropic API key

## Setup

First, clone repository with
```bash
git clone https://github.com/kNeff9/redstring.git
```

Then, create **.env** file in root directory and fill out according to **.env.example**:

```
export ANTHROPIC_API_KEY = # Insert your api key here

DB_HOST=localhost
DB_PORT=5433
DB_NAME=redstring
DB_USER=postgres
DB_PASSWORD= # Enter any value
```

Now, you can spin up the docker container to start the app.

```bash
docker compose up --build
```

Visit http://localhost in your browser to see the app running.

--- 
### Note:

Before seeing any stories or timelines, you need to run the aggregator pipeline. Here is how to do this:

```bash
cd aggregationPipelineTesting
python -m venv venv
```

Activate it:

**Windows**
```bash
venv\Scripts\activate
```

**Mac/Linux**
```bash
source venv/bin/activate
```

Install dependencies and run:

```bash
pip install -r requirements.txt
python main.py
```

This allows the story collection/timeline organization process to run. 

--- 

### Updating an existing database

New databases already have story titles, images, sources and timeline categories. If yours was made before those were added, update it once, before starting the new version of the site. This keeps your data:

```bash
docker compose up -d db
docker compose exec db sh -c 'psql -v ON_ERROR_STOP=1 -U $POSTGRES_USER -d $POSTGRES_DB -f /docker-entrypoint-initdb.d/migration_001.sql'
docker compose up -d --build
```

Then fill in the stories you already have, with the same Python setup as the pipeline:

```bash
cd aggregationPipelineTesting
python backfill.py
```

### Images

Photos come from Wikimedia Commons, which needs no API key. They are file photos of the story's subject, not of the event itself. Most of their licenses require showing the author and license, so keep the credit line under each photo.

The Commons search is often too busy for scripts. When it is, the pipeline picks from the photos in the subject's Wikipedia article instead. Stories that still have no photo are tried again the next time you run `backfill.py`.

--- 

### Stopping container

To stop the container just run

```bash
docker compose down
```

This keeps your data. If you want to wipe the data run

```bash
docker compose down -v
```

