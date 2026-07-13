
import React, { useContext, useEffect, useState } from "react";
import { assets } from "../assets/assets";
import { AppContext } from "../context/AppContext";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const SuperAdmin = () => {
  const { setIsAdminAuthenticated } = useContext(AppContext);

  const [state, setState] = useState("Login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");

  const navigate = useNavigate();

  const BASE_URL = "http://localhost:8081/api/super-admin";

  useEffect(() => {
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "unset";
    };
  }, []);

  const onSubmitHandler = async (e) => {
    e.preventDefault();

    try {
      const url =
        state === "Login"
          ? `${BASE_URL}/login`
          : `${BASE_URL}/signup`;

      const payload =
        state === "Login"
          ? {
              email,
              password,
            }
          : {
              name,
              email,
              password,
            };

      const response = await fetch(url, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`HTTP Error ${response.status}`);
      }

      const data = await response.json();

      console.log("SUPER ADMIN RESPONSE =>", data);

      if (!data.success) {
        alert(data.message || "Operation failed");
        return;
      }

      if (state === "Login") {
        localStorage.setItem(
          "superAdmin",
          JSON.stringify(data.admin || {})
        );

        setIsAdminAuthenticated(true);

        alert(data.message || "Login Successful");

        navigate("/admin-dashboard");
      } else {
        alert("Account Created Successfully!");

        setState("Login");

        setName("");
        setEmail("");
        setPassword("");
      }
    } catch (error) {
      console.error("Super Admin Error:", error);
      alert("Unable to connect to server.");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-center items-center bg-purple-400 backdrop-blur-md">
      <motion.form
        initial={{ y: 60, opacity: 0, scale: 0.95 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: 60, opacity: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        onSubmit={onSubmitHandler}
        className="relative w-[95%] sm:w-[400px] rounded-2xl bg-white/20 dark:bg-gray-900/40 backdrop-blur-2xl border border-white/10 p-10 shadow-2xl"
      >
        <h1 className="text-center text-2xl font-semibold text-gray-900 dark:text-gray-100 mb-1">
          Super Admin {state}
        </h1>

        {state === "Sign Up" && (
          <div className="border px-4 py-2 flex items-center gap-2 rounded-full mt-3 bg-white/70 dark:bg-gray-800/70">
            <img src={assets.person_icon} alt="name" />

            <input
              className="outline-none bg-transparent text-sm w-full text-gray-800 dark:text-gray-200"
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
        )}

        <div className="border px-4 py-2 flex items-center gap-2 rounded-full mt-3 bg-white/70 dark:bg-gray-800/70">
          <img src={assets.email_icon} alt="email" />

          <input
            className="outline-none bg-transparent text-sm w-full text-gray-800 dark:text-gray-200"
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="border px-4 py-2 flex items-center gap-2 rounded-full mt-3 bg-white/70 dark:bg-gray-800/70">
          <img src={assets.lock_icon} alt="password" />

          <input
            className="outline-none bg-transparent text-sm w-full text-gray-800 dark:text-gray-200"
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        {state === "Login" && (
          <p
            className="text-sm text-violet-500 mt-3 text-right cursor-pointer hover:underline"
            onClick={() =>
              alert("Password reset feature not implemented yet.")
            }
          >
            Forgot Password?
          </p>
        )}

        <button
          type="submit"
          className="bg-gradient-to-r from-violet-600 to-fuchsia-500 w-full text-white py-2.5 rounded-full mt-6 font-medium hover:opacity-90 transition"
        >
          {state === "Login" ? "Login" : "Create Account"}
        </button>

        <p className="mt-5 text-center text-sm text-gray-600 dark:text-gray-300">
          {state === "Login" ? (
            <>
              Don’t have an account?{" "}
              <span
                className="cursor-pointer text-violet-500 font-medium"
                onClick={() => setState("Sign Up")}
              >
                Sign Up
              </span>
            </>
          ) : (
            <>
              Already have an account?{" "}
              <span
                className="cursor-pointer text-violet-500 font-medium"
                onClick={() => setState("Login")}
              >
                Login
              </span>
            </>
          )}
        </p>

        <img
          src={assets.cross_icon}
          alt="close"
          onClick={() => navigate("/")}
          className="absolute top-4 right-4 w-5 h-5 cursor-pointer hover:scale-110 transition"
        />
      </motion.form>
    </div>
  );
};

export default SuperAdmin;
