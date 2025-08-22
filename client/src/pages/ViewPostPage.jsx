import { useNavigate, useParams } from "react-router-dom";
import { useBlogPosts } from "../hooks/useBlogPosts";

function ViewPostPage() {
  const navigate = useNavigate();
  const params = useParams();

  const { posts: allPosts, isError: allPostsError, isLoading: allPostsLoading } = useBlogPosts();
  const { posts: singlePost, isError: singlePostError, isLoading: singlePostLoading } = useBlogPosts(params.id);

  return (
    <div>
      <h1>View Post Page</h1>
      <div className="view-post-container">
        <h2>{singlePost.title}</h2>
        <p>{singlePost.content}</p>
        {singlePostError ? <h1>Request failed</h1> : null}
        {singlePostLoading ? <h1>Loading ....</h1> : null}
      </div>

      <hr />
      <div className="show-all-posts-container">
        <h2>All Posts</h2>
        {allPosts.map((post) => {
          return (
            <div key={post.id} className="post">
              <h1>{post.title}</h1>
              <div className="post-actions">
                <button className="view-button">View post</button>
              </div>
            </div>
          );
        })}
        {allPostsError ? <h1>Request failed</h1> : null}
        {allPostsLoading ? <h1>Loading ....</h1> : null}
      </div>

      <button onClick={() => navigate("/")}>Back to Home</button>
    </div>
  );
}

export default ViewPostPage;
