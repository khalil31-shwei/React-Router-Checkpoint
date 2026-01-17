import React from 'react';
import { Star } from 'lucide-react';
import { Link } from 'react-router-dom';

const MovieCard = ({ movie }) => {
    return (
        <Link to={`/movie/${movie.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
            <div className="movie-card">
                <img src={movie.posterURL} alt={movie.title} className="movie-poster" />
                <div className="movie-info">
                    <h3 className="movie-title">{movie.title}</h3>
                    <div className="movie-rating">
                        {[...Array(5)].map((_, i) => (
                            <Star
                                key={i}
                                size={16}
                                fill={i < movie.rating ? "#fbbf24" : "none"}
                                color={i < movie.rating ? "#fbbf24" : "#475569"}
                            />
                        ))}
                    </div>
                    <p className="movie-desc-short">{movie.description}</p>
                </div>
            </div>
        </Link>
    );
};

export default MovieCard;
