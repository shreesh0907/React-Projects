function MovieCard({
  title,
  year,
  genre,
  director,
  rating,
  image,
  handleFavorite,
  favorite,
  ...movie
}) {
  return (
    <article className="relative bg-slate-800 w-full max-w-72 p-4 rounded-lg shadow-lg border-4 border-black transition duration-300 hover:-translate-y-2 hover:scale-105">
      <img
        className="w-full rounded-md h-64 object-cover"
        src={image}
        alt={`${title} movie poster`}
        loading="lazy"
        decoding="async"
      />
      <h2 className="text-xl text-yellow-500 mt-3 font-bold text-center">
        {title}
      </h2>
      <p className="font-bold text-white mt-3 text-center">{year}</p>
      <p className="font-bold text-white text-center">{genre}</p>
      <p className="font-bold text-white text-center">{director}</p>
      <p className="text-xl text-white font-bold text-center">⭐ {rating}</p>

      <button
        type="button"
        onClick={() =>
          handleFavorite({
            title,
            year,
            genre,
            director,
            rating,
            image,
            ...movie,
          })
        }
        aria-pressed={favorite}
        className={`mt-4 w-full px-3 py-2 rounded-lg font-bold cursor-pointer transition ${
          favorite
            ? "bg-red-500 text-white hover:bg-red-600"
            : "bg-gray-300 text-black hover:bg-gray-400"
        }`}
      >
        {favorite ? "❤️ Remove Favourite" : "🤍 Add Favourite"}
      </button>
    </article>
  );
}

export default MovieCard;
