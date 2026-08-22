const CommunityPost = require('../models/CommunityPost');

// @desc    Get all community posts
// @route   GET /api/community
// @access  Private
const getPosts = async (req, res, next) => {
  try {
    const { search, place, activity, sortBy = 'createdAt', order = 'desc' } = req.query;

    const filter = {};
    if (search) filter.$or = [
      { title: { $regex: search, $options: 'i' } },
      { content: { $regex: search, $options: 'i' } },
    ];
    if (place) filter.place = { $regex: place, $options: 'i' };
    if (activity) filter.activity = { $regex: activity, $options: 'i' };

    const sortOrder = order === 'asc' ? 1 : -1;
    const posts = await CommunityPost.find(filter)
      .populate('user', 'firstName lastName username profilePhoto')
      .sort({ [sortBy]: sortOrder });

    res.json({ success: true, count: posts.length, posts });
  } catch (error) {
    next(error);
  }
};

// @desc    Create a community post
// @route   POST /api/community
// @access  Private
const createPost = async (req, res, next) => {
  try {
    const { title, content, place, activity, trip, tags } = req.body;

    const post = await CommunityPost.create({
      user: req.user._id,
      title,
      content,
      place,
      activity,
      trip: trip || null,
      tags: tags || [],
    });

    await post.populate('user', 'firstName lastName username profilePhoto');
    res.status(201).json({ success: true, post });
  } catch (error) {
    next(error);
  }
};

// @desc    Like / Unlike a post
// @route   PUT /api/community/:id/like
// @access  Private
const toggleLike = async (req, res, next) => {
  try {
    const post = await CommunityPost.findById(req.params.id);
    if (!post) return res.status(404).json({ success: false, message: 'Post not found' });

    const alreadyLiked = post.likes.includes(req.user._id);
    if (alreadyLiked) {
      post.likes = post.likes.filter((id) => id.toString() !== req.user._id.toString());
    } else {
      post.likes.push(req.user._id);
    }

    await post.save();
    res.json({ success: true, liked: !alreadyLiked, likesCount: post.likes.length });
  } catch (error) {
    next(error);
  }
};

// @desc    Add comment to a post
// @route   POST /api/community/:id/comment
// @access  Private
const addComment = async (req, res, next) => {
  try {
    const post = await CommunityPost.findById(req.params.id);
    if (!post) return res.status(404).json({ success: false, message: 'Post not found' });

    post.comments.push({ user: req.user._id, text: req.body.text });
    await post.save();

    res.status(201).json({ success: true, comments: post.comments });
  } catch (error) {
    next(error);
  }
};

module.exports = { getPosts, createPost, toggleLike, addComment };
