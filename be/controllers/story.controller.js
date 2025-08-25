import Story from '../models/story.model.js';

export async function listStories(req, res) {
    const userId = req.user.id;
    const stories = await Story.find({userId})
        .sort({pinned: -1, order: 1, updatedAt: -1});

    res.json(stories)
}

export async function createStory(req, res) {
    const userId = req.user.id;
    const { title, content } = req.body;

    const last = await Story.findOne({userId}).sort({order: -1}).select('order');
    const order = last ? (last.order + 1) : 1

    const story = await Story.create({userId, title, content, order});
    res.status(201).json(story)
}

export async function fetchStory(req, res) {
    const userId = req.user.id;
    const { storyId } = req.params;
    const story = await Story.findOne({_id: storyId, userId});
    res.json(story);
}

export async function updateStory(req, res) {
    const userId = req.user.id;
    const { storyId } = req.params;

    // IIFE
    const payload = (({title, content, pinned}) => ({
        title,
        content,
        pinned
    }))(req.body || {})

    const story = await Story.findOneAndUpdate(
        {_id: storyId, userId},
        payload, {new: true}
    )

    res.json(story);
}

export async function deleteStory(req, res) {
    const userId = req.user.id;
    const { storyId } = req.params;
    const deleted = await Story.deleteOne({_id: storyId, userId})
    if (!deleted.deletedCount) {
        return res.status(404).json({error: {message: 'Story not found'}})
    }
    res.json({success: true})
}

export async function reorderStories(req, res) {
    const userId = req.user.id;
    const reorderedIds = req.body;

    console.log(reorderedIds)

    if (!Array.isArray(reorderedIds) || !reorderedIds.length) {
        return res.status(400).json({error: {message: 'Reordered IDs must be an array'}})
    }

    const count = await Story.countDocuments({_id: {$in: reorderedIds}, userId})
    if (count !== reorderedIds.length) {
        return res.status(400).json({error: {message: 'One or more stories are invalid'}})
    }

    const dataSet = reorderedIds.map((storyId, idx) => ({
        updateOne: { filter: {_id: storyId}, update: {$set: {order: idx + 1}}}
    }));

    await Story.bulkWrite(dataSet);
    res.json({success: true})
}