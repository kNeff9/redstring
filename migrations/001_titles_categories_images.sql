-- Adds story titles, images and sources, and timeline categories.
--
-- New databases: Docker runs this right after init.sql.
-- Existing databases: run it once by hand (see "Updating an existing database"
-- in README.md). It only adds things, and is safe to run twice.

BEGIN;

ALTER TABLE public.timelines ADD COLUMN IF NOT EXISTS category text;

-- Keep this list the same as CATEGORIES in
-- aggregationPipelineTesting/news_objects/categories.py
ALTER TABLE public.timelines DROP CONSTRAINT IF EXISTS timelines_category_check;
ALTER TABLE public.timelines ADD CONSTRAINT timelines_category_check CHECK (
    category IN ('World', 'Politics', 'Business', 'Technology', 'Science',
                 'Health', 'Climate', 'Sports', 'Culture')
);

ALTER TABLE public.stories
    ADD COLUMN IF NOT EXISTS title text,
    -- What the image search looks for, kept so an image can be searched for again
    ADD COLUMN IF NOT EXISTS image_search text,
    ADD COLUMN IF NOT EXISTS image_url text,
    -- The image's own page, author and license. The site has to show these.
    ADD COLUMN IF NOT EXISTS image_page_url text,
    ADD COLUMN IF NOT EXISTS image_credit text,
    ADD COLUMN IF NOT EXISTS image_license text,
    ADD COLUMN IF NOT EXISTS image_license_url text;

-- The articles that each story was summarized from
CREATE TABLE IF NOT EXISTS public.story_sources (
    story_id uuid NOT NULL REFERENCES public.stories (id) ON DELETE CASCADE,
    url text NOT NULL,
    outlet text NOT NULL,
    title text,
    PRIMARY KEY (story_id, url)
);

COMMIT;
