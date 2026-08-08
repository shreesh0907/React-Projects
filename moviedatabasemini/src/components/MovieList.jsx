import React from 'react'
import MovieCard from './MovieCard'

function MovieList({movies, search, handleFavorite, favoriteMovies}) {
     if(movies.length == 0) return <h2 className="text-2xl text-center m-5"> No such movie found </h2>
  return (
    <div className="grid grid-cols-4 justify-center gap-8 p-6">
        {
            movies.map((movie) => (
                <MovieCard
                    key={movie.id}
                    {...movie}
                    handleFavorite={handleFavorite}
                    favorite= {favoriteMovies.some((favMovie)=>favMovie.id === movie.id)}
                />
            ))
        }
    </div>
  )
}

export default MovieList