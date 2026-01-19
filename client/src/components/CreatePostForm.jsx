import useHandleForm from "../้hooks/useHandleForm";
function CreatePostForm() {
  const { formData, handleCreate, handleChange } = useHandleForm();
  return (
    <form className="post-form" onSubmit={handleCreate}>
      <h1>Create Post Form</h1>
      <div className="input-container">
        <label>
          Title
          <input
            id="title"
            name="title"
            type="text"
            placeholder="Enter title here"
            value={formData.title}
            onChange={handleChange}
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
            value={formData.content}
            onChange={handleChange}
            rows={4}
            cols={30}
          />
        </label>
      </div>
      <div className="form-actions">
        <button type="submit">Create</button>
      </div>
    </form>
  );
}

export default CreatePostForm;
