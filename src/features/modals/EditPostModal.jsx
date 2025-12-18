import { Dialog } from "@headlessui/react";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { updatePost } from "../../store/postsSlice";


export default function EditPostModal({ post, isOpen, onClose }) {
  const dispatch = useDispatch();

  const [title, setTitle] = useState(post.title);
  const [body, setBody] = useState(post.body);

  const handleSave = () => {
    dispatch(
      updatePost({
        ...post,
        title,
        body,
      })
    );
    onClose();
  };

  return (
    <Dialog open={isOpen} onClose={onClose} className="relative z-50">
      <div className="fixed inset-0 bg-black/40" aria-hidden="true" />

      <div className="fixed inset-0 flex items-center justify-center p-4">
        <Dialog.Panel className="w-full max-w-md rounded bg-white p-6 space-y-4">
          <Dialog.Title className="text-lg font-bold">
            Edit Post
          </Dialog.Title>

          <input
            className="w-full border p-2 rounded"
            value={title}
            onChange={e => setTitle(e.target.value)}
          />

          <textarea
            className="w-full border p-2 rounded"
            rows="4"
            value={body}
            onChange={e => setBody(e.target.value)}
          />

          <div className="flex justify-end gap-2">
            <button
              onClick={onClose}
              className="px-4 py-2 border rounded"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="px-4 py-2 bg-blue-600 text-white rounded"
            >
              save
            </button>
          </div>
        </Dialog.Panel>
      </div>
    </Dialog>
  );
}
