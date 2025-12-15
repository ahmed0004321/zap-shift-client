import React from "react";
import { NavLink, Outlet } from "react-router";
import useAuth from "../Hooks/useAuth";
import Loading from "../Pages/Shared/Loader/Loading";

const DashboardLayout = () => {
  const { loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loading />
      </div>
    );
  }

  // Active NavLink styling
  const navLinkClass = ({ isActive }) =>
    `group flex items-center gap-3 px-3 py-2 rounded-lg transition
     ${
       isActive
         ? "bg-primary text-white font-semibold"
         : "text-gray-600 hover:bg-base-300"
     }`;

  return (
    <div className="drawer lg:drawer-open min-h-screen">
      <input id="my-drawer-4" type="checkbox" className="drawer-toggle" />

      {/* MAIN CONTENT */}
      <div className="drawer-content flex flex-col min-h-screen">
        {/* TOP NAVBAR */}
        <nav className="navbar bg-base-300 px-4 shadow-sm">
          <label
            htmlFor="my-drawer-4"
            className="btn btn-square btn-ghost lg:hidden"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="size-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M4 6h16" />
              <path d="M4 12h16" />
              <path d="M4 18h16" />
            </svg>
          </label>

          <h2 className="text-lg font-semibold">Dashboard</h2>
        </nav>

        {/* PAGE CONTENT */}
        <div className="p-4 grow bg-base-100">
          <Outlet />
        </div>
      </div>

      {/* SIDEBAR */}
      <div className="drawer-side">
        <label htmlFor="my-drawer-4" className="drawer-overlay" />

        <aside className="w-64 min-h-full bg-base-200 flex flex-col">
          {/* BRAND */}
          <div className="p-4 border-b">
            <h1 className="text-xl font-bold text-[#CAEB66]">ZapShift</h1>
            <p className="text-sm text-gray-500">Dashboard Panel</p>
          </div>

          {/* MENU */}
          <ul className="menu p-4 gap-1 flex-1">
            {/* HOME */}
            <li>
              <NavLink to="/" className={navLinkClass}>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="size-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="2"
                  stroke="currentColor"
                >
                  <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" />
                  <path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                </svg>
                Homepage
              </NavLink>
            </li>

            {/* MY PARCELS */}
            <li>
              <NavLink to="/dashboard/my-parcels" className={navLinkClass}>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="size-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="2"
                  stroke="currentColor"
                >
                  <path d="M3 7v10a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V7H3z" />
                  <path d="M3 7l9 6l9-6" />
                </svg>
                My Parcels
              </NavLink>
            </li>

            {/* PAYMENT HISTORY */}
            <li>
              <NavLink to="/dashboard/payment-history" className={navLinkClass}>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="size-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="2"
                  stroke="currentColor"
                >
                  <path d="M3 7v10a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V7H3z" />
                  <path d="M3 7l9 6l9-6" />
                </svg>
                Payment History
              </NavLink>
            </li>

            {/* SETTINGS */}
            <li>
              <NavLink to="/dashboard/settings" className={navLinkClass}>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="size-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="2"
                  stroke="currentColor"
                >
                  <circle cx="12" cy="12" r="3" />
                  <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33H15a1.65 1.65 0 0 0-1 1.51V22a2 2 0 1 1-4 0v-.1a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82A1.65 1.65 0 0 0 2 13H2a2 2 0 1 1 0-4h.1A1.65 1.65 0 0 0 3.6 8a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 8 3.6V3.5a2 2 0 1 1 4 0v.1a1.65 1.65 0 0 0 1 1.51A1.65 1.65 0 0 0 14.82 5l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 18.4 10h.1a2 2 0 1 1 0 4h-.1a1.65 1.65 0 0 0-1.51 1z" />
                </svg>
                Settings
              </NavLink>
            </li>
          </ul>
        </aside>
      </div>
    </div>
  );
};

export default DashboardLayout;
