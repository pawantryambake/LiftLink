/**
 * @file communityRoutes.js
 * @description Express routes for Community Feed posts, photo uploads, likes, and comments.
 */

const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');
const {
  getPosts,
  createPost,
  updatePost,
  deletePost,
  likePost,
  addComment
} = require('../controllers/community/communityController');

router.get('/community/posts', getPosts);
router.post('/community/posts', protect, upload.single('image'), createPost);
router.put('/community/posts/:id', protect, upload.single('image'), updatePost);
router.delete('/community/posts/:id', protect, deletePost);
router.post('/community/posts/:id/like', protect, likePost);
router.post('/community/posts/:id/comments', protect, addComment);

module.exports = router;
