'use client'

import { useEffect, useState } from "react";
import axios from "axios";

export default function MovieModal({
  imdbID,
  closeModal,
}: any) {

  const [movie, setMovie] = useState<any>(null);

  const apiKey = process.env.NEXT_PUBLIC_OMDB_API_KEY;

  useEffect(() => {

    const fetchMovie = async () => {

      const response = await axios.get(
        `https://www.omdbapi.com/?apikey=${apiKey}&i=${imdbID}`
      );

      setMovie(response.data);
    };

    fetchMovie();

  }, [imdbID]);

  if(!movie) return null;

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">

      <div className="bg-white rounded-2xl max-w-4xl w-full overflow-auto max-h-[90vh]">

        <img
          src={
                movie.Poster !== "N/A"
                    ? movie.Poster
                    : "https://via.placeholder.com/400x600?text=No+Image"
              }
          alt={movie.Title}
          className="w-full h-[500px] object-cover"
        />

        <div className="p-6">

          <div className="flex justify-between items-center">
            <h2 className="text-4xl font-bold">
              {movie.Title}
            </h2>

            <button
              onClick={closeModal}
              className="bg-red-600 text-white px-4 py-2 rounded-lg"
            >
              X
            </button>
          </div>

          <p className="mt-4 text-gray-700">
            {movie.Plot}
          </p>

          <div className="grid md:grid-cols-2 gap-4 mt-6">

            <div>
              <strong>Año:</strong> {movie.Year}
            </div>

            <div>
              <strong>Género:</strong> {movie.Genre}
            </div>

            <div>
              <strong>Director:</strong> {movie.Director}
            </div>

            <div>
              <strong>IMDb:</strong> ⭐ {movie.imdbRating}
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}