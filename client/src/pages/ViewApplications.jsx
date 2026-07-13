import React, { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

const ViewApplications = () => {
  const { appliedJobs = [], setAppliedJobs } = useContext(AppContext);
  const [filter, setFilter] = useState("All");

  if (!Array.isArray(appliedJobs)) {
    return <div className="text-center py-10">Loading...</div>;
  }

  /* ---------------- FILTER RESULTS ---------------- */
  const filteredJobs =
    filter === "All"
      ? appliedJobs
      : appliedJobs.filter((job) => (job.status || "Pending") === filter);

  /* ---------------- STATUS HANDLERS ---------------- */
  const handleAccept = (jobId) => {
    updateStatus(jobId, "Accepted");
  };

  const handleReject = (jobId) => {
    updateStatus(jobId, "Rejected");
  };

  const handleUndo = (jobId) => {
    updateStatus(jobId, "Pending");
  };

  const updateStatus = (jobId, newStatus) => {
    const updated = appliedJobs.map((job) =>
      job.jobId === jobId ? { ...job, status: newStatus } : job
    );
    setAppliedJobs(updated);
    localStorage.setItem("appliedJobs", JSON.stringify(updated));
  };

  /* ---------------- PDF DOWNLOAD ---------------- */
  const downloadPDF = () => {
    const doc = new jsPDF();

    doc.setFontSize(20);
    doc.text("Applicant Submissions Report", 14, 15);

    const now = new Date();
    doc.setFontSize(10);
    doc.text(
      `Generated On: ${now.toLocaleDateString()} ${now.toLocaleTimeString()}`,
      14,
      22
    );

    doc.text(`Total Applications: ${appliedJobs.length}`, 14, 28);

    const tableColumn = ["#", "Job Title", "Location", "Status"];
    const tableRows = appliedJobs.map((job, index) => [
      index + 1,
      job.title,
      job.location,
      job.status || "Pending",
    ]);

    autoTable(doc, {
      startY: 35,
      head: [tableColumn],
      body: tableRows,
      theme: "striped",
      headStyles: {
        fillColor: [75, 0, 130],
        textColor: "white",
        halign: "center",
      },
    });

    doc.save("applicant_submissions.pdf");
  };

  return (
    <div className="min-h-screen px-6 py-12 relative">

      {/* BEAUTIFUL BACKGROUND */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-400 via-purple-400 to-pink-400 opacity-80 -z-10"></div>

      <div className="max-w-6xl mx-auto relative z-10">

        {/* HEADER */}
        <div className="flex justify-between items-center mb-10">
          <h1 className="text-4xl font-extrabold text-black  drop-shadow-lg">
            Applicant Submissions
          </h1>

          <button
            onClick={downloadPDF}
            className="px-5 py-2.5 bg-gradient-to-r from-red-500 to-pink-500 text-white font-semibold rounded-xl shadow-lg hover:scale-105 transition"
          >
            Download PDF
          </button>
        </div>

        {/* FILTER BUTTONS */}
        <div className="flex gap-4 mb-8">
          {["All", "Accepted", "Rejected", "Pending"].map((btn) => (
            <button
              key={btn}
              onClick={() => setFilter(btn)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition shadow-md ${
                filter === btn
                  ? "bg-white text-indigo-700 shadow-lg scale-105"
                  : "bg-white/50 text-gray-900 backdrop-blur-md hover:bg-white"
              }`}
            >
              {btn}
            </button>
          ))}
        </div>

        {/* TABLE WRAPPER */}
        <div className="overflow-x-auto rounded-3xl bg-white/30 backdrop-blur-xl shadow-2xl border border-white/40 p-6">

          <table className="w-full text-gray-900">
            <thead>
              <tr className="bg-gradient-to-r from-pink-600 to-red-400 text-white rounded-lg overflow-hidden">
                <th className="py-3 px-4 text-left rounded-l-xl">Sr.No</th>
                <th className="py-3 px-4 text-left">Job Title</th>
                <th className="py-3 px-4 text-left max-sm:hidden">Location</th>
                <th className="py-3 px-4 text-left">Resume</th>
                <th className="py-3 px-4 text-left rounded-r-xl">Actions / Status</th>
              </tr>
            </thead>

            <tbody>
              {filteredJobs.length === 0 ? (
                <tr>
                  <td colSpan="5" className="text-center py-8 text-gray-700 text-lg">
                    No applications match this filter
                  </td>
                </tr>
              ) : (
                filteredJobs.map((job, index) => (
                  <tr
                    key={job.jobId}
                    className="border-b border-white/40 hover:bg-white/50 transition"
                  >
                    <td className="py-4 px-4">{index + 1}</td>
                    <td className="py-4 px-4 font-semibold">{job.title}</td>

                    <td className="py-4 px-4 max-sm:hidden">{job.location}</td>

                    {/* RESUME BUTTON */}
                    <td className="py-4 px-4">
                      <button
                        onClick={() => window.open(job.resumeUrl, "_blank")}
                        className="px-4 py-1 bg-blue-600 text-white rounded-xl shadow hover:scale-105 transition"
                      >
                        View Resume
                      </button>
                    </td>

                    {/* ACTION BUTTONS + STATUS */}
                    <td className="py-4 px-4">
                      <div className="flex gap-3 mb-2">

                        {/* ACCEPT */}
                        <button
                          onClick={() => handleAccept(job.jobId)}
                          disabled={job.status === "Accepted"}
                          className={`px-4 py-1 rounded-xl text-white shadow transition ${
                            job.status === "Accepted"
                              ? "bg-green-300 cursor-not-allowed"
                              : "bg-green-600 hover:bg-green-500 hover:scale-105"
                          }`}
                        >
                          Accept
                        </button>

                        {/* REJECT */}
                        <button
                          onClick={() => handleReject(job.jobId)}
                          disabled={job.status === "Rejected"}
                          className={`px-4 py-1 rounded-xl text-white shadow transition ${
                            job.status === "Rejected"
                              ? "bg-red-300 cursor-not-allowed"
                              : "bg-red-600 hover:bg-red-500 hover:scale-105"
                          }`}
                        >
                          Reject
                        </button>

                        {/* UNDO */}
                        {job.status !== "Pending" && (
                          <button
                            onClick={() => handleUndo(job.jobId)}
                            className="px-4 py-1 bg-gray-700 text-white rounded-xl shadow hover:bg-gray-600 hover:scale-105 transition"
                          >
                            Undo
                          </button>
                        )}
                      </div>

                      {/* STATUS BADGE */}
                      <span
                        className={`px-4 py-1 rounded-full text-sm font-semibold ${
                          job.status === "Accepted"
                            ? "bg-green-100 text-green-800"
                            : job.status === "Rejected"
                            ? "bg-red-100 text-red-800"
                            : "bg-yellow-100 text-yellow-800"
                        }`}
                      >
                        {job.status || "Pending"}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>

          </table>
        </div>
      </div>
    </div>
  );
};

export default ViewApplications;
