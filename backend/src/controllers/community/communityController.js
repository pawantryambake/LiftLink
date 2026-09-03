/**
 * @file communityController.js
 * @description Controller actions for Community Feed posts, likes, and comments.
 * Supports image uploads via Cloudinary for photo posts.
 */

const CommunityPost = require('../../models/CommunityPost');
const { uploadImage } = require('../../services/cloudinaryService');

// Seed sample posts if DB empty
const INITIAL_POSTS = [
  {
    content: "Absolutely crushed today's hypertrophy push day in Pune. Aryan kept the spots clean and solid. PR matching was spot on!",
    img: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=800&q=80',
    imageUrl: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=800&q=80',
    partner: 'Aryan Kumar',
    workoutDetails: {
      gym: 'Alpha Power Fitness Pune',
      duration: '55 mins',
      calories: '420 kcal',
      activity: 'Push Day Hypertrophy'
    }
  },
  {
    content: 'Sunrise yoga restoration flow. Perfect recovery split after heavy leg splits yesterday.',
    img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=800&q=80',
    imageUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=800&q=80',
    workoutDetails: {
      gym: 'Ozone Gym Station Viman Nagar',
      duration: '60 mins',
      calories: '280 kcal',
      activity: 'Vinyasa Yoga'
    }
  }
];

const ensureSeedPosts = async (userId) => {
  const count = await CommunityPost.countDocuments();
  if (count === 0 && userId) {
    await CommunityPost.create([
      { ...INITIAL_POSTS[0], author: userId },
      { ...INITIAL_POSTS[1], author: userId }
    ]);
  }
};

/**
 * @desc    Get all community feed posts
 * @route   GET /api/community/posts
 * @access  Public / Optional Auth
 */
const getPosts = async (req, res) => {
  try {
    const userId = req.user ? req.user._id : null;
    await ensureSeedPosts(userId);

    const posts = await CommunityPost.find()
      .populate('author', 'name email avatar role')
      .populate('comments.author', 'name avatar')
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: posts.length,
      data: posts
    });
  } catch (error) {
    console.error('getPosts error:', error);
    return res.status(500).json({ success: false, message: 'Server error.', error: error.message });
  }
};

/**
 * @desc    Create a new community post (Text only, Photo only, or Text + Photo)
 * @route   POST /api/community/posts
 * @access  Private
 */
const createPost = async (req, res) => {
  try {
    let { content, img, partner, workoutDetails } = req.body;
    const authorId = req.user._id;

    let uploadedImageUrl = img || '';

    // Handle file upload if present
    if (req.file) {
      const uploadResult = await uploadImage(req.file.buffer, 'liftlink/posts');
      uploadedImageUrl = uploadResult.url;
    }

    const postContent = content ? content.trim() : '';

    if (!postContent && !uploadedImageUrl) {
      return res.status(400).json({ success: false, message: 'Post content or photo is required.' });
    }

    // Parse workoutDetails if passed as stringified JSON in FormData
    let parsedWorkoutDetails = {};
    if (workoutDetails) {
      try {
        parsedWorkoutDetails = typeof workoutDetails === 'string' ? JSON.parse(workoutDetails) : workoutDetails;
      } catch (e) {
        parsedWorkoutDetails = {};
      }
    }

    const post = await CommunityPost.create({
      author: authorId,
      content: postContent,
      img: uploadedImageUrl,
      imageUrl: uploadedImageUrl,
      partner: partner || '',
      workoutDetails: parsedWorkoutDetails
    });

    await post.populate('author', 'name email avatar role');

    return res.status(201).json({
      success: true,
      message: 'Post created successfully.',
      data: post
    });
  } catch (error) {
    console.error('createPost error:', error);
    return res.status(500).json({ success: false, message: 'Server error creating post.', error: error.message });
  }
};

/**
 * @desc    Update a post
 * @route   PUT /api/community/posts/:id
 * @access  Private
 */
const updatePost = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user._id;

    const post = await CommunityPost.findById(id);
    if (!post) {
      return res.status(404).json({ success: false, message: 'Post not found.' });
    }

    if (post.author.toString() !== userId.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized to edit this post.' });
    }

    let { content, img, workoutDetails } = req.body;

    if (req.file) {
      const uploadResult = await uploadImage(req.file.buffer, 'liftlink/posts');
      post.img = uploadResult.url;
      post.imageUrl = uploadResult.url;
    } else if (img !== undefined) {
      post.img = img;
      post.imageUrl = img;
    }

    if (content !== undefined) post.content = content.trim();
    if (workoutDetails !== undefined) {
      try {
        post.workoutDetails = typeof workoutDetails === 'string' ? JSON.parse(workoutDetails) : workoutDetails;
      } catch (e) {
        post.workoutDetails = workoutDetails;
      }
    }

    await post.save();
    await post.populate('author', 'name email avatar role');
    await post.populate('comments.author', 'name avatar');

    return res.status(200).json({ success: true, message: 'Post updated.', data: post });
  } catch (error) {
    console.error('updatePost error:', error);
    return res.status(500).json({ success: false, message: 'Server error updating post.', error: error.message });
  }
};

/**
 * @desc    Delete a post
 * @route   DELETE /api/community/posts/:id
 * @access  Private
 */
const deletePost = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user._id;

    const post = await CommunityPost.findById(id);
    if (!post) {
      return res.status(404).json({ success: false, message: 'Post not found.' });
    }

    if (post.author.toString() !== userId.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized to delete this post.' });
    }

    await post.deleteOne();
    return res.status(200).json({ success: true, message: 'Post deleted.' });
  } catch (error) {
    console.error('deletePost error:', error);
    return res.status(500).json({ success: false, message: 'Server error deleting post.', error: error.message });
  }
};

/**
 * @desc    Toggle like on a post
 * @route   POST /api/community/posts/:id/like
 * @access  Private
 */
const likePost = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user._id;

    const post = await CommunityPost.findById(id);
    if (!post) {
      return res.status(404).json({ success: false, message: 'Post not found.' });
    }

    const likeIndex = post.likes.indexOf(userId);
    let liked = false;
    if (likeIndex > -1) {
      post.likes.splice(likeIndex, 1);
      liked = false;
    } else {
      post.likes.push(userId);
      liked = true;
    }

    await post.save();
    return res.status(200).json({
      success: true,
      liked,
      likesCount: post.likes.length,
      data: post
    });
  } catch (error) {
    console.error('likePost error:', error);
    return res.status(500).json({ success: false, message: 'Server error liking post.', error: error.message });
  }
};

/**
 * @desc    Add comment to a post
 * @route   POST /api/community/posts/:id/comments
 * @access  Private
 */
const addComment = async (req, res) => {
  try {
    const { id } = req.params;
    const { text } = req.body;
    const userId = req.user._id;

    if (!text || !text.trim()) {
      return res.status(400).json({ success: false, message: 'Comment text is required.' });
    }

    const post = await CommunityPost.findById(id);
    if (!post) {
      return res.status(404).json({ success: false, message: 'Post not found.' });
    }

    post.comments.push({ author: userId, text: text.trim() });
    await post.save();

    await post.populate('author', 'name email avatar role');
    await post.populate('comments.author', 'name avatar');

    return res.status(201).json({
      success: true,
      message: 'Comment added.',
      data: post
    });
  } catch (error) {
    console.error('addComment error:', error);
    return res.status(500).json({ success: false, message: 'Server error adding comment.', error: error.message });
  }
};

module.exports = {
  getPosts,
  createPost,
  updatePost,
  deletePost,
  likePost,
  addComment
};
