const mongoose = require("mongoose");

const commentSchema = new mongoose.Schema(
  {
    // Which post this comment belongs to (reference to a document in the "posts" collection)
    postId: { type: mongoose.Schema.Types.ObjectId, ref: "Post", required: true, index: true },
    comment: { type: String, required: [true, "comment is required"], trim: true },
  },
  { timestamps: true }
);

commentSchema.set("toJSON", {
  transform: (doc, ret) => {
    ret.id = ret._id.toString();
    ret.postId = ret.postId.toString();
    delete ret._id;
    delete ret.__v;
    return ret;
  },
});

module.exports = mongoose.model("Comment", commentSchema);
