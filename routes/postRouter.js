const express = require("express");
const Post = require("../models/Post");
const Comment = require("../models/Comment");
const { validateObjectId } = require("../middleware/middleware");

const router = express.Router();

// Router-level middleware: only runs for routes inside THIS router
router.use((req, res, next) => {
  console.log("  -> postRouter");
  next();
});

// The router is mounted at /posts in server.js, so "/" here means GET /posts

// READ (all): GET /posts
router.get("/", async (req, res) => {
  const allPosts = await Post.find().sort({ createdAt: -1 }); // newest first
  res.json(allPosts);
});

// READ (one): GET /posts/:id
router.get("/:id", validateObjectId("id"), async (req, res) => {
  const post = await Post.findById(req.params.id);
  if (!post) {
    return res.status(404).json({ error: "Post not found" });
  }
  res.json(post);
});

// CREATE: POST /posts   body: { "name": "...", "content": "..." }
router.post("/", async (req, res) => {
  const { name, content } = req.body ?? {};
  if (!name || !content) {
    return res.status(400).json({ error: "name and content are required" });
  }
  const newPost = await Post.create({ name, content });
  console.log(`Adding this new post ${JSON.stringify(newPost)}`);
  res.status(201).json(newPost);
});

// UPDATE: PUT /posts/:id   body: { "name"?: "...", "content"?: "..." }
router.put("/:id", validateObjectId("id"), async (req, res) => {
  // Only allow these two fields to be changed
  const { name, content } = req.body ?? {};
  const updateData = {};
  if (name !== undefined) updateData.name = name;
  if (content !== undefined) updateData.content = content;
  if (Object.keys(updateData).length === 0) {
    return res.status(400).json({ error: "Send name and/or content to update" });
  }

  // updateOne does NOT return the document, it returns a result with matchedCount
  const result = await Post.updateOne(
    { _id: req.params.id },
    { $set: updateData },
    { runValidators: true } // keep schema rules (e.g. no empty strings) on update
  );
  if (result.matchedCount === 0) {
    return res.status(404).json({ error: "Post not found" });
  }

  // Fetch the fresh document so the frontend gets the updated post back
  const updatedPost = await Post.findById(req.params.id);
  res.json(updatedPost);
});

// DELETE: DELETE /posts/:id  (also deletes the post's comments)
router.delete("/:id", validateObjectId("id"), async (req, res) => {
  const result = await Post.deleteOne({ _id: req.params.id });
  if (result.deletedCount === 0) {
    return res.status(404).json({ error: "Post not found" });
  }
  await Comment.deleteMany({ postId: req.params.id }); // deleteMany: all docs matching the filter
  res.status(204).end();
});

module.exports = router;
