import { use } from "react";
import Post from "./Post";

export default function Posts({ postPromise }) {
  const posts = use(postPromise);

  return (
    <div className="card">
      <h2>All posts are here</h2>
      {posts.map((post) => (
        <Post post={post} key={post.id} />
      ))}
    </div>
  );
}
