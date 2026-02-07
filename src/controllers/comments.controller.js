const CommentModel = require("../models/comment");
const User = require("../models/users");
const Post = require("../models/posts");
const mongoose = require("mongoose");

const createComment = async (req, res) => {
  try {
    const { commentContent, imageUrl, videoUrl, fileUrl, postId, createdBy } = req.body;
    if (!mongoose.Types.ObjectId.isValid(postId) || !mongoose.Types.ObjectId.isValid(createdBy)) {
      return res.status(400).json({ message: "Invalid post ID or user ID" });
    }
    const postExists = await Post.findById(postId);
    if (!postExists) {
      return res.status(404).json({ message: "Post not found" });
    }
    const userExists = await User.findById(createdBy);
    if (!userExists) {
      return res.status(404).json({ message: "User not found" });
    }
    const newComment = new CommentModel({ commentContent, imageUrl, videoUrl, fileUrl, postId, createdBy });
    await newComment.save();
    res
      .status(201)
      .json({ message: "Comment created successfully", comment: newComment });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error creating comment", error: error.message });
  }
};

const getCommentsByPost = async (req, res) => {
  try {
    const { postId } = req.params;
    if (!mongoose.Types.ObjectId.isValid(postId)) {
      return res.status(400).json({ message: "Invalid post ID" });
    }
    const comments = await CommentModel.find({ postId }).populate('createdBy', 'userFullname userEmail');
    res.status(200).json({ comments });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error fetching comments", error: error.message });
  }
};

const getCommentById = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid comment ID" });
    }
    const comment = await CommentModel.findById(id).populate('createdBy', 'userFullname userEmail').populate('postId', 'postTitle');
    if (!comment) {
      return res.status(404).json({ message: "Comment not found" });
    }
    res.status(200).json({ comment });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error retrieving comment", error: error.message });
  }
};

const updateComment = async (req, res) => {
  try {
    const { id } = req.params;
    const { commentContent, imageUrl, videoUrl, fileUrl } = req.body;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid comment ID" });
    }
    const updatedComment = await CommentModel.findByIdAndUpdate(
      id,
      { commentContent, imageUrl, videoUrl, fileUrl },
      { new: true, runValidators: true }
    );
    if (!updatedComment) {
      return res.status(404).json({ message: "Comment not found" });
    }
    res.status(200).json({ message: "Comment updated successfully", comment: updatedComment });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error updating comment", error: error.message });
  }
};

const deleteComment = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid comment ID" });
    }
    const deletedComment = await CommentModel.findByIdAndDelete(id);
    if (!deletedComment) {
      return res.status(404).json({ message: "Comment not found" });
    }
    res.status(200).json({ message: "Comment deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting comment", error: error.message });
  }
};

module.exports = { createComment, getCommentsByPost, getCommentById, updateComment, deleteComment };