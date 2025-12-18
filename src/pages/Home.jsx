import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import Header from "../ui/Header";
import PostList from "../features/posts/components/PostList";
import { fetchPosts } from "../store/postsSlice";

export default function Home() {
  const dispatch = useDispatch();
  const { posts, loading, error } = useSelector(
    (state) => state.posts
  );

  useEffect(() => {
    dispatch(fetchPosts());
  }, [dispatch]);

  if (loading) {
    return <p className="text-center mt-10"> Loading...</p>;
  }

  if (error) {
    return <p className="text-center mt-10 text-red-500">{error}</p>;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="max-w-4xl mx-auto px-4 py-8">
        <PostList posts={posts} />
      </main>
    </div>
  );
}
