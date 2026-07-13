import React, { createContext, useState, useEffect } from "react";
import { manageJobsData } from "../assets/assets";
import { toast } from "react-hot-toast";

export const AppContext = createContext();

export const AppContextProvider = ({ children }) => {
  // ---------------- RECRUITER LOGIN POPUP ----------------
  const [showRecruiterLogin, setShowRecruiterLogin] = useState(false);

  // ---------------- SUPER ADMIN AUTH ----------------
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);

  // ---------------- JOB MIGRATION ----------------
  const migrateJobs = (jobsArray) =>
    jobsArray.map((job) => ({
      _id: job._id ? job._id.toString() : Date.now().toString(),
      ...job,
      companyName: job.companyName || "Unknown Company",
      companyLogo: job.companyLogo || "",
      applicants: job.applicants ?? 0,
      date: job.date || Date.now(),
    }));

  // ---------------- JOBS ----------------
  const [jobs, setJobs] = useState(() => {
    const stored = localStorage.getItem("jobs");
    const parsed = stored ? JSON.parse(stored) : manageJobsData;
    return migrateJobs(parsed);
  });

  // ---------------- RESUME SYSTEM ----------------
  const [resumeUrl, setResumeUrl] = useState(() => localStorage.getItem("resumeUrl") || "");

  const [hasUploadedResume, setHasUploadedResume] = useState(
    () => !!localStorage.getItem("resumeUrl")
  );

  const uploadResume = (url) => {
    setResumeUrl(url);
    setHasUploadedResume(true);
    localStorage.setItem("resumeUrl", url);
    toast.success("Resume uploaded successfully!");
  };

  const removeResume = () => {
    setResumeUrl("");
    setHasUploadedResume(false);
    localStorage.removeItem("resumeUrl");
  };

  // ---------------- APPLIED JOBS ----------------
  const [appliedJobs, setAppliedJobs] = useState(() => {
    const stored = localStorage.getItem("appliedJobs");
    return stored ? JSON.parse(stored) : [];
  });

  const applyForJob = (job) => {
    const already = appliedJobs.some((j) => j.jobId === job._id.toString());

    if (already) {
      toast.error("You already applied for this job!");
      return false;
    }

    const jobApp = {
      ...job,
      jobId: job._id.toString(),
      applyDate: Date.now(),
      resumeUrl,
      status: "Pending", // default status
    };

    setAppliedJobs((prev) => [...prev, jobApp]);

    setJobs((prev) =>
      prev.map((j) =>
        j._id.toString() === job._id.toString()
          ? { ...j, applicants: j.applicants + 1 }
          : j
      )
    );

    toast.success("Applied successfully!");
    return true;
  };

  const withdrawApplication = (jobId) => {
    setAppliedJobs((prev) => prev.filter((a) => a.jobId !== jobId));

    setJobs((prev) =>
      prev.map((j) =>
        j._id.toString() === jobId
          ? { ...j, applicants: Math.max(0, j.applicants - 1) }
          : j
      )
    );

    toast.success("Application withdrawn.");
  };

  // ---------------- JOB MANAGEMENT ----------------
  const addJob = (jobData) => {
    const newJob = {
      ...jobData,
      _id: Date.now().toString(),
      applicants: 0,
      date: Date.now(),
    };

    setJobs((prev) => [...prev, newJob]);
    toast.success("Job added!");
  };

  const editJob = (jobId, updatedData) => {
    setJobs((prevJobs) =>
      prevJobs.map((job) =>
        job._id === jobId ? { ...job, ...updatedData } : job
      )
    );
    toast.success("Job updated!");
  };

  const deleteJob = (jobId) => {
    setJobs((prev) => prev.filter((job) => job._id !== jobId));
    toast.success("Job deleted.");
  };

  // ---------------- SYNC LOCAL STORAGE ----------------
  useEffect(() => {
    localStorage.setItem("jobs", JSON.stringify(jobs));
  }, [jobs]);

  useEffect(() => {
    localStorage.setItem("appliedJobs", JSON.stringify(appliedJobs));
  }, [appliedJobs]);

  useEffect(() => {
    localStorage.setItem("resumeUrl", resumeUrl);
  }, [resumeUrl]);

  return (
    <AppContext.Provider
      value={{
        // JOB SYSTEM
        jobs,
        addJob,
        editJob,
        deleteJob,

        // APPLICATION SYSTEM
        appliedJobs,
        setAppliedJobs,  // ✅ REQUIRED FOR ACCEPT/REJECT TO WORK
        applyForJob,
        withdrawApplication,

        // RESUME SYSTEM
        resumeUrl,
        uploadResume,
        removeResume,
        hasUploadedResume,

        // RECRUITER LOGIN POPUP
        showRecruiterLogin,
        setShowRecruiterLogin,

        // SUPER ADMIN AUTH ✔
        isAdminAuthenticated,
        setIsAdminAuthenticated,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
