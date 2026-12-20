import MovieCard from "./MovieCard";

function MovieList({
  movies,
  emptyMessage = "No movies found.",
  handleFavorite,
  favoriteMovies,
}) {
  if (movies.length === 0) {
    return (
      <p className="text-2xl text-center m-5" role="status">
        {emptyMessage}
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 justify-items-center gap-8 p-6">
      {movies.map((movie) => (
        <MovieCard
          key={movie.id}
          {...movie}
          handleFavorite={handleFavorite}
          favorite={favoriteMovies.some(
            (favorite) => favorite.id === movie.id
          )}
        />
      ))}
    </div>
  );
}

export default MovieList;
