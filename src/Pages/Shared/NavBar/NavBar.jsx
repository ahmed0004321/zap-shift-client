import React from "react";
import { Link, NavLink } from "react-router";
import Logo from "../../../Components/Logo/Logo";
import { CiLocationArrow1 } from "react-icons/ci";
import useAuth from "../../../Hooks/useAuth";

const NavBar = () => {
  const { user, logOut } = useAuth();
  console.log(user);
  const handleLogOut = () => {
    logOut()
      .then((result) => {
        console.log(result?.user);
      })
      .catch((err) => {
        console.log(err);
      });
  };
  const links = (
    <>
      <li>
        <NavLink to="/services">Services</NavLink>
      </li>
      <li>
        <NavLink to="/coverage">Coverage</NavLink>
      </li>
      <li>
        <NavLink to="/aboutUs">About Us</NavLink>
      </li>
      <li>
        <NavLink to="/pricing">Pricing</NavLink>
      </li>
      <li>
        <NavLink to="/sendPercel">Send Percel</NavLink>
      </li>
      <li>
        <NavLink to="/rider">Be A Rider</NavLink>
      </li>

      {
        user && <>
        <li>
        <NavLink to="/dashboard/my-parcels">Dashboard</NavLink>
      </li>
        </>
      }
    </>
  );

  

  return (
    <div className="navbar bg-base-100 shadow-sm px-4 rounded-3xl">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-[1] mt-3 w-52 p-2 shadow"
          >
            {links}
          </ul>
        </div>
        <Link to="/" className="btn btn-ghost text-xl font-bold">
          <span className="w-8">
            <Logo></Logo>
          </span>
          ZapShift
        </Link>
      </div>

      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1 gap-1">{links}</ul>
      </div>

      <div className="navbar-end gap-2">
        {/* ✅ Added user image (NO existing code changed) */}
        {user && (
          <img
            src={user?.photoURL || "https://via.placeholder.com/40"}
            alt="User Avatar"
            className="w-10 h-10 rounded-full object-cover"
          />
        )}

        {user ? (
          <>
            <NavLink
              onClick={handleLogOut}
              to="/"
              className="btn btn-outline rounded-xl"
            >
              Sign Out
            </NavLink>
          </>
        ) : (
          <>
            <NavLink to="/login" className="btn btn-outline rounded-xl">
              Sign In
            </NavLink>

            <NavLink
              to="/register"
              className="btn text-black bg-[#CAEB66] rounded-xl"
            >
              Register
            </NavLink>
          </>
        )}
      </div>

      <p className="text-3xl m-2 rounded-full btn hover:bg-[#CAEB66]">
        <CiLocationArrow1></CiLocationArrow1>
      </p>
    </div>
  );
};

export default NavBar;
