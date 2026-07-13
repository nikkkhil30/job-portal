import React, { useContext, useRef, useEffect } from "react";
import { assets } from "../assets/assets";
import { AppContext } from "../context/AppContext";

const Hero = () => {
  const { setSearchFilter, setIsSearched } = useContext(AppContext);

  const titleRef = useRef(null);
  const locationRef = useRef(null);
  const paragraphRef = useRef(null);

  const onSearch = () => {
    setSearchFilter({
      title: titleRef.current.value,
      location: locationRef.current.value,
    });
    setIsSearched(true);
  };

  // Fade-in paragraph
  useEffect(() => {
    const p = paragraphRef.current;
    if (p) {
      setTimeout(() => {
        p.classList.remove("opacity-0");
        p.classList.add("opacity-100");
      }, 200);
    }
  }, []);

  return (
    <div className="container 2xl:px-20 mx-auto my-10">
      {/* HERO BANNER */}
      <div className="bg-gradient-to-r from-orange-400 to-orange-600 text-white py-16 text-center mx-2 rounded-xl shadow-lg relative overflow-hidden">

        {/* Soft background glow */}
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10 pointer-events-none"></div>

        <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold mb-4 drop-shadow-md">
          Over 10,000+ jobs to apply
        </h2>

        <p
          ref={paragraphRef}
          className="mb-6 max-w-xl mx-auto text-sm font-light px-5 opacity-0 transition-opacity duration-1000 ease-in-out"
        >
          Connecting talent with opportunity — bridging dreams and careers with smoother,
          smarter hiring.
        </p>

        {/* SEARCH BAR (Small, same as original size) */}
        <div className="flex items-center justify-between bg-white/90 backdrop-blur-md rounded-lg shadow-md max-w-xl mx-4 sm:mx-auto px-3">
          
          <div className="flex items-center">
            <img className="h-4 sm:h-5" src={assets.search_icon} alt="" />
            <input
              type="text"
              placeholder="Search for jobs"
              className="max-sm:text-xs p-2 rounded outline-none bg-transparent w-full"
              ref={titleRef}
            />
          </div>

          <div className="flex items-center border-l pl-3">
            <img className="h-4 sm:h-5" src={assets.location_icon} alt="" />
            <input
              type="text"
              placeholder="Location"
              className="max-sm:text-xs p-2 rounded outline-none bg-transparent w-full"
              ref={locationRef}
            />
          </div>

          <button
            onClick={onSearch}
            className="bg-indigo-500 hover:bg-indigo-600 px-5 py-2 rounded text-white text-sm m-1 transition"
          >
            Search
          </button>
        </div>
      </div>

      {/* TRUSTED BY */}
      <div className="border border-gray-200 shadow-md mx-2 mt-5 p-4 rounded-md flex">
        <div className="flex justify-center gap-6 lg:gap-12 flex-wrap">
          <p className="font-medium text-gray-700">Trusted by</p>

          {[ 
            assets.microsoft_logo,
            assets.samsung_logo,
            assets.google_logo,
            assets.amazon_logo,
            assets.walmart_logo,
            assets.adobe_logo,
            assets.accenture_logo,
            assets.netflix_logo
          ].map((logo, i) => (
            <img
              key={i}
              src={logo}
              alt=""
              className="h-5 opacity-70 hover:opacity-100 transition cursor-pointer"
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Hero;
  