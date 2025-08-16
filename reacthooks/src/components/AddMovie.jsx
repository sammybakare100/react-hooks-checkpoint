import { useState } from "react";

function AddMovie({ handleAdd }) {
  const [newMovie, setNewMovie] = useState({
    title: "",
    description: "",
    posterURL: "",
    rating: 0,
  });

  const handleChange = (e) => {
    setNewMovie({ ...newMovie, [e.target.name]: e.target.value });
  };

  return (
    <div className="my-4">
      <input name="title" placeholder="Title" onChange={handleChange} className="border p-2 m-1" />
      <input name="description" placeholder="Description" onChange={handleChange} className="border p-2 m-1" />
      <input name="posterURL" placeholder="Poster URL" onChange={handleChange} className="border p-2 m-1" />
      <input name="rating" type="number" placeholder="Rating" onChange={handleChange} className="border p-2 m-1" />
      <button onClick={() => handleAdd(newMovie)} className="bg-blue-500 text-white px-4 py-2 ml-2 rounded">
        Add Movie
      </button>
    </div>
  );
}

export default AddMovie;
