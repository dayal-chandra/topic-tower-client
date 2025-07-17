import { FaBars, FaBell, FaMoon } from "react-icons/fa";
import useAuth from "../../../hooks/useAuth";
import { Link } from "react-router";
import { useEffect, useRef, useState } from "react";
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

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="shadow-md">
      <nav className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        {/* Left side: Logo */}
        <LogoIcon />

        {/* Right side: Desktop Nav */}
        <div className="hidden md:flex items-center gap-4">
          <Link to="/">Home</Link>
          <Link to="/membership">Membership</Link>
          <FaBell className="text-xl" />
          <button type="button" onClick={toggleTheme}>
            {theme ? (
              <MdOutlineWbSunny className="text-xl" />
            ) : (
              <FaMoon className="text-xl" />
            )}
          </button>

          {!user ? (
            <Link to="/login">
              <button className="bg-[#d8fb78] text-black px-4 py-[5px] rounded border border-[#d8fb78]">
                Join Us
              </button>
            </Link>
          ) : (
            <div className="relative" ref={dropdownRef}>
              <img
                src={user.photoURL}
                alt="Profile"
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="w-10 h-10 rounded-full border-2 border-[#d8fb78] cursor-pointer"
              />

              {dropdownOpen && (
                <div className="absolute right-0 mt-2 w-64 bg-white text-black border-2 border-[#d8fb78] shadow-lg rounded-md p-2 z-10">
                  <p className="text-sm font-semibold text-center">
                    {user.displayName}
                  </p>
                  <Link
                    to="/dashboard"
                    className="block px-2 py-1 hover:bg-primary/10 rounded"
                    onClick={() => setDropdownOpen(false)}
                  >
                    Dashboard
                  </Link>
                  <button
                    onClick={() => {
                      logout();
                      setDropdownOpen(false);
                    }}
                    className="w-full text-left px-2 py-1 hover:bg-primary/10 rounded"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right side: Mobile */}
        <div className="md:hidden flex items-center gap-3">
          <FaBell className="text-xl" />
          <button type="button" onClick={toggleTheme}>
            {theme ? (
              <MdOutlineWbSunny className="text-xl" />
            ) : (
              <FaMoon className="text-xl" />
            )}
          </button>

          <button onClick={() => setDrawerOpen(true)}>
            <FaBars className="text-2xl" />
          </button>
        </div>
      </nav>

      {/* Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50">
          <div
            className="absolute inset-0 bg-black opacity-50"
            onClick={() => setDrawerOpen(false)}
          ></div>

          <div className="absolute right-0 top-0 h-full w-64 text-black bg-white shadow-lg p-4 flex flex-col">
            <button
              className="self-end text-lg font-bold mb-4"
              onClick={() => setDrawerOpen(false)}
            >
              ✕
            </button>

            {user && (
              <div className="flex flex-col items-center mb-4">
                <img
                  src={user.photoURL}
                  alt="Profile"
                  className="w-14 h-14 rounded-full border-2 border-[#d8fb78]"
                />
                <p className="mt-2 font-medium text-gray-800">
                  {user.displayName}
                </p>
              </div>
            )}

            <Link
              to="/"
              className="py-2 border-b border-gray-200"
              onClick={() => setDrawerOpen(false)}
            >
              Home
            </Link>
            <Link
              to="/membership"
              className="py-2 border-b border-gray-200"
              onClick={() => setDrawerOpen(false)}
            >
              Membership
            </Link>

            {!user ? (
              <Link
                to="/login"
                className="py-2 mt-3 bg-[#d8fb78] text-black text-center rounded"
                onClick={() => setDrawerOpen(false)}
              >
                Join Us
              </Link>
            ) : (
              <>
                <Link
                  to="/dashboard"
                  className="py-2 border-b border-gray-200"
                  onClick={() => setDrawerOpen(false)}
                >
                  Dashboard
                </Link>
                <button
                  onClick={() => {
                    logout();
                    setDrawerOpen(false);
                  }}
                  className="py-2 text-left"
                >
                  Logout
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Navbar;
