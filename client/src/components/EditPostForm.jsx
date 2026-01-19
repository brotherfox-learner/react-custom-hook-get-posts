import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
  
  
function EditPostForm({ post }) {
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  // เติมข้อมูลเมื่อ post โหลดเสร็จ
  useEffect(() => {
    if (post) {
      setTitle(post.title || "");
      setContent(post.content || "");
    }
  }, [post]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`http://localhost:4000/posts/${post.id}`, {
        title,
        content,
      });
      navigate(`/post/view/${post.id}`);
    } catch (error) {
      console.error("Error updating post:", error);
      alert("Failed to update post");
    }
  };
  return (
    <form className="post-form" onSubmit={handleSubmit}>
      <h1>Edit Post Form</h1>
      <div className="input-container">
        <label>
          Title
          <input
            id="title"
            name="title"
            type="text"
            placeholder="Enter title here"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </label>
      </div>
      <div className="input-container">
        <label>
          Content
          <textarea
            id="content"
            name="content"
            type="text"
            placeholder="Enter content here"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={4}
            cols={30}
          />
        </label>
      </div>
      <div className="form-actions">
        <button type="submit" onClick={handleSubmit}>Update</button>
      </div>
    </form>
  );
}

export default EditPostForm;
