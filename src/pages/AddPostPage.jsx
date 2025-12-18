export default function AddPostPage() {
  return (
    <div className="p-6 max-w-xl mx-auto">
      <h2 className="text-2xl font-bold mb-6">Add New Post</h2>

      <form className="bg-white shadow rounded-xl p-6 space-y-4">
        <div>
          <label className="block mb-1 font-medium">Title</label>
          <input
            type="text"
            className="w-full border rounded px-3 py-2 focus:outline-none focus:ring focus:ring-blue-300"
            placeholder=" Post Title"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">Content</label>
          <textarea
            rows="5"
            className="w-full border rounded px-3 py-2 focus:outline-none focus:ring focus:ring-blue-300"
            placeholder="Post Content"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        >
          Save Post
        </button>
      </form>
    </div>
  );
}
