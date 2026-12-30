const mongoose = require("mongoose");

// Schema = the template every post document must follow (Lab 9: "Creating a schema")
const postSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, "name is required"], trim: true },
    content: { type: String, required: [true, "content is required"], trim: true },
  },
  { timestamps: true } // Mongoose adds createdAt / updatedAt automatically
);

// The React app (Lab 8) uses `post.id`, but MongoDB uses `_id`.
// This makes every JSON response contain `id` instead, so the frontend needs no change.
postSchema.set("toJSON", {
  transform: (doc, ret) => {
    ret.id = ret._id.toString();
    delete ret._id;
    delete ret.__v;
    return ret;
  },
});

// Export the Model (NOT the schema). The model represents the "posts" collection.
module.exports = mongoose.model("Post", postSchema);
