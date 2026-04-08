import { Post } from "../models/posts.modules.js";

// Creating a post REQuest
const createPost = async (req, res) => {
  try {
    const { name, description, age } = req.body;

    if (!name || !description || !age) {
      return res.status(400).json({
        message: "All field are required",
      });
    }
    const post = await Post.create({
      name,
      description,
      age,
    });

    res.status(201).json({
      message: "Post Created Successfully",
      post,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server Error",
      error,
    });
  }
};

// Getting Your data
const getPost = async (req, res) => {
  try {
    const getPostData = await Post.find();
    res.status(200).json(getPostData);
  } catch (error) {
    res.status(500).json({
      message: "Server Error",
      error: error.message,
    });
  }
};

// Updating a post
const updatePost = async (req, res) => {
  try {
    if (Object.keys(req.body).length === 0) {
      return res.status(404).json({
        message: "No data Provided",
      });
    }
    const update = await Post.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });

    if (!update)
      return res.status(404).json({
        message: "Post not found",
      });

    res.status(200).json({
      message: "Post Updated Successfully",
      update,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server Error",
      error: error.message,
    });
  }
};

// Delete Post
const deletePost = async (req, res) => {
  try {
    const deleted = await Post.findByIdAndDelete(req.params.id)
    if(!deleted) {
        res.status(404).json({
            message: "Post not found"
        })
    }
    return res.status(200).json({
        message: "Post Deleted Successfully"
    })
  } catch (error) {
    res.status(500).json({
      message: "Server Error",
      error: error.message,
    });
  }
};

export { createPost, getPost, updatePost, deletePost };
