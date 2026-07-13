// src/pages/JobDetails.jsx
import React, { useContext, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useClerk, useUser } from "@clerk/clerk-react";
import { AppContext } from "../context/AppContext";
import { assets } from "../assets/assets";

const JobDetails = () => {
  const { jobId } = useParams();
  const navigate = useNavigate();

  const { openSignIn } = useClerk();
  const { isSignedIn } = useUser();

  const {
    jobs,
    applyForJob,
    resumeUrl,
    uploadResume,
    hasUploadedResume,
    removeResume,
  } = useContext(AppContext);

  // Clear old resume whenever job details page opens (optional)
  useEffect(() => {
    removeResume();
  }, []);

  const job = jobs.find((j) => j._id.toString() === jobId.toString());

  if (!job) {
    return (
      <div className="p-4 text-center text-gray-600 text-lg">
        ❌ Job not found.
      </div>
    );
  }

  // ---------------- RESUME UPLOAD ----------------
  const handleResumeUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const toBase64 = (file) =>
      new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.readAsDataURL(file);
      });

    const base64File = await toBase64(file);
    uploadResume(base64File);
  };

  // ---------------- APPLY NOW ----------------
  const handleApplyNow = () => {
    if (!isSignedIn) {
      openSignIn({ afterSignInUrl: `/job/${jobId}` });
      return;
    }

    if (!hasUploadedResume) {
      alert("Please upload your resume first.");
      return;
    }

    const success = applyForJob(job);

    if (success) {
      alert("Applied Successfully!");
      navigate("/applications");
      window.scrollTo(0, 0);
    }
  };

  // ---------------- UPLOAD RESUME AUTH CHECK ----------------
  const handleUploadResumeClick = () => {
    if (!isSignedIn) {
      openSignIn({ afterSignInUrl: `/job/${jobId}` });
      return;
    }

    document.getElementById("resumeInput").click();
  };

  return (
    <div className="max-w-4xl mx-auto p-8 mt-10">
      <div className="bg-white/70 backdrop-blur-xl shadow-xl rounded-2xl border p-8">

        {/* HEADER */}
        <div className="flex items-center gap-6 border-b pb-6 mb-6">
          <img
            src={job.companyLogo || assets.company_icon}
            alt={job.companyName}
            className="w-20 h-20 object-cover rounded-xl border shadow-md"
          />

          <div>
            <h2 className="text-gray-700 text-lg font-semibold">
              {job.companyName}
            </h2>
            <h1 className="text-3xl font-bold text-gray-900 mt-1">
              {job.title}
            </h1>

            <div className="flex items-center gap-3 mt-2 text-gray-600">
              <span className="px-3 py-1 bg-gray-100 rounded-full">
                {job.category}
              </span>
              <span className="px-3 py-1 bg-gray-100 rounded-full">
                {job.level}
              </span>
              <span className="px-3 py-1 bg-gray-100 rounded-full">
                📍 {job.location}
              </span>
            </div>
          </div>
        </div>

        {/* META */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8 text-gray-700">
          <div className="p-4 bg-gray-50 rounded-xl text-center">
            <p className="text-sm text-gray-500">Salary</p>
            <p className="font-semibold text-lg">
              {job.salary ? `₹${job.salary}` : "Not specified"}
            </p>
          </div>

          <div className="p-4 bg-gray-50 rounded-xl text-center">
            <p className="text-sm text-gray-500">Posted On</p>
            <p className="font-semibold text-lg">
              {new Date(job.date).toLocaleDateString()}
            </p>
          </div>

          <div className="p-4 bg-gray-50 rounded-xl text-center">
            <p className="text-sm text-gray-500">Applicants</p>
            <p className="font-semibold text-lg">{job.applicants}</p>
          </div>
        </div>

        {/* DESCRIPTION */}
        <h2 className="text-xl font-semibold mb-3 text-gray-900">
          Job Description
        </h2>
        <div
          dangerouslySetInnerHTML={{ __html: job.description }}
          className="prose max-w-none text-gray-700"
        />

        {/* HIDDEN FILE INPUT */}
        <input
          type="file"
          id="resumeInput"
          className="hidden"
          accept=".pdf,.doc,.docx"
          onChange={handleResumeUpload}
        />

        {/* BUTTONS */}
        <div className="mt-10 flex gap-4 flex-wrap">

          {/* APPLY NOW */}
          <button
            onClick={handleApplyNow}
            className="px-8 py-3 rounded-xl bg-indigo-600 text-white"
          >
            Apply Now
          </button>

          {/* UPLOAD / VIEW RESUME */}
          <button
            onClick={() =>
              hasUploadedResume
                ? window.open(resumeUrl, "_blank")
                : handleUploadResumeClick()
            }
            className={`px-8 py-3 rounded-xl font-medium shadow flex-1 ${
              hasUploadedResume
                ? "bg-green-600 text-white"
                : "bg-gray-300 text-gray-700"
            }`}
          >
            {hasUploadedResume ? "View Resume" : "Upload Resume"}
          </button>

          {/* REMOVE RESUME */}
          {hasUploadedResume && (
            <button
              onClick={removeResume}
              className="px-8 py-3 rounded-xl bg-red-500 text-white"
            >
              Remove Resume
            </button>
          )}

          {/* BACK */}
          <button
            onClick={() => navigate(-1)}
            className="px-8 py-3 rounded-xl bg-orange-400 text-gray-700"
          >
            Back to Jobs
          </button>

        </div>
      </div>
    </div>
  );
};

export default JobDetails;
