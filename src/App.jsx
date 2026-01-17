import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import MovieDetails from './pages/MovieDetails';
import { moviesData } from './data/movies';
import './index.css';

function App() {
  const [movies, setMovies] = useState(moviesData);

  const handleAddMovie = (newMovie) => {
    setMovies([...movies, newMovie]);
  };

  return (
    <Router>
      <div className="container">
        <Routes>
          <Route
            path="/"
            element={<Home movies={movies} onAddMovie={handleAddMovie} />}
          />
          <Route
            path="/movie/:id"
            element={<MovieDetails movies={movies} />}
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
