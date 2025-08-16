function MovieCard({ movie }) {
  return (
    <div className="border p-4 rounded shadow">
      <img src={movie.posterURL} alt={movie.title} className="w-full h-64 object-cover" />
      <h2 className="font-bold mt-2">{movie.title}</h2>
      <p>{movie.description}</p>
      <p className="text-yellow-600">⭐ {movie.rating}</p>
    </div>
  );
}

export default MovieCard;
