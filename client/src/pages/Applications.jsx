import React, { useContext, useState } from "react";
import { motion } from "framer-motion";
import {
  MapPin,
  Briefcase,
  Calendar,
  IndianRupee,
  Trash2,
  Search,
} from "lucide-react";
import { Toaster } from "react-hot-toast";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { AppContext } from "../context/AppContext";

const Applications = () => {
  const { appliedJobs, withdrawApplication } = useContext(AppContext);
  const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState("all");

  // Filter logic
  const filteredJobs = appliedJobs.filter((job) => {
    const searchMatch =
      job.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.location?.toLowerCase().includes(searchTerm.toLowerCase());

    const filterMatch =
      filter === "all"
        ? true
        : job.category?.toLowerCase() === filter.toLowerCase();

    return searchMatch && filterMatch;
  });

  return (
    <>
      <Navbar />
      <Toaster position="top-right" />

      {/* Background */}
      <div className="relative min-h-[80vh] py-14 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-200 via-purple-200 to-pink-200 opacity-70 -z-20"></div>

        <div className="absolute w-80 h-80 bg-indigo-400 rounded-full blur-[140px] opacity-30 top-10 left-10 -z-10"></div>
        <div className="absolute w-96 h-96 bg-purple-500 rounded-full blur-[160px] opacity-30 bottom-20 right-20 -z-10"></div>
        <div className="absolute w-72 h-72 bg-pink-400 rounded-full blur-[150px] opacity-25 bottom-0 left-1/3 -z-10"></div>

        <div className="max-w-7xl mx-auto relative z-10">

          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-10">
            <h2 className="text-4xl font-extrabold text-gray-900 tracking-tight drop-shadow-md">
              🌟 Your Applied Jobs
            </h2>

            <div className="flex flex-col sm:flex-row gap-3 mt-6 sm:mt-0">
              <div className="relative">
                <Search
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />
                <input
                  type="text"
                  placeholder="Search jobs..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 rounded-xl border bg-white/60 backdrop-blur-xl focus:ring-2 focus:ring-indigo-500 shadow-sm transition"
                />
              </div>

              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="px-4 py-2 rounded-xl border bg-white/60 backdrop-blur-xl focus:ring-2 focus:ring-indigo-500 shadow-sm transition"
              >
                <option value="all">All Categories</option>
                <option value="software">Software</option>
                <option value="design">Design</option>
                <option value="marketing">Marketing</option>
                <option value="finance">Finance</option>
              </select>
            </div>
          </div>

          {/* Applied Jobs */}
          {filteredJobs.length === 0 ? (
            <div className="py-20 text-center text-gray-700 backdrop-blur-md">
              <p className="text-lg font-semibold">No applied jobs yet.</p>
            </div>
          ) : (
            <motion.div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
              initial="hidden"
              animate="visible"
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { staggerChildren: 0.1 },
                },
              }}
            >
              {filteredJobs.map((job) => (
                <motion.div
                  key={job.jobId}
                  variants={{
                    hidden: { opacity: 0, y: 30 },
                    visible: { opacity: 1, y: 0 },
                  }}
                  whileHover={{ scale: 1.05 }}
                  className="bg-white/70 backdrop-blur-2xl border rounded-3xl p-6 shadow-xl transition"
                >
                  {/* Company */}
                  <div className="flex items-center gap-4 mb-4">
                    <img
                      src={
                        job.companyLogo ||
                        "https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
                      }
                      className="w-12 h-12 rounded-xl border shadow"
                    />
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900">{job.title}</h3>
                      <p className="text-sm text-gray-600">{job.companyName}</p>
                    </div>
                  </div>

                  {/* Details */}
                  <div className="space-y-2 text-gray-700 mb-6">
                    <p className="flex items-center gap-2"><MapPin size={16} /> {job.location}</p>
                    <p className="flex items-center gap-2"><Briefcase size={16} /> {job.category}</p>
                    <p className="flex items-center gap-2"><IndianRupee size={16} /> {job.salary}</p>
                    <p className="flex items-center gap-2 text-gray-600">
                      <Calendar size={16} /> Applied: {new Date(job.applyDate).toLocaleDateString()}
                    </p>
                  </div>

                  {/* Withdraw */}
                  <button
                    onClick={() => withdrawApplication(job.jobId)}
                    className="w-full py-2 rounded-xl bg-gradient-to-r from-rose-500 to-red-500 text-white font-semibold"
                  >
                    <Trash2 size={16} className="inline-block mr-2" />
                    Withdraw Application
                  </button>
                </motion.div>
              ))}
            </motion.div>
          )}
        </div>
      </div>

      <Footer />
    </>
  );
};

export default Applications;
