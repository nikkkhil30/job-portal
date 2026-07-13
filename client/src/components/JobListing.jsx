import React, { useEffect, useState, useContext } from "react";
import { AppContext } from "../context/AppContext";
import { assets, JobCategories, JobLocations } from "../assets/assets";
import JobCard from "./JobCard";

const JobListing = () => {
  const { isSearched, searchFilter, setSearchFilter, jobs } = useContext(AppContext);

  const [showFilter, setShowFilter] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedLocations, setSelectedLocations] = useState([]);
  const [filteredJobs, setFilteredJobs] = useState([]);

  const jobsPerPage = 6;

  const handleCategoryChange = (category) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
  };

  const handleLocationChange = (location) => {
    setSelectedLocations((prev) =>
      prev.includes(location)
        ? prev.filter((c) => c !== location)
        : [...prev, location]
    );
  };

  useEffect(() => {
    if (!Array.isArray(jobs)) {
      setFilteredJobs([]);
      return;
    }

    const validJobs = jobs.filter((job) => job && typeof job === "object");

    const matchesCategory = (job) =>
      selectedCategories.length === 0 || selectedCategories.includes(job.category);

    const matchesLocation = (job) =>
      selectedLocations.length === 0 || selectedLocations.includes(job.location);

    const matchesTitle = (job) =>
      !searchFilter?.title ||
      job.title?.toLowerCase().includes(searchFilter.title.toLowerCase());

    const matchesSearchLocation = (job) =>
      !searchFilter?.location ||
      job.location?.toLowerCase().includes(searchFilter.location.toLowerCase());

    const newFilteredJobs = validJobs
      .slice()
      .reverse()
      .filter(
        (job) =>
          matchesCategory(job) &&
          matchesLocation(job) &&
          matchesTitle(job) &&
          matchesSearchLocation(job)
      );

    setFilteredJobs(newFilteredJobs);
    setCurrentPage(1);
  }, [jobs, selectedCategories, selectedLocations, searchFilter]);

  const totalPages = Math.ceil(filteredJobs.length / jobsPerPage) || 1;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 py-10 px-4 lg:px-12 2xl:px-20">
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar */}
        <aside className="w-full lg:w-1/4 bg-white/80 backdrop-blur-md border border-gray-200 rounded-2xl p-6 shadow-sm">
          {isSearched && (searchFilter?.title || searchFilter?.location) && (
            <>
              <h3 className="font-semibold text-lg mb-4 text-gray-700">Current Search</h3>
              <div className="mb-6 text-gray-500 flex flex-wrap gap-2">
                {searchFilter?.title && (
                  <span className="inline-flex items-center gap-2 bg-blue-50 text-blue-600 border border-blue-200 px-3 py-1 rounded-full">
                    {searchFilter.title}
                    <img
                      onClick={() =>
                        setSearchFilter((prev) => ({ ...prev, title: "" }))
                      }
                      className="cursor-pointer w-3"
                      src={assets.cross_icon}
                      alt="clear"
                    />
                  </span>
                )}
                {searchFilter?.location && (
                  <span className="inline-flex items-center gap-2 bg-red-50 text-red-600 border border-red-200 px-3 py-1 rounded-full">
                    {searchFilter.location}
                    <img
                      onClick={() =>
                        setSearchFilter((prev) => ({ ...prev, location: "" }))
                      }
                      className="cursor-pointer w-3"
                      src={assets.cross_icon}
                      alt="clear"
                    />
                  </span>
                )}
              </div>
            </>
          )}

          <button
            onClick={() => setShowFilter((prev) => !prev)}
            className="lg:hidden w-full mb-4 py-2 border rounded-lg text-gray-700 hover:bg-gray-100 transition"
          >
            {showFilter ? "Close Filters" : "Show Filters"}
          </button>

          <div className={showFilter ? "block" : "max-lg:hidden"}>
            {/* Category Filter */}
            <h4 className="font-semibold text-lg text-gray-800 mb-4">Search by Categories</h4>
            <ul className="space-y-3 text-gray-700">
              {JobCategories.map((category, index) => (
                <li key={index} className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    className="w-4 h-4 accent-blue-600"
                    onChange={() => handleCategoryChange(category)}
                    checked={selectedCategories.includes(category)}
                  />
                  <span className="hover:text-blue-600 cursor-pointer">
                    {category}
                  </span>
                </li>
              ))}
            </ul>

            <hr className="my-6 border-gray-300" />

            {/* Location Filter */}
            <h4 className="font-semibold text-lg text-gray-800 mb-4">Search by Location</h4>
            <ul className="space-y-3 text-gray-700">
              {JobLocations.map((location, index) => (
                <li key={index} className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    className="w-4 h-4 accent-blue-600"
                    onChange={() => handleLocationChange(location)}
                    checked={selectedLocations.includes(location)}
                  />
                  <span className="hover:text-blue-600 cursor-pointer">
                    {location}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        {/* Job Listing Section */}
        <section className="w-full lg:w-3/4">
          <h3 className="font-bold text-3xl text-gray-800 mb-2">
            Latest Jobs Here!
          </h3>
          <p className="text-gray-500 mb-8">
            Get your desired job from top companies
          </p>

          {/* Jobs Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredJobs
              .slice((currentPage - 1) * jobsPerPage, currentPage * jobsPerPage)
              .map((job, index) =>
                job ? <JobCard key={job._id || index} job={job} /> : null
              )}
          </div>

          {/* Pagination */}
          {filteredJobs.length > 0 && (
            <div className="flex items-center justify-center gap-2 mt-10">
              <button
                onClick={() => setCurrentPage(Math.max(currentPage - 1, 1))}
                className="p-2 rounded hover:bg-gray-200 transition"
              >
                <img src={assets.left_arrow_icon} alt="Previous" />
              </button>

              {Array.from({ length: totalPages }).map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentPage(index + 1)}
                  className={`w-10 h-10 flex items-center justify-center rounded-lg border transition-all duration-200 ${
                    currentPage === index + 1
                      ? "bg-blue-500 text-white border-blue-500"
                      : "border-gray-300 text-gray-600 hover:bg-gray-100"
                  }`}
                >
                  {index + 1}
                </button>
              ))}

              <button
                onClick={() => setCurrentPage(Math.min(currentPage + 1, totalPages))}
                className="p-2 rounded hover:bg-gray-200 transition"
              >
                <img src={assets.right_arrow_icon} alt="Next" />
              </button>
            </div>
          )}
        </section>
      </div>
    </div>
  );    
};

export default JobListing;
