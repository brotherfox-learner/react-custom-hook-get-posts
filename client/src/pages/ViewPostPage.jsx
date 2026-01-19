import { useNavigate, useParams } from "react-router-dom";
import useFetchingData from "../้hooks/useFetchingData";

function ViewPostPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const { posts, isError, isLoading } = useFetchingData();

  // Find the post by ID instead of using array index
  const post = posts.find((p) => p.id === Number(id));

  console.log(posts);

  if (isLoading) {
    return <h1>Loading ....</h1>;
  }

  if (isError) {
    return <h1>Request failed</h1>;
  }

  if (!post) {
    return (
      <div>
        <h1>Post not found</h1>
        <button onClick={() => navigate("/")}>Back to Home</button>
      </div>
    );
  }

  return (
    <div>
      <h1>View Post Page</h1>
      <div className="view-post-container">
        <h2>Post Title {post.title}</h2>
        <p>Content: {post.content}</p>
      </div>

      <hr />
      <div className="show-all-posts-container">
        <h2>All Posts</h2>
        {posts.map((postItem) => {
          return (
            <div key={postItem.id} className="post">
              <h1>{postItem.title}</h1>
              <div className="post-actions">
                <button
                  className="view-button"
                  onClick={() => navigate(`/post/view/${postItem.id}`)}
                >
                  View post
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <button onClick={() => navigate("/")}>Back to Home</button>
    </div>
  );
}

export default ViewPostPage;
