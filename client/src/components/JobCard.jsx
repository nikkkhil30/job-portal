// src/components/JobCard.jsx
import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { useClerk, useUser } from "@clerk/clerk-react";
import { assets } from "../assets/assets";

const JobCard = ({ job }) => {
  const navigate = useNavigate();

  const companyLogo = job.companyLogo || assets.company_icon;

  return (
    <div
      className="group relative bg-white/80 backdrop-blur-xl border border-gray-200 rounded-2xl p-6 
      shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 overflow-hidden"
    >
      {/* Background hover glow */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 
        transition duration-300 pointer-events-none bg-gradient-to-br 
        from-indigo-100/50 to-pink-100/40"
      />

      {/* Company Section */}
      <div className="flex items-center gap-4 mt-3">
        <img
          src={companyLogo}
          alt={job.companyName}
          className="w-12 h-12 object-cover rounded-lg shadow-sm border"
        />

        <div>
          <h3 className="text-md font-semibold text-gray-800 group-hover:text-indigo-600 transition">
            {job.companyName || "Unknown Company"}
          </h3>
          <p className="text-gray-500 text-sm">{job.location}</p>
        </div>
      </div>

      {/* Job Title */}
      <h4 className="font-semibold text-xl text-gray-900 mt-4 group-hover:text-indigo-600 transition">
        {job.title}
      </h4>

      {/* Tags */}
      <div className="flex flex-wrap items-center gap-3 mt-3 text-xs font-medium">
        <span className="bg-indigo-50 text-indigo-700 border border-indigo-200 px-4 py-1.5 rounded-full shadow-sm">
          🎯 {job.level}
        </span>

        <span className="bg-green-50 text-green-700 border border-green-200 px-4 py-1.5 rounded-full shadow-sm">
          💰 {job.salary ? `₹${job.salary}` : "Not specified"}
        </span>
      </div>

      {/* Description Preview */}
      {job.description && (
        <p
          className="text-gray-600 text-sm mt-4 leading-relaxed"
          dangerouslySetInnerHTML={{
            __html:
              job.description.length > 130
                ? job.description.slice(0, 130) + "..."
                : job.description,
          }}
        />
      )}

      {/* Single Button */}
      <div className="mt-6">
        <button
          onClick={() => {
            navigate(`/job/${job._id.toString()}`);
            scrollTo(0, 0);
          }}
          className="w-full px-5 py-2 text-white text-sm rounded-lg 
          bg-gradient-to-r from-purple-500 to-pink-500 
          shadow-lg hover:shadow-xl hover:scale-105 transition-all"
        >
          Learn More →
        </button>
      </div>
    </div>
  );
};

export default JobCard;
