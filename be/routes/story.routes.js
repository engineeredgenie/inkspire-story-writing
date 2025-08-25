import express from 'express';
import {
    createStory,
    deleteStory,
    fetchStory,
    listStories,
    reorderStories,
    updateStory
} from "../controllers/story.controller.js";

const router = express.Router();

router.get('/', listStories)
router.post('/', createStory)
router.get('/:storyId', fetchStory)
router.put('/:storyId', updateStory)
router.delete('/:storyId', deleteStory)
router.post('/reorder', reorderStories)

export default router;