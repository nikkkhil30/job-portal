import React, { useContext, useState, useRef, useEffect } from "react";
import { AppContext } from "../context/AppContext";
import Quill from "quill";
import "quill/dist/quill.snow.css";
import { motion } from "framer-motion";
import { Trash2, Edit3, Save, XCircle } from "lucide-react";

const ManageJobs = () => {
  const { jobs, deleteJob, editJob } = useContext(AppContext);
  const [editingJobId, setEditingJobId] = useState(null);
  const [editedJob, setEditedJob] = useState({});
  const editorRef = useRef(null);
  const quillRef = useRef(null);

  // Initialize Quill when editing starts
  useEffect(() => {
    if (editingJobId && editorRef.current) {
      quillRef.current = new Quill(editorRef.current, {
        theme: "snow",
        modules: {
          toolbar: [
            [{ header: [1, 2, false] }],
            ["bold", "italic", "underline"],
            [{ list: "ordered" }, { list: "bullet" }],
            ["link"],
          ],
        },
      });

      quillRef.current.root.innerHTML = editedJob.description || "";
    }

    return () => {
      quillRef.current = null;
    };
  }, [editingJobId, editedJob.description]);

  if (!jobs || jobs.length === 0) {
    return (
      <div className="p-4 text-gray-500 text-center">No jobs available yet.</div>
    );
  }

  // Handle logo upload
  const handleLogoUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      setEditedJob({ ...editedJob, companyLogo: reader.result });
    };
    reader.readAsDataURL(file);
  };

  const handleEditSave = (id) => {
    const updatedJob = {
      ...editedJob,
      description: quillRef.current ? quillRef.current.root.innerHTML : "",
    };

    editJob(id, updatedJob);
    setEditingJobId(null);
    setEditedJob({});
  };

  const startEditing = (job) => {
    setEditingJobId(job._id);
    setEditedJob({ ...job });
  };

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h2 className="text-3xl font-bold text-gray-800 mb-6">
        Manage Jobs Here!!
      </h2>

      <div className="space-y-6">
        {jobs.map((job) => (
          <motion.div
            key={job._id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white/80 backdrop-blur-xl border border-gray-200 shadow-xl rounded-2xl p-6 transition hover:shadow-2xl"
          >
            <div className="flex justify-between items-start gap-6">
              
              {/* ---------- EDIT MODE ---------- */}
              {editingJobId === job._id ? (
                <div className="flex-1 space-y-3">
                  
                  {/* Company Name */}
                  <input
                    type="text"
                    value={editedJob.companyName || ""}
                    onChange={(e) =>
                      setEditedJob({
                        ...editedJob,
                        companyName: e.target.value,
                      })
                    }
                    placeholder="Company Name"
                    className="input-premium"
                  />

                  {/* Logo Upload */}
                  <div>
                    <p className="font-medium">Company Logo</p>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleLogoUpload}
                      className="input-premium"
                    />

                    {editedJob.companyLogo && (
                      <img
                        src={editedJob.companyLogo}
                        alt="Logo"
                        className="w-20 h-20 mt-2 rounded-lg border object-cover"
                      />
                    )}
                  </div>

                  {/* Title */}
                  <input
                    type="text"
                    value={editedJob.title || ""}
                    onChange={(e) =>
                      setEditedJob({ ...editedJob, title: e.target.value })
                    }
                    placeholder="Job Title"
                    className="input-premium"
                  />

                  {/* Small inputs */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      value={editedJob.location || ""}
                      onChange={(e) =>
                        setEditedJob({
                          ...editedJob,
                          location: e.target.value,
                        })
                      }
                      placeholder="Location"
                      className="input-premium"
                    />

                    <input
                      type="text"
                      value={editedJob.category || ""}
                      onChange={(e) =>
                        setEditedJob({
                          ...editedJob,
                          category: e.target.value,
                        })
                      }
                      placeholder="Category"
                      className="input-premium"
                    />

                    <input
                      type="text"
                      value={editedJob.level || ""}
                      onChange={(e) =>
                        setEditedJob({ ...editedJob, level: e.target.value })
                      }
                      placeholder="Level"
                      className="input-premium"
                    />

                    <input
                      type="number"
                      value={editedJob.salary || ""}
                      onChange={(e) =>
                        setEditedJob({ ...editedJob, salary: e.target.value })
                      }
                      placeholder="Salary (₹)"
                      className="input-premium"
                    />
                  </div>

                  <p className="font-medium mt-3">Description</p>

                  <div
                    ref={editorRef}
                    className="bg-white rounded-xl border border-gray-300 min-h-[120px]"
                  />
                </div>
              ) : (
                // ---------- VIEW MODE ----------
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    {job.companyLogo && (
                      <img
                        src={job.companyLogo}
                        alt="Logo"
                        className="w-14 h-14 rounded-lg object-cover border"
                      />
                    )}
                    <div>
                      <h3 className="text-xl font-semibold">{job.companyName}</h3>
                      <p className="text-gray-600 text-sm">{job.title}</p>
                    </div>
                  </div>

                  <p className="text-sm text-gray-500 mt-1">
                    📍 {job.location} • {job.category} • {job.level}
                  </p>

                  <p className="text-gray-700 mt-2 font-medium">
                    💰 Salary: {job.salary || "Not specified"}
                  </p>

                  <div
                    className="mt-4 text-gray-700 text-sm leading-relaxed"
                    dangerouslySetInnerHTML={{ __html: job.description }}
                  />
                </div>
              )}

              {/* RIGHT SIDE INFO */}
              <div className="text-right text-sm text-gray-500">
                <p>{new Date(job.date).toLocaleDateString()}</p>
                <p>{job.applicants} applicants</p>
              </div>
            </div>

            {/* BUTTONS */}
            <div className="flex gap-3 mt-5">
              {editingJobId === job._id ? (
                <>
                  <button
                    onClick={() => handleEditSave(job._id)}
                    className="btn-premium bg-green-600 hover:bg-green-700"
                  >
                    <Save size={18} /> Save
                  </button>

                  <button
                    onClick={() => {
                      setEditingJobId(null);
                      setEditedJob({});
                    }}
                    className="btn-premium bg-gray-500 hover:bg-gray-600"
                  >
                    <XCircle size={18} /> Cancel
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={() => startEditing(job)}
                    className="btn-premium bg-blue-600 hover:bg-blue-700"
                  >
                    <Edit3 size={18} /> Edit
                  </button>

                  <button
                    onClick={() => deleteJob(job._id)}
                    className="btn-premium bg-red-600 hover:bg-red-700"
                  >
                    <Trash2 size={18} /> Delete
                  </button>
                </>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default ManageJobs;
