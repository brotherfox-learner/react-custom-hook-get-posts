import EditPostForm from "../components/EditPostForm";  
import { useParams } from "react-router-dom";
import useBlogPosts from "../hook/useBlogPosts";
import { useNavigate } from "react-router-dom";
function EditPostPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const { posts } = useBlogPosts();
  const post = posts.find((post) => post.id === parseInt(id));
  if (!post) {
    return <h1>Post not found</h1>;
  }
  return (
    <div>
      <h1>Edit Post Page</h1>
      <EditPostForm post={post} />
      <button onClick={() => navigate("/")}>Back to Home</button>
    </div>
  );
}

export default EditPostPage;
