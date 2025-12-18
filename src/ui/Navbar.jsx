import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-slate-900 text-white px-6 py-4 flex justify-between items-center">
      <h1 className="text-xl font-bold">Posts App</h1>

      <div className="flex gap-4">
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive
              ? "text-blue-400 font-semibold"
              : "hover:text-blue-300"
          }
        >
          Posts
        </NavLink>

        <NavLink
          to="/add"
          className={({ isActive }) =>
            isActive
              ? "text-blue-400 font-semibold"
              : "hover:text-blue-300"
          }
        >
           Add Post
        </NavLink>
      </div>
    </nav>
  );
}
