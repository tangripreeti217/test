import Link from "next/link";
import { Post } from "../type/post";

interface Props {
  post: Post;
}

export default function PostCard({ post }: Props) {
  return (
     <Link
      href={`/posts/${post.id}`}
      style={{ textDecoration: "none", color: "inherit" }}
    >
      <div
        style={{
          border: "1px solid #ddd",
          padding: "15px",
          marginBottom: "15px",
          borderRadius: "8px",
          cursor: "pointer",
        }}
      >
        <h2>{post.title}</h2>
        <p>{post.body.slice(0, 80)}...</p>
      </div>
    </Link>
  );
}
