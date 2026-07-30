import React, { useEffect, useState } from "react";

const MovieCard = ({ movie }) => {
  const [details, setDetails] = useState(null);
  const [liked, setLiked] = useState(false);
  const [views, setViews] = useState(0);

  const { imdbID, Title, Year, Poster, Type } = movie;

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        const res = await fetch(`https://www.omdbapi.com?apikey=5fe8a023&i=${imdbID}`);
        const data = await res.json();
        setDetails(data);
        setViews(Math.floor(Math.random() * 10000) + 1000); // random views
      } catch (err) {
        console.error(err);
      }
    };
    fetchDetails();
  }, [imdbID]);

  const rating = details?.imdbRating ?? "N/A";
  const languages = details?.Language ?? "N/A";

  return (
    <div className="movie-card bg-black/40 backdrop-blur-md rounded-xl p-4 shadow-lg hover:scale-105 transition-transform duration-300 text-white relative">
      {/* Poster */}
      <img
        src={Poster !== "N/A" ? Poster : "/placeholder.png"}
        alt={Title}
        className="w-full h-[300px] object-cover rounded-lg"
      />

      {/* Heart Like Button */}
      <button
        onClick={() => setLiked(!liked)}
        className="absolute top-4 right-4 text-red-500"
      >
        {liked ? (
          <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7 fill-current" viewBox="0 0 24 24">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 
                     4.42 3 7.5 3c1.74 0 3.41 0.81 4.5 2.09C13.09 3.81 
                     14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 
                     6.86-8.55 11.54L12 21.35z" />
          </svg>
        ) : (
          <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7 stroke-current fill-none" viewBox="0 0 24 24">
            <path
              stroke="currentColor"
              strokeWidth="2"
              d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 
                 2 5.42 4.42 3 7.5 3c1.74 0 3.41 0.81 4.5 2.09 
                 C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 
                 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
            />
          </svg>
        )}
      </button>

      {/* Info */}
      <div className="info mt-3">
        <h3 className="text-lg font-semibold">{Title}</h3>
        <p className="text-sm text-gray-300">{Year} • {Type}</p>

        {/* Rating */}
        <p className="text-sm mt-1 flex items-center">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-yellow-400 mr-1" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.958a1 
                     1 0 00.95.69h4.162c.969 0 1.371 1.24.588 
                     1.81l-3.37 2.448a1 1 0 00-.364 1.118l1.286 
                     3.958c.3.921-.755 1.688-1.538 1.118l-3.37-2.448a1 
                     1 0 00-1.175 0l-3.37 2.448c-.783.57-1.838-.197-1.538-1.118l1.286-3.958a1 
                     1 0 00-.364-1.118L2.043 9.385c-.783-.57-.38-1.81.588-1.81h4.162a1 
                     1 0 00.95-.69l1.286-3.958z" />
          </svg>
          {rating}
        </p>

        {/* Languages */}
        <p className="text-sm text-gray-400 mt-1">Languages: {languages}</p>

        {/* Views */}
        <p className="text-sm text-gray-400 mt-1 flex items-center">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.477 0 8.268 2.943 9.542 7-1.274 4.057-5.065 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
          </svg>
          {views.toLocaleString()} views
        </p>
      </div>
    </div>
  );
};

export default MovieCard;