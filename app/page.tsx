"use client"
import PostCard from "./componets/PostCard";
import { usePosts } from "./myhook/usePosts";

export default function Home() {
    const { data, isLoading, isError, error } = usePosts();

  if (isLoading) return <p>Loading...</p>;

  if (isError) return <p>Error: {(error as Error).message}</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>Posts</h1>

      {data?.slice(0, 10).map((post) => (
        <PostCard key={post.id} post={post} 
        />
      ))}
    </div>
  );
}
