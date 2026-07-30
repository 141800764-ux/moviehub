import React, { useEffect, useRef, useState } from "react";
import Search from "./components/Search";
import Spinner from "./components/Spinner";
import MovieCard from "./components/MovieCard";

const API_URL = "https://www.omdbapi.com?apikey=5fe8a023";

const randomSearches = [
  "action","comedy","adventure","love","war","sci-fi",
  "marvel","romance","animation","drama","horror","fantasy"
];

const App = () => {
  const [movies, setMovies] = useState([]);
  const [trending, setTrending] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(false);

  const scrollRef = useRef(null);

  // 🔥 TRENDING
  const fetchTrendingMovies = async () => {
    let allMovies = [];

    for (let term of randomSearches.slice(0, 5)) {
      try {
        const res = await fetch(`${API_URL}&s=${term}`);
        const data = await res.json();
        if (data.Response === "True") {
          allMovies = [...allMovies, ...data.Search];
        }
      } catch (err) {
        console.error(err);
      }
    }

    const unique = Array.from(
      new Map(allMovies.map((m) => [m.imdbID, m])).values()
    );

    setTrending(unique.slice(0, 10));
  };

  const fetchMovies = async (title) => {
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}&s=${title}`);
      const data = await response.json();
      setMovies(data.Response === "True" ? data.Search : []);
    } catch (error) {
      console.error(error);
      setMovies([]);
    }
    setLoading(false);
  };

  const fetchRandomMovies = async () => {
    setLoading(true);
    let allMovies = [];

    for (let term of randomSearches) {
      try {
        const res = await fetch(`${API_URL}&s=${term}`);
        const data = await res.json();
        if (data.Response === "True") {
          allMovies = [...allMovies, ...data.Search];
        }
      } catch (err) {
        console.error(err);
      }
    }

    const unique = Array.from(
      new Map(allMovies.map((m) => [m.imdbID, m])).values()
    );

    setMovies(unique);
    setLoading(false);
  };

  useEffect(() => {
    fetchTrendingMovies();
  }, []);

  useEffect(() => {
    if (searchTerm === "") {
      fetchRandomMovies();
    } else {
      fetchMovies(searchTerm);
    }
  }, [searchTerm]);

  // 🎯 SCROLL FUNCTIONS
  const scrollLeft = () => {
    scrollRef.current.scrollBy({ left: -400, behavior: "smooth" });
  };

  const scrollRight = () => {
    scrollRef.current.scrollBy({ left: 400, behavior: "smooth" });
  };

  return (
    <main
      className="min-h-screen text-white p-6"
      style={{
        background:
          "linear-gradient(to bottom, rgba(0,0,0,0.7), rgba(0,0,0,0.9)), url('/movie-studio-bg.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      <div className="max-w-6xl mx-auto">

        {/* HEADER */}
        <header className="text-center mb-10">
          <img
            src="/LogoMovie1.png"
            alt="Logo"
            className="mx-auto w-40 mb-4 rounded-full object-cover border-4 border-purple-500 shadow-lg hover:scale-105 transition duration-300"
          />
          <h1 className="text-4xl font-bold">
            Find <span className="text-purple-500">Movies</span> You Will Enjoy
          </h1>
        </header>

        {/* 🔥 TRENDING WITH ARROWS */}
        <section className="mb-8 relative">
          <h2 className="text-xl font-bold text-purple-400 mb-4">
            🔥 Trending
          </h2>

          {/* LEFT ARROW */}
          <button
            onClick={scrollLeft}
            className="absolute left-0 top-1/2 -translate-y-1/2 bg-black/60 hover:bg-black p-3 rounded-full z-10"
          >
            ◀
          </button>

          {/* RIGHT ARROW */}
          <button
            onClick={scrollRight}
            className="absolute right-0 top-1/2 -translate-y-1/2 bg-black/60 hover:bg-black p-3 rounded-full z-10"
          >
            ▶
          </button>

          {/* MOVIE ROW */}
          <div
            ref={scrollRef}
            className="flex gap-8 overflow-hidden px-10"
          >
            {trending.map((movie, index) => (
              <div
                key={movie.imdbID}
                onClick={() => setSearchTerm(movie.Title)}
                className="flex items-end cursor-pointer group flex-shrink-0"
              >
                {/* NUMBER */}
                <span className="text-[120px] font-extrabold text-white/10 mr-3 leading-none">
                  {index + 1}
                </span>

                {/* POSTER */}
                <img
                  src={movie.Poster !== "N/A" ? movie.Poster : "/placeholder.png"}
                  alt={movie.Title}
                  className="w-[150px] h-[220px] object-cover rounded-lg shadow-lg transform group-hover:scale-105 transition duration-300"
                />
              </div>
            ))}
          </div>
        </section>

        {/* SEARCH */}
        <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

        {/* MOVIES */}
        <section className="mt-10">
          {loading ? (
            <Spinner />
          ) : movies?.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
              {movies.map((movie) => (
                <MovieCard key={movie.imdbID} movie={movie} />
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-400 mt-10">
              No movies found
            </p>
          )}
        </section>

      </div>
    </main>
  );
};

export default App;