import axios from "axios";
import MovieSearch from "./components/MovieSearch";

async function getPopularMovies() {
  const apiKey = process.env.NEXT_PUBLIC_OMDB_API_KEY;

  const response = await axios.get(
    `https://www.omdbapi.com/?apikey=${apiKey}&s=marvel`
  );

  return response.data.Search || [];
}

export default async function Home() {
  const movies = await getPopularMovies();

  return (
    <main className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-red-900 p-8">
      <h1 className="text-5xl font-bold text-center text-white mb-10">
        🎬 Movie & Series Gallery
      </h1>

      <div className="mb-12">
        <MovieSearch />
      </div>

      <h2 className="text-3xl text-white font-bold mb-6">
        ⭐ Películas Populares (SSR)
      </h2>

      <div className="grid md:grid-cols-4 gap-6">
        {movies.map((movie: any) => (
          <div
            key={movie.imdbID}
            className="bg-white rounded-2xl overflow-hidden shadow-xl hover:scale-105 transition"
          >
            <img
              src={
                    movie.Poster !== "N/A"
                     ? movie.Poster
                    : "https://via.placeholder.com/400x600?text=No+Image"
                  }
              alt={movie.Title}
              className="w-full h-96 object-cover"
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

      <div className="mt-12 bg-white/10 p-6 rounded-2xl border border-white/20">
        <h3 className="text-2xl text-white font-bold mb-4">
          📊 Uso de SSR y CSR
        </h3>

        <ul className="text-white space-y-2">
          <li>✅ SSR: Lista inicial de películas populares.</li>
          <li>✅ CSR: Búsqueda dinámica en tiempo real.</li>
          <li>✅ Modal interactivo sin recargar.</li>
        </ul>
      </div>
    </main>
  );
}