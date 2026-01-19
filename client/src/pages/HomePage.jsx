import { useNavigate } from "react-router-dom";
import useFetchingData from "../้hooks/useFetchingData";
import useHandleForm from "../้hooks/useHandleForm";
function HomePage() {
  const navigate = useNavigate();
  const { posts, isError, isLoading } = useFetchingData();
  const { handleDelete } = useHandleForm();

  return (
    <div>
      <div className="app-wrapper">
        <h1 className="app-title">Posts</h1>
        <button onClick={() => navigate("/post/create")}>Create Post</button>
      </div>
      <div className="board">
        {posts.map((post) => {
          return (
            <div key={post.id} className="post">
              <h1>{post.title}</h1>
              <div className="post-actions">
                <button
                  className="view-button"
                  onClick={() => navigate(`/post/view/${post.id}`)}
                >
                  View post
                </button>
                <button onClick={() => navigate(`/post/edit/${post.id}`)} className="edit-button">Edit post</button>
              </div>

              <button className="delete-button" onClick={() => handleDelete(post.id)}>x</button>
            </div>
          );
        })}
      </div>
      {isError ? <h1>Request failed</h1> : null}
      {isLoading ? <h1>Loading ....</h1> : null}
    </div>
  );
}

export default HomePage;
