import postModel from "../models/postModel.js";

export const createPost = async (req, res) => {
  try {
    const userId = req.userId;
    const username = req.username;
    const { text, image } = req.body;

    if (!text && !image) {
      return res.status(400).json({
        message: "Invalid inputs",
      });
    }

    const createPost = await postModel.create({
      userId: userId,
      text: text,
      image: image,
      username: username,
    });

    if (createPost) {
      return res.status(200).json({
        post: createPost,
        message: "Post created successfully",
      });
    }
  } catch (e) {
    console.error("Error while creating post", e);
    return res.status(500).json({
      message: "Something went wrong",
    });
  }
};

export const getPosts = async (req, res) => {
  try {
    const posts = await postModel.find().sort({ createdAt: -1 });

    return res.status(200).json({
      posts: posts,
      message: "Posts fetched successfully",
    });
  } catch (e) {
    console.error("Error while fetching posts", e);
    return res.status(500).json({
      message: "Something went wrong",
    });
  }
};

export const likePost = async (req, res) => {
  try {
    const userId = req.userId;
    const username = req.username;
    const id = req.params.id;

    const postFound = await postModel.findById(id);

    if (!postFound) {
      return res.status(404).json({
        message: "Post not present",
      });
    }

    const alreadyLiked = postFound.likes.find(
      (like) => like.userId.toString() === userId,
    );

    if (alreadyLiked) {
      postFound.likes = postFound.likes.filter(
        (like) => like.userId.toString() !== userId,
      );
    } else {
      postFound.likes.push({
        userId,
        username,
      });
    }

    await postFound.save();

    return res.status(200).json({
      likes: postFound.likes.length,
      message: alreadyLiked ? "like removed" : "like added",
    });
  } catch (e) {
    console.error("Error while liking the post", e);
    return res.status(500).json({
      message: "Something went wrong",
    });
  }
};

export const commentPost = async (req, res) => {
  try {
    const userId = req.userId;
    const username = req.username;
    const id = req.params.id;
    const { text } = req.body;

    if (!text || !text.trim()) {
      return res.status(400).json({
        message: "Comment cannot be empty",
      });
    }

    const postFound = await postModel.findById(id);

    if (!postFound) {
      return res.status(404).json({
        message: "Post not present",
      });
    }

    const trimmedText = text.trim();

    postFound.comments.push({
      userId: userId,
      username: username,
      text: trimmedText,
    });

    await postFound.save();

    return res.status(201).json({
      comments: postFound.comments,
      message: "Comment added successfully",
    });
  } catch (e) {
    console.error("Error while commenting on post", e);
    return res.status(500).json({
      message: "Something went wrong",
    });
  }
};
