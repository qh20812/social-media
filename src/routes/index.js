const express = require('express');
const router = express.Router();

const { createUser, getAllUsers, getUserById, updateUser, deleteUser } = require('../controllers/users.controller');
const { createPost, getAllPosts, getPostById, updatePost, deletePost } = require('../controllers/posts.controller');
const { createComment, getCommentsByPost, getCommentById, updateComment, deleteComment } = require('../controllers/comments.controller');

// User routes
router.post('/users', createUser);
router.get('/users', getAllUsers);
router.get('/users/:id', getUserById);
router.patch('/users/:id', updateUser);
router.delete('/users/:id', deleteUser);

// Post routes
router.post('/posts', createPost);
router.get('/posts', getAllPosts);
router.get('/posts/:id', getPostById);
router.patch('/posts/:id', updatePost);
router.delete('/posts/:id', deletePost);

// Comment routes
router.post('/comments', createComment);
router.get('/comments/post/:postId', getCommentsByPost);
router.get('/comments/:id', getCommentById);
router.patch('/comments/:id', updateComment);
router.delete('/comments/:id', deleteComment);

module.exports = router;