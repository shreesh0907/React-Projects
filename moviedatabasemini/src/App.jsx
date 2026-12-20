import { useState } from "react";
import Header from "./components/Header";
import MovieList from "./components/MovieList";
import SearchBar from "./components/SearchBar";
import movies from "./data/movies";

function App() {
  const [search, setSearch] = useState("");
  const [favoriteMovies, setFavoriteMovies] = useState([]);

  const normalizedSearch = search.trim().toLowerCase();
  const filteredMovies = movies.filter((movie) =>
    movie.title.toLowerCase().includes(normalizedSearch)
  );

  function handleFavorite(movie) {
    setFavoriteMovies((currentFavorites) => {
      const alreadyFavorite = currentFavorites.some(
        (favorite) => favorite.id === movie.id
      );

      return alreadyFavorite
        ? currentFavorites.filter((favorite) => favorite.id !== movie.id)
        : [...currentFavorites, movie];
    });
  }

  return (
    <>
      <Header />
      <SearchBar search={search} setSearch={setSearch} />

      <h1 className="text-3xl text-center font-bold">All Movies</h1>
      <MovieList
        movies={filteredMovies}
        emptyMessage={
          normalizedSearch
            ? "No movies match your search."
            : "No movies are available yet."
        }
        handleFavorite={handleFavorite}
        favoriteMovies={favoriteMovies}
      />

      <h1 className="text-3xl text-center font-bold mt-10">
        Favourite Movies ❤️
      </h1>
      <MovieList
        movies={favoriteMovies}
        emptyMessage="You haven't added any favourites yet."
        handleFavorite={handleFavorite}
        favoriteMovies={favoriteMovies}
      />
    </>
  );
}

export default App;
