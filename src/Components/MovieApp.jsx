import React, { useEffect, useState } from 'react'
import './MovieApp.css'
import { AiOutlineSearch } from "react-icons/ai";
import axios from 'axios';


const MovieApp = () => {
const [search, setSearch] = useState('');
const [movies, setMovies] = useState([]);
const [genres, setGenres] = useState([]);
const [filterby, setFilterby] = useState('popularity.desc');
const [selectedGenre, setSelectedGenre] = useState('');
const [expendedMovieId, setExpendedMovieId] = useState(null);

useEffect(() => {
    const fetchGenres = async () => {
      const response = await axios.get(
        `https://api.themoviedb.org/3/genre/movie/list`,
        {
          params: {
            api_key: '01bbb23b30bc4e495d2c2c5981ac5c3a',
          },
        }
      );
        setGenres(response.data.genres);
        // console.log(response.data.genres);

    };
    fetchGenres();
},[]);

 useEffect(() => {
   const fetchMovies = async () => {
      const response = await axios.get(
          `https://api.themoviedb.org/3/discover/movie`,
          {
               params: {
                   api_key: '01bbb23b30bc4e495d2c2c5981ac5c3a',
                  sort_by: filterby,
                   page:1,
                    with_genres: selectedGenre,
                    query: search,
               },
          }
      );
       setMovies(response.data.results);
   };
    fetchMovies();
 },[search, filterby, selectedGenre]);


const handlesearchChange = (event) => {
    setSearch(event.target.value);
}

const handlesearchsubmit = async () => {
   const response = await axios.get(
      `https://api.themoviedb.org/3/search/movie`,
      {
        params: { 
           
          api_key: '01bbb23b30bc4e495d2c2c5981ac5c3a',
          query: search,
            
        },
      }
   );

   setMovies(response.data.results);
  //  console.log(response.data.results);
     
}

 const handlefilterChange = (event) => {
    setFilterby(event.target.value);
  }

  const handleGenreChange = (event) => { 
    setSelectedGenre(event.target.value);
  }


  const toggleDescription = (movieId) => {
    setExpendedMovieId(expendedMovieId === movieId ? null : movieId);
  }

  return (
    <div className="movie-container">
      <h1 className="movie-heading">Movie House</h1>
      <div className="search-bar">
         <input type="text" placeholder="Search Movies..." className="search-input" value={search} onChange={handlesearchChange} />
         <button onClick={handlesearchsubmit} className="search-button"> <AiOutlineSearch /> </button>
        </div>
        <div className="filter">
          <label htmlFor="filter">Filter by:</label>
          <select id="filter" value={filterby} onChange={handlefilterChange}>
            <option value="popularity.desc">Popularity Ascending</option>
            <option value="popularity.asc">Popularity Descending</option>
            <option value="release_date.desc">Release Date Descending</option>
            <option value="release_date.asc">Release Date Ascending</option>
            <option value="vote_average.desc">Vote Average Descending</option>
            <option value="vote_average.asc">Vote Average Ascending</option>
          </select>
          <label htmlFor="genre">Genre</label>
            <select id="genre" value={selectedGenre} onChange={handleGenreChange}>
             <option value="">All</option>
             {genres.map((genre) => (
               <option key={genre.id} value={genre.id}>
                 {genre.name}
               </option>
             ))}
          </select>
        </div>
      <div className="movie-list">
        {movies.map((movie) => (
          <div className="movie-card" key={movie.id}>
            <img
              src={
                movie.poster_path
                  ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                  : "https://via.placeholder.com/500x750?text=No+Image"
              }
              alt={movie.title}
            />

            <h3>{movie.title}</h3>

            <p>⭐ {movie.vote_average}</p>

            {expendedMovieId === movie.id ? (
              <p>{movie.overview}</p>
            ): 
             (
              <p>{movie.overview.substring(0,150)}...</p>
             )}
            <p>{movie.release_date}</p>
             <button onClick={() => 
             toggleDescription(movie.id)}
             className = 'read-more'>{expendedMovieId === movie.id ? 'Read Less' : 'Read More'}</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MovieApp
