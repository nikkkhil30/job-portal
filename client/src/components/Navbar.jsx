import React, { useContext, useState, useRef, useEffect } from "react";
import { assets } from "../assets/assets";
import { useClerk, UserButton, useUser } from "@clerk/clerk-react";
import { Link } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import { MoreVertical, Shield, Briefcase, User } from "lucide-react";

const Navbar = () => {
  const { openSignIn } = useClerk();
  const { user } = useUser();
  const { setShowRecruiterLogin } = useContext(AppContext);

  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef();

  /* --- REMOVED DARK MODE LOGIC COMPLETELY --- */

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-indigo-100 dark:border-gray-700 shadow-sm sticky top-0 z-50">
      <div
        className="container px-4 2xl:px-20 mx-auto flex justify-between items-center"
        style={{ height: "80px" }}
      >
        {/* Logo */}
        <Link to="/" className="flex items-center">
          <img
            src={assets.joboffer}
            alt="Job Offer"
            className="h-12 w-auto object-contain cursor-pointer"
            style={{ maxHeight: "50px" }}
          />
          <img
            src={assets.logo}
            alt="Logo"
            className="h-30 w-auto object-contain cursor-pointer"
            style={{ maxHeight: "100px" }}
          />
        </Link>

        {/* Right Section */}
        <div className="flex items-center gap-4">

          {user ? (
            <div className="flex items-center gap-4 text-gray-800 dark:text-gray-200 font-medium">
              <Link
                to="/applications"
                className="hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors"
              >
                Applied Jobs
              </Link>
              <span className="text-gray-400">|</span>
              <span className="hidden sm:inline">
                Hi, <span className="font-semibold">{user.firstName}</span>
              </span>
              <UserButton afterSignOutUrl="/" />
            </div>
          ) : (
            <div className="relative" ref={menuRef}>
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="p-2 rounded-full hover:bg-indigo-100 dark:hover:bg-gray-700 transition"
              >
                <MoreVertical className="h-6 w-6 text-gray-700 dark:text-gray-300" />
              </button>

              {menuOpen && (
                <div className="absolute right-0 mt-3 w-52 bg-white/95 dark:bg-gray-800/95 backdrop-blur-lg border border-gray-200 dark:border-gray-600 rounded-2xl shadow-lg overflow-hidden animate-dropdown">
                  <ul className="text-sm text-gray-700 dark:text-gray-200 font-medium">
                    <li>
                      <Link
                        to="/super-admin"
                        onClick={() => setMenuOpen(false)}
                        className="flex items-center w-full px-4 py-3 gap-3 hover:bg-indigo-50 dark:hover:bg-gray-700 transition"
                      >
                        <Shield className="h-4 w-4 text-indigo-600" />
                        Super Admin
                      </Link>
                    </li>
                    <li>
                      <button
                        onClick={() => {
                          setShowRecruiterLogin(true);
                          setMenuOpen(false);
                        }}
                        className="flex items-center w-full px-4 py-3 gap-3 hover:bg-indigo-50 dark:hover:bg-gray-700 transition"
                      >
                        <Briefcase className="h-4 w-4 text-indigo-600" />
                        Recruiter Login
                      </button>
                    </li>
                    <li>
                      <button
                        onClick={() => {
                          openSignIn();
                          setMenuOpen(false);
                        }}
                        className="flex items-center w-full px-4 py-3 gap-3 hover:bg-indigo-50 dark:hover:bg-gray-700 transition"
                      >
                        <User className="h-4 w-4 text-indigo-600" />
                        User Login
                      </button>
                    </li>
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      <style>{`
        @keyframes dropdown {
          from {
            opacity: 0;
            transform: translateY(-8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-dropdown {
          animation: dropdown 0.18s ease-in-out;
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
