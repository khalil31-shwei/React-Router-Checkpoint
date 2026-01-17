import React from 'react';
import MovieCard from './MovieCard';

const MovieList = ({ movies }) => {
    return (
        <div className="movie-grid">
            {movies.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
            ))}
            {movies.length === 0 && (
                <div style={{ textAlign: 'center', gridColumn: '1/-1', padding: '3rem', color: 'var(--text-secondary)' }}>
                    No movies found matching your criteria.
                </div>
            )}
        </div>
    );
};

export default MovieList;
