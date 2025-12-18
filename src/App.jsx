import { Routes, Route } from "react-router-dom";
import Navbar from "./ui/Navbar";
import PostsPage from "./pages/PostsPage";
import AddPostPage from "./pages/AddPostPage";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <Routes>
        <Route path="/" element={<PostsPage />} />
        <Route path="/add" element={<AddPostPage />} />
      </Routes>
    </div>
  );
}
