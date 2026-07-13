
import React, { useContext, useEffect, useState } from "react";
import { assets } from "../assets/assets";
import { AppContext } from "../context/AppContext";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const RecruiterLogin = () => {
  const [state, setState] = useState("Login");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");

  const { setShowRecruiterLogin } = useContext(AppContext);
  const navigate = useNavigate();

  // Backend running on 8081
  const BASE_URL = "http://localhost:8081/api/recruiters";

  const onSubmitHandler = async (e) => {
    e.preventDefault();

    try {
      let response;

      if (state === "Login") {
        response = await fetch(`${BASE_URL}/login`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email,
            password,
          }),
        });
      } else {
        response = await fetch(`${BASE_URL}/signup`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name,
            email,
            password,
          }),
        });
      }

      if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
      }

      const data = await response.json();

      console.log("RECRUITER RESPONSE =>", data);

      if (!data.success) {
        alert(data.message || "Operation failed");
        return;
      }

      if (data.recruiter) {
        localStorage.setItem(
          "recruiter",
          JSON.stringify(data.recruiter)
        );
      }

      alert(
        state === "Login"
          ? "Login Successful!"
          : "Account Created Successfully!"
      );

      setShowRecruiterLogin(false);

      navigate("/dashboard/add-job");
    } catch (error) {
      console.error("Recruiter Auth Error:", error);
      alert("Cannot connect to server.");
    }
  };

  useEffect(() => {
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "unset";
    };
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex justify-center items-center bg-gradient-to-br from-[#040914] via-[#0a0f1c] to-[#02050b]">

      <div
        className="absolute inset-0 opacity-40 pointer-events-none
        bg-[radial-gradient(circle_at_50%_50%,rgba(0,212,255,0.3),rgba(0,0,0,0))]
        animate-pulse"
      ></div>

      <motion.form
        initial={{ y: 50, opacity: 0, scale: 0.95 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        onSubmit={onSubmitHandler}
        className="relative w-[95%] sm:w-[420px] rounded-3xl bg-white/10 backdrop-blur-2xl border border-cyan-500/30 p-10 shadow-[0_0_25px_rgba(0,255,255,0.25)] overflow-hidden"
      >
        <div className="absolute inset-0 rounded-3xl border border-cyan-400/20 blur-[2px] pointer-events-none"></div>

        <h1 className="text-center text-3xl font-extrabold tracking-wide text-cyan-300 mb-4">
          {state === "Login"
            ? "Recruiter Login"
            : "Create Recruiter Account"}
        </h1>

        {state === "Signup" && (
          <div className="group mt-4 bg-white/10 px-4 py-3 rounded-xl border border-white/20">
            <input
              className="bg-transparent text-white w-full outline-none"
              type="text"
              placeholder="Company / Recruiter Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
        )}

        <div className="group mt-4 bg-white/10 px-4 py-3 rounded-xl border border-white/20">
          <input
            className="bg-transparent text-white w-full outline-none"
            type="email"
            placeholder="Company Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="group mt-4 bg-white/10 px-4 py-3 rounded-xl border border-white/20">
          <input
            className="bg-transparent text-white w-full outline-none"
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
          type="submit"
          className="w-full text-white py-3 rounded-xl mt-6 font-semibold bg-gradient-to-r from-cyan-500 to-blue-600"
        >
          {state === "Login" ? "Login" : "Create Account"}
        </motion.button>

        <p className="mt-6 text-center text-sm text-gray-300">
          {state === "Login" ? (
            <>
              Don't have an account?{" "}
              <span
                className="cursor-pointer text-cyan-400 hover:underline"
                onClick={() => setState("Signup")}
              >
                Sign Up
              </span>
            </>
          ) : (
            <>
              Already have an account?{" "}
              <span
                className="cursor-pointer text-cyan-400 hover:underline"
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
          onClick={() => setShowRecruiterLogin(false)}
          className="absolute top-5 right-5 w-6 h-6 cursor-pointer invert"
        />
      </motion.form>
    </div>
  );
};

export default RecruiterLogin;

