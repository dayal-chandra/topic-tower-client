import React from "react";
import { Outlet } from "react-router";

const RootLayout = () => {
  return (
    <div>
      <h1>Header</h1>
      <main className="">
        <Outlet></Outlet>
      </main>
      <h1>Footer</h1>
    </div>
  );
};

export default RootLayout;
