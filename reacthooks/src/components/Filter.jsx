function Filter({ setFilter }) {
  return (
    <div className="flex gap-4 my-4">
      <input
        placeholder="Search title..."
        className="border p-2 rounded"
        onChange={(e) => setFilter((prev) => ({ ...prev, title: e.target.value }))}
      />
      <input
        type="number"
        min="0"
        max="5"
        placeholder="Min rating"
        className="border p-2 rounded"
        onChange={(e) => setFilter((prev) => ({ ...prev, rating: Number(e.target.value) }))}
      />
    </div>
  );
}

export default Filter;
