import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function CreatePostForm() {
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [isError, setIsError] = useState(null);   
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsError(null);
    //เช็คว่ามีข้อมูลหรือไม่
    if (!title.trim() || !content.trim()) {
      setIsError("Please fill in both title and content");
      setTimeout(() => {
        setIsError(null);
      }, 3000);
      return; // หยุดการทำงาน
    }
    //ส่งข้อมูลไปยัง server
    try {
      await axios.post("http://localhost:4000/posts", {
        title: title.trim(),      // ✅ trim whitespace
        content: content.trim(),  // ✅ trim whitespace
      });
      navigate("/");
    } catch (error) {
      setIsError(error.response?.data?.message || "Failed to create post");
      setTimeout(() => {
        setIsError(null);
      }, 3000);
    }
  };
  return (
    <form className="post-form" onSubmit={handleSubmit}>
      <h1>Create Post Form</h1>
      {isError && <div style={{ color: "red", marginBottom: "10px" }}>{isError}</div>}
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
        <button type="submit" >Create</button>
      </div>
    </form>
  );
}

export default CreatePostForm;
