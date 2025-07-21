import { useState } from "react";
import { Outlet, NavLink, Link } from "react-router";
import LogoIcon from "../shared/LogoIcon/LogoIcon";
import { IoClose, IoMenu } from "react-icons/io5";
import {
  FaHome,
  FaUser,
  FaPlusCircle,
  FaFileAlt,
  FaBullhorn,
  FaUsersCog,
  FaExclamationTriangle,
  FaUserShield,
} from "react-icons/fa";
import { useQuery } from "@tanstack/react-query";
import useAuth from "../hooks/useAuth";
import useAxiosSecure from "../hooks/useAxiosSecure";
import Loading from "../components/Loading/Loading";

const DashboardLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();

  const { data: dbUser = {}, isLoading: userLoading } = useQuery({
    queryKey: ["dbUser", user?.email],
    queryFn: async () => {
      const res = await axiosSecure.get(`/users/${user.email}`);
      return res.data;
    },
    enabled: !!user?.email,
  });

  if (userLoading) {
    return <Loading></Loading>;
  }

  return (
    <div className="min-h-screen  md:h-screen flex flex-col md:flex-row overflow-hidden">
      {/* Mobile Top Bar */}
      <div className="md:hidden flex items-center justify-between p-4 shadow  bg-gradient-to-r from-green-100 to-blue-100 text-black">
        <LogoIcon />
        <button
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="text-gray-700"
        >
          {isSidebarOpen ? <IoClose size={28} /> : <IoMenu size={28} />}
        </button>
      </div>

      {/* Sidebar */}
      <aside
        className={` bg-gradient-to-r from-blue-100 to-green-100 text-black p-6 shadow-md w-64 transform transition-transform duration-300 
        md:translate-x-0 md:static absolute z-50 h-full top-0 left-0 
        ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <LogoIcon />
        <h2 className="text-xl font-bold mt-6 mb-4">Dashboard</h2>

        <nav className="flex flex-col gap-2">
          <Link
            to="/dashboard"
            className="flex items-center gap-2 text-gray-700 hover:text-[#0fbc40]"
          >
            <FaHome className="w-4 h-4" />
            Home
          </Link>
          {(dbUser.role === "user" || dbUser.role === "member") && (
            <>
              <NavLink
                to="/dashboard/my-profile"
                className={({ isActive }) =>
                  `flex items-center gap-2 ${
                    isActive ? "text-[#0fbc40] font-semibold" : "text-gray-700"
                  }`
                }
                onClick={() => setIsSidebarOpen(false)}
              >
                <FaUser className="w-4 h-4" />
                My Profile
              </NavLink>

              <NavLink
                to="/dashboard/add-post"
                className={({ isActive }) =>
                  `flex items-center gap-2 ${
                    isActive ? "text-[#0fbc40] font-semibold" : "text-gray-700"
                  }`
                }
                onClick={() => setIsSidebarOpen(false)}
              >
                <FaPlusCircle className="w-4 h-4" />
                Add Post
              </NavLink>

              <NavLink
                to="/dashboard/my-posts"
                className={({ isActive }) =>
                  `flex items-center gap-2 ${
                    isActive ? "text-[#0fbc40] font-semibold" : "text-gray-700"
                  }`
                }
                onClick={() => setIsSidebarOpen(false)}
              >
                <FaFileAlt className="w-4 h-4" />
                My Posts
              </NavLink>
            </>
          )}

          {dbUser?.role === "admin" && (
            <>
              <NavLink
                to="/dashboard/admin-profile"
                className={({ isActive }) =>
                  `flex items-center gap-2 ${
                    isActive ? "text-[#0fbc40] font-semibold" : "text-gray-700"
                  }`
                }
                onClick={() => setIsSidebarOpen(false)}
              >
                <FaUserShield className="w-4 h-4" />
                Admin Profile
              </NavLink>

              <NavLink
                to="/dashboard/manage-users"
                className={({ isActive }) =>
                  `flex items-center gap-2 ${
                    isActive ? "text-[#0fbc40] font-semibold" : "text-gray-700"
                  }`
                }
                onClick={() => setIsSidebarOpen(false)}
              >
                <FaUsersCog className="w-4 h-4" />
                Manage Users
              </NavLink>

              <NavLink
                to="/dashboard/reported-activities"
                className={({ isActive }) =>
                  `flex items-center gap-2 ${
                    isActive ? "text-[#0fbc40] font-semibold" : "text-gray-700"
                  }`
                }
                onClick={() => setIsSidebarOpen(false)}
              >
                <FaExclamationTriangle className="w-4 h-4" />
                Reported Activities
              </NavLink>

              <NavLink
                to="/dashboard/make-announcement"
                className={({ isActive }) =>
                  `flex items-center gap-2 ${
                    isActive ? "text-[#0fbc40] font-semibold" : "text-gray-700"
                  }`
                }
                onClick={() => setIsSidebarOpen(false)}
              >
                <FaBullhorn className="w-4 h-4" />
                Make Announcement
              </NavLink>
            </>
          )}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-8 overflow-y-auto h-screen">
        <Outlet />
      </main>
    </div>
  );
};

export default DashboardLayout;
