import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchPosts, deletePost } from "../store/postsSlice";
import EditPostModal from "../features/modals/EditPostModal";
import ConfirmDeleteModal from "../features/modals/ConfirmDeleteModal";
import Loader from "../ui/Loader";
import Pagination from "../ui/Pagination";

export default function PostsPage() {
  const dispatch = useDispatch();
  const { items, status } = useSelector((state) => state.posts);

  const [editPost, setEditPost] = useState(null);
  const [deletePostId, setDeletePostId] = useState(null);

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 6;
  const totalPages = Math.ceil(items.length / postsPerPage);

  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;
  const currentPosts = items.slice(indexOfFirstPost, indexOfLastPost);

  useEffect(() => {
    if (status === "idle") dispatch(fetchPosts());
  }, [dispatch, status]);

  if (status === "loading") return <Loader />;

  return (
    <>
      <div className="p-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {currentPosts.map((post) => (
          <div
            key={post.id}
            className="bg-white p-4 rounded shadow hover:shadow-lg transition flex flex-col justify-between h-60"
          >
            <div>
              <h3 className="font-bold mb-2 line-clamp-1">{post.title}</h3>
              <p className="text-gray-600 text-sm line-clamp-3">{post.body}</p>
            </div>

            <div className="flex gap-2 mt-4">
              <button
                onClick={() => setEditPost(post)}
                className="flex-1 px-3 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600 transition"
              >
                Update
              </button>

              <button
                onClick={() => setDeletePostId(post.id)}
                className="flex-1 px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700 transition"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={(page) => setCurrentPage(page)}
      />

      {/* Modals */}
      {editPost && (
        <EditPostModal
          post={editPost}
          isOpen={true}
          onClose={() => setEditPost(null)}
        />
      )}

      {deletePostId && (
        <ConfirmDeleteModal
          onCancel={() => setDeletePostId(null)}
          onConfirm={() => {
            dispatch(deletePost(deletePostId));
            setDeletePostId(null);
          }}
        />
      )}
    </>
  );
}
