import mongoose, { Schema } from "mongoose";

const postSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true, 
    },
    // email: {
    //   type: String,
    //   required: true,
    // },
    description: {
      type: String,
      required: true,
      trim: true,
      minLength: 50,
      maxLength: 300,
    },
    age: {
      type: String,
      required: true,
    }, 
  },
  {
    timestamps: true,
  },
);

export const Post = mongoose.model("Post", postSchema);
