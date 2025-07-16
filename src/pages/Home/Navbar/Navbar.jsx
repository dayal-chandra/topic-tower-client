import { FaBell, FaMoon } from "react-icons/fa";
import useAuth from "../../../hooks/useAuth";
import { Link } from "react-router";
import { useEffect, useState } from "react";
import { MdOutlineWbSunny } from "react-icons/md";
import LogoIcon from "../../../shared/LogoIcon/LogoIcon";

const Navbar = () => {
  const { user, logout } = useAuth();

  const [theme, setTheme] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") || "light";
    document.documentElement.setAttribute("data-theme", savedTheme);
    setTheme(savedTheme === "dark");
  }, []);

  const toggleTheme = () => {
    const newTheme = !theme;
    setTheme(newTheme);
    const appliedTheme = newTheme ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", appliedTheme);
    localStorage.setItem("theme", appliedTheme);
  };

  return (
    <div className="shadow-md ">
      <nav className="max-w-7xl mx-auto px-5 py-3 flex justify-between items-center">
        <LogoIcon></LogoIcon>

        <ul className="flex items-center gap-4">
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/membership">Membership</Link>
          </li>
          <li>
            <FaBell className="text-xl " />
          </li>

          <button type="button" onClick={toggleTheme}>
            {theme ? (
              <MdOutlineWbSunny className="text-xl " />
            ) : (
              <FaMoon className="text-xl " />
            )}
          </button>

          {!user ? (
            <li>
              <Link to="/login">
                <button className="bg-[#d8fb78] text-black px-4 py-[5px] rounded border border-[#d8fb78]">
                  Join Us
                </button>
              </Link>
            </li>
          ) : (
            <div className="relative group">
              <img
                src={user.photoURL}
                alt="Profile"
                className="w-10 h-10 rounded-full border-2 border-[#d8fb78] cursor-pointer"
              />
              <div className="absolute right-0 mt-2 w-40 bg-white shadow-lg rounded-md p-2 hidden group-hover:block z-10">
                <p className="text-sm font-semibold text-center text-gray-700">
                  {user.displayName}
                </p>
                <Link
                  to="/dashboard"
                  className="block px-2 py-1 hover:bg-primary/10 rounded"
                >
                  Dashboard
                </Link>
                <button
                  onClick={logout}
                  className="w-full text-left px-2 py-1 hover:bg-primary/10 rounded"
                >
                  Logout
                </button>
              </div>
            </div>
          )}
        </ul>
      </nav>
    </div>
  );
};

export default Navbar;
