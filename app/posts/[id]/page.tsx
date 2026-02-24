"use client";

import { Post } from "@/app/type/post";
import { useQuery } from "@tanstack/react-query";
import { useParams } from "next/navigation";

export default function PostDetailPage() {
  const params = useParams();
  const id = params.id as string;

  const { data, isLoading, isError, error } = useQuery<Post>({
    queryKey: ["post", id],
    queryFn: async () => {
      const res = await fetch(
        `https://jsonplaceholder.typicode.com/posts/${id}`
      );

      if (!res.ok) throw new Error("Failed to fetch post");

      return res.json();
    },
  });

  if (isLoading) return <p>Loading post...</p>;
  if (isError) return <p>Error: {(error as Error).message}</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>{data?.title}</h1>
      <p>{data?.body}</p>
    </div>
  );
}
