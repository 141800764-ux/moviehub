import React from "react";

const Search = ({ searchTerm, setSearchTerm }) => {
  return (
    <div className="relative w-full max-w-md mx-auto mt-6">
      
      <img
        src="/searchicon.svg"
        alt="search"
        className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5"
      />

      <input
        type="text"
        placeholder="Search for movies..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-700 
                   focus:outline-none focus:ring-2 focus:ring-purple-500
                   text-white placeholder-gray-400 bg-black/40 backdrop-blur-md"
      />

    </div>
  );
};

export default Search;