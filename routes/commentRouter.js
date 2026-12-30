const express = require("express");
const Post = require("../models/Post");
const Comment = require("../models/Comment");
const { validateObjectId } = require("../middleware/middleware");

// mergeParams lets this router see :postId, which is defined where it is mounted in server.js
const router = express.Router({ mergeParams: true });

router.use((req, res, next) => {
  console.log("  -> commentRouter");
  next();
});

// Every comment route needs a valid, existing post, so check it once for the whole router
router.use(validateObjectId("postId"), async (req, res, next) => {
  const post = await Post.exists({ _id: req.params.postId });
  if (!post) {
    return res.status(404).json({ error: "Post not found" });
  }
  next();
});

// Mounted at /posts/:postId/comments

// READ: GET /posts/:postId/comments
router.get("/", async (req, res) => {
  const comments = await Comment.find({ postId: req.params.postId }).sort({ createdAt: 1 });
  res.json(comments);
});

// CREATE: POST /posts/:postId/comments   body: { "comment": "..." }
router.post("/", async (req, res) => {
  const { comment } = req.body ?? {};
  if (!comment) {
    return res.status(400).json({ error: "comment is required" });
  }
  const newComment = await Comment.create({ postId: req.params.postId, comment });
  res.status(201).json(newComment);
});

// UPDATE: PUT /posts/:postId/comments/:commentId   body: { "comment": "..." }
router.put("/:commentId", validateObjectId("commentId"), async (req, res) => {
  const { comment } = req.body ?? {};
  if (!comment) {
    return res.status(400).json({ error: "comment is required" });
  }
  const result = await Comment.updateOne(
    { _id: req.params.commentId, postId: req.params.postId },
    { $set: { comment } },
    { runValidators: true }
  );
  if (result.matchedCount === 0) {
    return res.status(404).json({ error: "Comment not found" });
  }
  res.json(await Comment.findById(req.params.commentId));
});

// DELETE: DELETE /posts/:postId/comments/:commentId
router.delete("/:commentId", validateObjectId("commentId"), async (req, res) => {
  const result = await Comment.deleteOne({ _id: req.params.commentId, postId: req.params.postId });
  if (result.deletedCount === 0) {
    return res.status(404).json({ error: "Comment not found" });
  }
  res.status(204).end();
});

module.exports = router;
