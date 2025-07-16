import React from "react";
import { Outlet } from "react-router";
import Navbar from "../pages/Home/Navbar/Navbar";

const RootLayout = () => {
  return (
    <div>
      <Navbar></Navbar>
      <main className="">
        <Outlet></Outlet>
      </main>
      <h1>Footer</h1>
    </div>
  );
};

export default RootLayout;
