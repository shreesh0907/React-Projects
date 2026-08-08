import { useState } from "react"
import Header from "./components/Header"
import MovieCard from "./components/MovieCard"
import MovieList from "./components/MovieList"
import SearchBar from "./components/SearchBar";
import movies from "./data/movies";

function App() {
  const [search, setSearch] = useState("");
  const [favoriteMovies, setFavoriteMovies] = useState([]);
  const filteredMovies = movies.filter((movie) => movie.title.toLowerCase().includes(search.toLowerCase()));

  function handleFavorite(movie){
    const alreadyFavorite = favoriteMovies.some((favMovie) => favMovie.id === movie.id);
    if(alreadyFavorite) setFavoriteMovies(favoriteMovies.filter((favMovie) => favMovie.id !== movie.id));
    else setFavoriteMovies([...favoriteMovies, movie]);
  }

return (
  <>
  <Header />
  <SearchBar 
  search={search}
  setSearch={setSearch}
  />

  <h1 className="text-3xl text-center font-bold"> All Movies </h1>
  <MovieList 
  movies={filteredMovies} 
  search = {search}
  handleFavorite={handleFavorite}
  favoriteMovies={favoriteMovies}
  />


  <h1 className="text-3xl text-center font-bold mt-10"> Favourite Movies ❤️ </h1>

  <MovieList 
  movies={favoriteMovies}
  handleFavorite={handleFavorite}
  favoriteMovies={favoriteMovies}
  />
  </>
)
}


export default App