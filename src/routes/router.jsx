import { createBrowserRouter } from "react-router";
import RootLayout from "../Layout/RootLayout";
import Home from "../pages/Home/Home/Home";
import Login from "../pages/Authentication/Login/Login";
import AuthLayout from "../Layout/AuthLayout";
import Register from "../pages/Authentication/Register/Register";
import Membership from "../pages/Membership/Membership";
import DashboardLayout from "../Layout/DashboardLayout";
import PrivateRoute from "../privateroute/PrivateRoute";
import MyProfile from "../pages/Dashboard/MyProfile/MyProfile";
import AddPost from "../pages/Dashboard/AddPost/AddPost";
import MyPosts from "../pages/Dashboard/MyPosts/MyPosts";
import DashboardHome from "../pages/Dashboard/DashboardHome/DashboardHome";
import MakeAnnouncement from "../pages/Dashboard/MakeAnnouncement/MakeAnnouncement";
import PostDetails from "../pages/Home/PostDetails/PostDetails";
import ManageUsers from "../pages/AdminDashboard/ManageUsers/ManageUsers";
import PostComments from "../pages/Dashboard/MyPosts/PostComments";
import ReportedActivities from "../pages/AdminDashboard/ManageUsers/ReportedActivities";
import AdminProfile from "../pages/AdminDashboard/ManageUsers/AdminProfile";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      {
        path: "/",
        Component: Home,
      },
      {
        path: "/membership",
        element: (
          <PrivateRoute>
            <Membership></Membership>
          </PrivateRoute>
        ),
      },
      {
        path: "/post-details/:id",
        Component: PostDetails,
      },
    ],
  },
  {
    path: "/",
    Component: AuthLayout,
    children: [
      {
        path: "login",
        Component: Login,
      },
      {
        path: "register",
        Component: Register,
      },
    ],
  },
  {
    path: "/dashboard",
    element: (
      <PrivateRoute>
        <DashboardLayout></DashboardLayout>
      </PrivateRoute>
    ),
    children: [
      {
        index: true,
        Component: DashboardHome,
      },
      {
        path: "my-profile",
        element: (
          <PrivateRoute>
            <MyProfile></MyProfile>
          </PrivateRoute>
        ),
      },
      {
        path: "add-post",
        element: (
          <PrivateRoute>
            <AddPost></AddPost>
          </PrivateRoute>
        ),
      },
      {
        path: "my-posts",
        element: (
          <PrivateRoute>
            <MyPosts></MyPosts>
          </PrivateRoute>
        ),
      },
      {
        path: "admin-profile",
        element: (
          <PrivateRoute>
            <AdminProfile></AdminProfile>
          </PrivateRoute>
        ),
      },

      {
        path: "make-announcement",
        element: (
          <PrivateRoute>
            <MakeAnnouncement></MakeAnnouncement>
          </PrivateRoute>
        ),
      },
      {
        path: "manage-users",
        element: (
          <PrivateRoute>
            <ManageUsers></ManageUsers>
          </PrivateRoute>
        ),
      },
      {
        path: "reported-activities",
        element: (
          <PrivateRoute>
            <ReportedActivities></ReportedActivities>
          </PrivateRoute>
        ),
      },
      {
        path: "comments/:postId",
        element: (
          <PrivateRoute>
            <PostComments></PostComments>
          </PrivateRoute>
        ),
      },
    ],
  },
]);
