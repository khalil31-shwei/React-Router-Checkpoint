import React, { useState } from 'react';
import MovieList from '../components/MovieList';
import Filter from '../components/Filter';
import AddMovie from '../components/AddMovie';

const Home = ({ movies, onAddMovie }) => {
    const [filterTitle, setFilterTitle] = useState('');
    const [filterRating, setFilterRating] = useState('');

    const filteredMovies = movies.filter((movie) => {
        return (
            movie.title.toLowerCase().includes(filterTitle.toLowerCase()) &&
            (filterRating === '' || movie.rating >= parseInt(filterRating))
        );
    });

    return (
        <div className="home-page">
            <header>
                <h1>CineSphere</h1>
                <p style={{ color: 'var(--text-secondary)' }}>Discover and manage your private cinema collection</p>
            </header>

            <Filter
                filterTitle={filterTitle}
                setFilterTitle={setFilterTitle}
                filterRating={filterRating}
                setFilterRating={setFilterRating}
            />

            <MovieList movies={filteredMovies} />

            <AddMovie onAdd={onAddMovie} />
        </div>
    );
};

export default Home;
