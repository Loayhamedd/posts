import PostItem from "./PostItem";

export default function PostList({ posts }) {
  if (!posts.length) {
    return <p className="text-center">No posts available</p>;
  }

  return (
    <div className="space-y-4">
      {posts.map((post) => (
        <PostItem key={post.id} post={post} />
      ))}
    </div>
  );
}
