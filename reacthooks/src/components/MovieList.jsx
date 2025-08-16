import MovieCard from "./MovieCard";

function MovieList({ movies }) {
  return (
    <div className="grid md:grid-cols-3 gap-4 mt-4">
      {movies.map((movie, i) => (
        <MovieCard key={i} movie={movie} />
      ))}
    </div>
  );
}

export default MovieList;
