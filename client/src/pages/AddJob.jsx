import React, { useEffect, useRef, useState, useContext } from "react";
import Quill from "quill";
import "quill/dist/quill.snow.css";
import { JobCategories, JobLocations } from "../assets/assets";
import { AppContext } from "../context/AppContext";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const AddJob = () => {
  const { addJob } = useContext(AppContext);
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [location, setLocation] = useState("Bangalore");
  const [category, setCategory] = useState("Programming");
  const [level, setLevel] = useState("Beginner level");
  const [salary, setSalary] = useState("");

  // NEW FIELDS
  const [companyName, setCompanyName] = useState("");
  const [companyLogo, setCompanyLogo] = useState("");

  const editorRef = useRef(null);
  const quillRef = useRef(null);

  // Convert company logo to Base64
  const handleLogoUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      setCompanyLogo(reader.result); // Base64
    };
    reader.readAsDataURL(file);
  };

  useEffect(() => {
    if (editorRef.current && !quillRef.current) {
      quillRef.current = new Quill(editorRef.current, {
        theme: "snow",
        placeholder: "Write job description here...",
        modules: {
          toolbar: [
            [{ header: [1, 2, false] }],
            ["bold", "italic", "underline"],
            [{ list: "ordered" }, { list: "bullet" }],
            ["link"],
          ],
        },
      });
    }
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim()) return alert("Please enter a job title");
    if (!companyName.trim()) return alert("Please enter company name");
    if (!companyLogo) return alert("Please upload a company logo");

    const rawDesc = quillRef.current.root.innerHTML || "";
    const description = rawDesc.trim() === "<p><br></p>" ? "" : rawDesc;
    if (!description) return alert("Please enter a job description");

    const newJob = {
      title,
      location,
      category,
      level,
      salary: Number(salary) || 0,
      description,

      // NEW FIELDS
      companyName,
      companyLogo,
    };

    try {
      addJob(newJob);

      // Reset form
      setTitle("");
      setLocation("Bangalore");
      setCategory("Programming");
      setLevel("Beginner level");
      setSalary("");
      setCompanyName("");
      setCompanyLogo("");
      quillRef.current.setContents([]);

      navigate("/dashboard/manage-jobs");
    } catch (error) {
      console.error("Error adding job:", error);
      alert("Something went wrong while adding the job!");
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      className="container mx-auto p-6 flex justify-center"
    >
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-3xl bg-white/70 backdrop-blur-xl border border-gray-200 shadow-xl rounded-2xl p-8 space-y-6"
      >
        <h2 className="text-3xl font-bold text-gray-800">📝 Add New Job</h2>

        {/* Company Name */}
        <div>
          <p className="mb-1 text-sm font-medium text-gray-700">Company Name</p>
          <input
            type="text"
            placeholder="Enter company name"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            className="premium-input"
          />
        </div>

        {/* Company Logo */}
        <div>
          <p className="mb-1 text-sm font-medium text-gray-700">Company Logo</p>
          <input
            type="file"
            accept="image/*"
            onChange={handleLogoUpload}
            className="premium-input"
          />

          {companyLogo && (
            <img
              src={companyLogo}
              alt="Logo Preview"
              className="w-24 h-24 mt-3 rounded-lg object-cover border"
            />
          )}
        </div>

        {/* Job Title */}
        <div>
          <p className="mb-1 text-sm font-medium text-gray-700">Job Title</p>
          <input
            type="text"
            placeholder="Enter job title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="premium-input"
          />
        </div>

        {/* Job Description */}
        <div>
          <p className="mb-1 text-sm font-medium text-gray-700">
            Job Description
          </p>
          <div
            ref={editorRef}
            className="premium-editor border border-gray-300 rounded-xl bg-white"
            style={{ minHeight: "160px" }}
          />
        </div>

        {/* Category - Location - Level */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <p className="mb-1 text-sm font-medium text-gray-700">
              Job Category
            </p>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="premium-input"
            >
              {JobCategories.map((c, index) => (
                <option key={index} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div>
            <p className="mb-1 text-sm font-medium text-gray-700">
              Job Location
            </p>
            <select
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="premium-input"
            >
              {JobLocations.map((loc, index) => (
                <option key={index} value={loc}>
                  {loc}
                </option>
              ))}
            </select>
          </div>

          <div>
            <p className="mb-1 text-sm font-medium text-gray-700">Job Level</p>
            <select
              value={level}
              onChange={(e) => setLevel(e.target.value)}
              className="premium-input"
            >
              <option value="Beginner level">Beginner Level</option>
              <option value="Intermediate level">Intermediate Level</option>
              <option value="Senior level">Senior Level</option>
            </select>
          </div>
        </div>

        {/* Salary */}
        <div>
          <p className="mb-1 text-sm font-medium text-gray-700">
            Job Salary (₹)
          </p>
          <input
            type="number"
            min="0"
            placeholder="25000"
            value={salary}
            onChange={(e) => setSalary(e.target.value)}
            className="premium-input w-[200px]"
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 shadow-lg transition"
        >
          Add Job
        </button>
      </form>
    </motion.div>
  );
};

export default AddJob;
