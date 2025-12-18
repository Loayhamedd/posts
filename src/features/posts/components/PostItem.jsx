import { useState } from "react";
import { useDispatch } from "react-redux";
import { deletePost, updatePost } from "../store/postsSlice";

export default function PostItem({ post }) {
  const dispatch = useDispatch();

  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(post.title);
  const [body, setBody] = useState(post.body);

  const handleDelete = () => {
    dispatch(deletePost(post.id));
  };

  const handleUpdate = () => {
    dispatch(
      updatePost({
        id: post.id,
        title,
        body,
      })
    );
    setIsEditing(false);
  };

  return (
    <div className="bg-white p-4 rounded-xl shadow border">
      {isEditing ? (
        <>
          <input
            className="w-full border p-2 rounded mb-2"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <textarea
            className="w-full border p-2 rounded mb-2"
            value={body}
            onChange={(e) => setBody(e.target.value)}
          />

          <div className="flex gap-2">
            <button
              onClick={handleUpdate}
              className="bg-green-600 text-white px-4 py-1 rounded"
            >
              حفظ
            </button>
            <button
              onClick={() => setIsEditing(false)}
              className="bg-gray-400 text-white px-4 py-1 rounded"
            >
              Cancel
            </button>
          </div>
        </>
      ) : (
        <>
          <h3 className="font-bold text-lg mb-1">{post.title}</h3>
          <p className="text-gray-600 mb-3">{post.body}</p>

          <div className="flex gap-2">
            <button
              onClick={() => setIsEditing(true)}
              className="bg-blue-600 text-white px-4 py-1 rounded"
            >
              update
            </button>
            <button
              onClick={handleDelete}
              className="bg-red-600 text-white px-4 py-1 rounded"
            >
              delete
            </button>
          </div>
        </>
      )}
    </div>
  );
}
