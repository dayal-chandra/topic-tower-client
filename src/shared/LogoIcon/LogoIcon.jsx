import React from "react";
import { Link } from "react-router";

const LogoIcon = () => {
  return (
    <Link to="/">
      <div className="flex items-center gap-1">
        <img src="/logo.png" alt="Logo" className="h-8" />
        <span className="text-2xl font-bold">TopicTower</span>
      </div>
    </Link>
  );
};

export default LogoIcon;
