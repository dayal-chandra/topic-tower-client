import React from "react";
import { Outlet } from "react-router";
import LogoIcon from "../shared/LogoIcon/LogoIcon";

const AuthLayout = () => {
  return (
    <div className="max-w-7xl mx-auto py-3 px-5">
      <LogoIcon></LogoIcon>
      <Outlet></Outlet>
    </div>
  );
};

export default AuthLayout;
