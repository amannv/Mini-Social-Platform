import mongoose from "mongoose";

const postSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, required: true, ref: "User" },
  username: { type: String, required: true, ref: "User" },
  text: { type: String, required: true, default: "" },
  image: { type: String, required: false, default: "" },
  likes: {
    type: [
      {
        userId: mongoose.Schema.Types.ObjectId,
        username: String,
      },
    ],
  },
  comments: {
    type: [
      {
        userId: mongoose.Schema.Types.ObjectId,
        username: String,
        text: String,
      },
    ],
  },
  createdAt: { type: Date, default: Date.now },
});

const postModel = mongoose.model("Post", postSchema);

export default postModel;
