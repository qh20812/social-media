const mongoose = require("mongoose");

const commentSchema = new mongoose.Schema(
    {
        commentContent: { type: String, required: true },
        imageUrl: { type: String },
        videoUrl: { type: String },
        fileUrl: { type: String },
        postId: { type: mongoose.Schema.Types.ObjectId, ref: "Post", required: true },
        createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    },
    { timestamps: true, collection: "Comments" }
);

const Comment = mongoose.model("Comment", commentSchema);

module.exports = Comment;