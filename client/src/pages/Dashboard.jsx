import React, { useEffect, useState, useRef } from "react";
import { NavLink, useNavigate, Outlet } from "react-router-dom";
import { assets } from "../assets/assets";

const Dashboard = () => {
  const navigate = useNavigate();
  const [recruiter, setRecruiter] = useState(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Load recruiter info
  useEffect(() => {
    const storedRecruiter = localStorage.getItem("recruiter");
    if (storedRecruiter) {
      setRecruiter(JSON.parse(storedRecruiter));
    }
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () =>
      document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("recruiter");
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f4f7fb] via-[#f9fbff] to-[#eef3ff] text-[#1d2b4f]">

      {/* NAVBAR */}
      <div className="backdrop-blur-xl bg-white/80 shadow-md border-b border-gray-200 py-3 sticky top-0 z-50">
        <div className="px-6 flex justify-between items-center">

          {/* Logo */}
          <img
            onClick={() => navigate("/")}
            className="h-12 cursor-pointer transition-transform hover:scale-105"
            src={assets.logo}
            alt="JobVerse Logo"
          />

          {/* Right Side */}
          <div className="flex items-center gap-8">

            {/* Username */}
            <p className="hidden sm:block text-gray-700 font-semibold tracking-wide">
              Welcome, {recruiter?.name || "Recruiter"}
            </p>

            {/* Profile Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <img
                className="w-10 h-10 rounded-full object-cover cursor-pointer border border-gray-300 
                hover:shadow-lg hover:scale-105 transition-all"
                src={assets.company_icon}
                alt="profile"
                onClick={() => setDropdownOpen(!dropdownOpen)}
              />

              {dropdownOpen && (
                <div className="absolute top-12 right-0 bg-white shadow-xl border rounded-xl w-40 p-2 z-20">
                  <li
                    className="list-none py-2 px-4 cursor-pointer text-sm font-medium 
                    hover:bg-blue-50 rounded-lg transition"
                    onClick={handleLogout}
                  >
                    Logout
                  </li>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Sidebar + Content */}
      <div className="flex">

        {/* SIDEBAR */}
        <div className="w-60 min-h-screen bg-white border-r border-gray-200 shadow-lg">
          <ul className="flex flex-col gap-2 pt-6 text-gray-700 font-medium">

            <NavLink
              to="/dashboard/add-job"
              className={({ isActive }) =>
                `flex items-center p-3 px-6 gap-3 w-full rounded-lg transition-all 
                hover:bg-blue-50 ${
                  isActive
                    ? "bg-blue-100 text-blue-700 font-semibold border-l-4 border-blue-500"
                    : ""
                }`
              }
            >
              <img className="w-5 opacity-90" src={assets.add_icon} alt="add job" />
              <span>Add Job</span>
            </NavLink>

            <NavLink
              to="/dashboard/manage-jobs"
              className={({ isActive }) =>
                `flex items-center p-3 px-6 gap-3 w-full rounded-lg transition-all 
                hover:bg-blue-50 ${
                  isActive
                    ? "bg-blue-100 text-blue-700 font-semibold border-l-4 border-blue-500"
                    : ""
                }`
              }
            >
              <img className="w-5 opacity-90" src={assets.home_icon} alt="manage jobs" />
              <span>Manage Jobs</span>
            </NavLink>

            <NavLink
              to="/dashboard/view-applications"
              className={({ isActive }) =>
                `flex items-center p-3 px-6 gap-3 w-full rounded-lg transition-all 
                hover:bg-blue-50 ${
                  isActive
                    ? "bg-blue-100 text-blue-700 font-semibold border-l-4 border-blue-500"
                    : ""
                }`
              }
            >
              <img className="w-5 opacity-90" src={assets.person_tick_icon} alt="view applications" />
              <span>View Applications</span>
            </NavLink>

          </ul>
        </div>

        {/* CONTENT AREA */}
        <div className="flex-1 p-8">
          <div className="bg-white shadow-xl border border-gray-200 rounded-2xl p-6">
            <Outlet />
          </div>
        </div>
      </div>

    </div>
  );
};

export default Dashboard;
