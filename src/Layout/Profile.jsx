import { useQuery } from "@tanstack/react-query";
import React from "react";
import useAuth from "../hooks/useAuth";
import useAxiosSecure from "../hooks/useAxiosSecure";
import MyProfile from "../pages/Dashboard/MyProfile/MyProfile";
import AdminProfile from "../pages/AdminDashboard/ManageUsers/AdminProfile";

const Profile = () => {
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

  if (userLoading) return <Loading />;

  return (
    <div>
      {dbUser.role === "user" || dbUser.role === "member" ? (
        <MyProfile></MyProfile>
      ) : (
        <AdminProfile></AdminProfile>
      )}
    </div>
  );
};

export default Profile;
