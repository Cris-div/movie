'use client'

import { useEffect, useState } from "react";
import axios from "axios";
import MovieModal from "./MovieModal";

export default function MovieSearch() {

  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState<any[]>([]);
  const [selectedMovie, setSelectedMovie] = useState<any>(null);

  const apiKey = process.env.NEXT_PUBLIC_OMDB_API_KEY;

  useEffect(() => {

    if (query.length < 3) {
      setMovies([]);
      return;
    }

    const fetchMovies = async () => {

      const response = await axios.get(
        `https://www.omdbapi.com/?apikey=${apiKey}&s=${query}`
      );

      setMovies(response.data.Search || []);
    };

    fetchMovies();

  }, [query]);

  return (
    <div>

      {/* Input de búsqueda */}
      <input
        type="text"
        placeholder="🔍 Buscar película o serie..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="
          w-full
          p-4
          rounded-2xl
          bg-white
          text-black
          placeholder-gray-500
          text-lg
          border-4
          border-red-500
          outline-none
          focus:border-yellow-400
          focus:ring-4
          focus:ring-red-400/40
          shadow-xl
          transition
        "
      />

      {/* Texto de búsqueda */}
      {query.length > 0 && (
        <p className="text-white mt-4 text-lg">
          🔎 Buscando: <strong>{query}</strong>
        </p>
      )}

      {/* Resultados */}
      <div className="grid md:grid-cols-4 gap-6 mt-8">

        {movies.map((movie) => (

          <div
            key={movie.imdbID}
            onClick={() => setSelectedMovie(movie.imdbID)}
            className="
              bg-white
              rounded-2xl
              overflow-hidden
              shadow-xl
              cursor-pointer
              hover:scale-105
              transition
            "
          >

            <img
              src={
                movie.Poster !== "N/A"
                  ? movie.Poster
                  : "https://via.placeholder.com/400x600?text=No+Image"
              }
              alt={movie.Title}
              className="w-full h-80 object-cover"
            />

            <div className="p-4">

              <h3 className="font-bold text-lg">
                {movie.Title}
              </h3>

              <p className="text-gray-600">
                {movie.Year}
              </p>

            </div>

          </div>
        ))}

      </div>

      {/* Modal */}
      {selectedMovie && (
        <MovieModal
          imdbID={selectedMovie}
          closeModal={() => setSelectedMovie(null)}
        />
      )}

    </div>
  );
}