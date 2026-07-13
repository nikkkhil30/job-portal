import React, { useContext } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";

// Public pages
import Home from "../pages/Home";
import ApplyJob from "../pages/ApplyJob";
import Applications from "../pages/Applications";
import ReportsPage from "../pages/ReportsPage";
import JobDetails from "../pages/JobDetails";

// Recruiter Dashboard
import Dashboard from "../pages/Dashboard";
import AddJob from "../pages/AddJob";
import ManageJobs from "../pages/ManageJobs";
import ViewApplications from "../pages/ViewApplications";

// Super Admin
import SuperAdmin from "../pages/SuperAdmin";
import SuperDashboard from "../pages/SuperDashboard";  // ← FIXED

const AppRoutes = () => {
  const { isAdminAuthenticated } = useContext(AppContext);

  return (
    <Routes>

      {/* Public Routes */}
      <Route path="/" element={<Home />} />
      <Route path="/apply-job/:id" element={<ApplyJob />} />
      <Route path="/applications" element={<Applications />} />
      <Route path="/reports" element={<ReportsPage />} />
      <Route path="/job/:jobId" element={<JobDetails />} />

      {/* Recruiter Dashboard */}
      <Route path="/dashboard" element={<Dashboard />}>
        <Route index element={<Navigate to="add-job" />} />
        <Route path="add-job" element={<AddJob />} />
        <Route path="manage-jobs" element={<ManageJobs />} />
        <Route path="view-applications" element={<ViewApplications />} />
      </Route>

      {/* Super Admin Login */}
      <Route path="/super-admin" element={<SuperAdmin />} />

      {/* Super Admin Protected Dashboard */}
      <Route
        path="/admin-dashboard"
        element={
          isAdminAuthenticated ? (
            <SuperDashboard />
          ) : (
            <Navigate to="/super-admin" />
          )
        }
      />

      {/* Catch-all */}
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
};

export default AppRoutes;
