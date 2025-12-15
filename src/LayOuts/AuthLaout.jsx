import React from "react";
import Logo from "../Components/Logo/Logo";
import { Outlet } from "react-router";

const AuthLayout = () => {
  return (
    <div className="relative w-full h-screen">
      {/* Logo on top-left (absolute, takes ZERO layout space) */}
      <div className="absolute top-6 left-6 z-10">
        <Logo />
      </div>

      {/* Auth pages load here */}
      <Outlet />
    </div>
  );
};

export default AuthLayout;
