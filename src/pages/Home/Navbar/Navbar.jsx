import { FaBell } from "react-icons/fa";
import { useAuth } from "../../../contexts/AuthContext";
import { Link } from "react-router";

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <nav className="bg-white shadow-md px-4 py-2 flex justify-between items-center">
      <div className="flex items-center gap-2">
        <img src="/logo.png" alt="Logo" className="h-8" />
        <span className="text-xl font-bold text-blue-600">ForumX</span>
      </div>

      <ul className="flex items-center gap-4">
        <li>
          <Link to="/" className="hover:text-blue-600">
            Home
          </Link>
        </li>
        <li>
          <Link to="/membership" className="hover:text-blue-600">
            Membership
          </Link>
        </li>
        <li>
          <FaBell className="text-xl hover:text-blue-600" />
        </li>

        {!user ? (
          <li>
            <Link to="/login">
              <button className="bg-blue-600 text-white px-4 py-1 rounded hover:bg-blue-700">
                Join Us
              </button>
            </Link>
          </li>
        ) : (
          <div className="relative group">
            <img
              src={user.photoURL}
              alt="Profile"
              className="w-10 h-10 rounded-full border-2 border-blue-600 cursor-pointer"
            />
            <div className="absolute right-0 mt-2 w-40 bg-white shadow-lg rounded-md p-2 hidden group-hover:block">
              <p className="text-sm font-semibold text-center">
                {user.displayName}
              </p>
              <Link
                to="/dashboard"
                className="block px-2 py-1 hover:bg-gray-100 rounded"
              >
                Dashboard
              </Link>
              <button
                onClick={logout}
                className="w-full text-left px-2 py-1 hover:bg-gray-100 rounded"
              >
                Logout
              </button>
            </div>
          </div>
        )}
      </ul>
    </nav>
  );
};

export default Navbar;
