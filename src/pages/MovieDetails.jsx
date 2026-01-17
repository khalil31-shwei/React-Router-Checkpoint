import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Star } from 'lucide-react';

const MovieDetails = ({ movies }) => {
    const { id } = useParams();
    const navigate = useNavigate();
    const movie = movies.find((m) => m.id === id);

    if (!movie) {
        return (
            <div className="container" style={{ textAlign: 'center', marginTop: '5rem' }}>
                <h2>Movie not found</h2>
                <Link to="/" className="btn" style={{ marginTop: '2rem', display: 'inline-flex' }}>
                    Back to Home
                </Link>
            </div>
        );
    }

    return (
        <div className="details-page">
            <Link to="/" className="back-btn">
                <ArrowLeft size={20} /> Back to Library
            </Link>

            <div className="details-content">
                <div className="poster-section">
                    <img
                        src={movie.posterURL}
                        alt={movie.title}
                        style={{ width: '100%', borderRadius: '1rem', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.5)' }}
                    />
                </div>

                <div className="details-info">
                    <h2>{movie.title}</h2>
                    <div className="rating">
                        {[...Array(5)].map((_, i) => (
                            <Star
                                key={i}
                                size={24}
                                fill={i < movie.rating ? "#fbbf24" : "none"}
                                color={i < movie.rating ? "#fbbf24" : "#475569"}
                            />
                        ))}
                    </div>

                    <div style={{ marginBottom: '2rem' }}>
                        <h3 style={{ color: 'var(--text-primary)', marginBottom: '0.5rem' }}>Overview</h3>
                        <p>{movie.description}</p>
                    </div>

                    {movie.trailerLink && (
                        <div>
                            <h3 style={{ color: 'var(--text-primary)', marginBottom: '1rem' }}>Trailer</h3>
                            <div className="trailer-container">
                                <iframe
                                    src={movie.trailerLink}
                                    title={`${movie.title} trailer`}
                                    frameBorder="0"
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                    allowFullScreen
                                ></iframe>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default MovieDetails;
