import uuid

class Story:

    def __init__(self, embedding_centroid, text, date = "0", title = None, image_search = None, sources = ()):
        
        # Embedding score after clustering multiple stories and summarizing
        # Used for similarity comparison to timeline scores
        self.centroid = embedding_centroid
        
        # The AI summarized story content
        self.text = text

        # Short headline
        self.title = title

        # What to search for when looking for an image, and the image that was found.
        # The image is a dict from find_story_image(), or None
        self.image_search = image_search
        self.image = None

        # The articles behind the summary: [{"url", "outlet", "title"}]
        self.sources = sources

        # Date the story was covered
        self.date = date

        # ID for unique identification in stories table
        self.id = uuid.uuid4()

        # Generates a new timeline idin case there are no matching timelines for the story
        # If there are, this will be updated and it will be added to db
        self.timeline_id = uuid.uuid4()
    
    def update_timeline_id(self, id):

        self.timeline_id = id