import React, { useState } from "react";
import MovieList from "./components/MovieList";
import Filter from "./components/Filter";
import AddMovie from "./components/AddMovie";
import { moviesData } from "./data";

function App() {
  const [movies, setMovies] = useState(moviesData);
  const [filter, setFilter] = useState({ title: "", rating: 0 });

  const handleAdd = (newMovie) => setMovies([...movies, newMovie]);

  const filteredMovies = movies.filter(
    (movie) =>
      movie.title.toLowerCase().includes(filter.title.toLowerCase()) &&
      movie.rating >= filter.rating
  );

  return (
  <div className="p-5 min-h-screen ">
    <h1 className="text-2xl font-bold">Movie App</h1>
    <Filter setFilter={setFilter} />
    <AddMovie handleAdd={handleAdd} />
    <MovieList movies={filteredMovies} />
  </div>
);

}

export default App;
