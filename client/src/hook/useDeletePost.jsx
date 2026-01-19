import { useState } from "react";
import axios from "axios";

const useDeletePost = (onSuccess) => {
  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState(null);

  const deletePost = async (postId) => {
    if (!window.confirm("Are you sure you want to delete this post?")) {
      return;
    }

    setIsDeleting(true);
    setError(null);

    try {
      await axios.delete(`http://localhost:4000/posts/${postId}`);
      if (onSuccess) onSuccess(); //ส่งข้อมูลกลับไปยัง HomePage
    } catch (err) {
      setError("Failed to delete post");
      console.error("Error deleting post:", err);
    } finally {
      setIsDeleting(false);
    }
  };

  return { deletePost, isDeleting, error };
};

export default useDeletePost;