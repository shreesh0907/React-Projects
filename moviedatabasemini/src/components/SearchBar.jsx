function SearchBar({ search, setSearch }) {
  return (
    <div className="flex justify-center gap-3 m-5">
      <input
        className="border-2 border-black px-2 py-2 rounded-lg"
        type="search"
        aria-label="Search movies by title"
        placeholder="🔍 Search for a Movie"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
      />
      <button
        type="button"
        onClick={() => setSearch("")}
        className="bg-red-500 text-white px-4 py-2 rounded-lg"
      >
        Reset
      </button>
    </div>
  );
}

export default SearchBar;
