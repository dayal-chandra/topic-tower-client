import { Outlet, NavLink } from "react-router";
import LogoIcon from "../shared/LogoIcon/LogoIcon";

const DashboardLayout = () => {
  return (
    <div className="min-h-screen flex">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-100 p-6 shadow-md">
        <LogoIcon></LogoIcon>
        <h2 className="text-xl font-bold mt-6">Dashboard</h2>
        <nav className="flex flex-col gap-2">
          <NavLink
            to="/dashboard/my-profile"
            className={({ isActive }) =>
              isActive ? "text-[#0fbc40] font-semibold" : "text-gray-700"
            }
          >
            My Profile
          </NavLink>
          <NavLink
            to="/dashboard/add-post"
            className={({ isActive }) =>
              isActive ? "text-[#0fbc40] font-semibold" : "text-gray-700"
            }
          >
            Add Post
          </NavLink>
          <NavLink
            to="/dashboard/my-posts"
            className={({ isActive }) =>
              isActive ? "text-[#0fbc40] font-semibold" : "text-gray-700"
            }
          >
            My Posts
          </NavLink>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 bg-white">
        <Outlet />
      </main>
    </div>
  );
};

export default DashboardLayout;
