import { useNavigate } from "react-router-dom";
import useBlogPosts from "../hook/useBlogPosts";
import { useParams } from "react-router-dom";
function ViewPostPage() {
const navigate = useNavigate();

  const { posts, isError, isLoading } = useBlogPosts();
  const { id } = useParams();
  //ใช param ในการดึงข้อมูลจาก urlแต่ละตัวมา
  const post = posts.find((post) => post.id === parseInt(id));
  if (!post) {
    return <div>Post not found</div>;
  }
  return (
    <div>
      <h1>View Post Page</h1>
      <div className="view-post-container">
        <h2>{post.title}</h2>
        <p>{post.content}</p>
      </div>

      <hr />
      <div className="show-all-posts-container">
        <h2>All Posts</h2>
        {posts.map((post) => {
          return (
            <div key={post.id} className="post">
              <h1>{post.title}</h1>
              <div className="post-actions">
                <button className="view-button" onClick={() => navigate(`/post/view/${post.id}`)}>View post</button>
                <button className="edit-button" onClick={() => navigate(`/post/edit/${post.id}`)}>Edit post</button>
              </div>
            </div>
          );
        })}
        {isError ? <h1>Request failed</h1> : null}
        {isLoading ? <h1>Loading ....</h1> : null}
      </div>

      <button onClick={() => navigate("/")}>Back to Home</button>
    </div>
  );
}

export default ViewPostPage;
