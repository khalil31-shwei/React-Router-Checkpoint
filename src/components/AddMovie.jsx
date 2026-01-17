import React, { useState } from 'react';
import { PlusCircle } from 'lucide-react';

const AddMovie = ({ onAdd }) => {
    const [newMovie, setNewMovie] = useState({
        title: '',
        description: '',
        posterURL: '',
        rating: 1,
        trailerLink: ''
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        if (newMovie.title && newMovie.posterURL) {
            onAdd({ ...newMovie, id: Date.now().toString() });
            setNewMovie({ title: '', description: '', posterURL: '', rating: 1, trailerLink: '' });
        }
    };

    return (
        <div className="add-movie-form">
            <h2 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <PlusCircle /> Add New Movie
            </h2>
            <form onSubmit={handleSubmit} className="form-grid">
                <input
                    type="text"
                    placeholder="Movie Title"
                    value={newMovie.title}
                    onChange={(e) => setNewMovie({ ...newMovie, title: e.target.value })}
                    required
                />
                <input
                    type="number"
                    min="1"
                    max="5"
                    placeholder="Rating (1-5)"
                    value={newMovie.rating}
                    onChange={(e) => setNewMovie({ ...newMovie, rating: parseInt(e.target.value) })}
                    required
                />
                <input
                    type="text"
                    placeholder="Poster URL"
                    value={newMovie.posterURL}
                    onChange={(e) => setNewMovie({ ...newMovie, posterURL: e.target.value })}
                    required
                />
                <input
                    type="text"
                    placeholder="Trailer Embed URL (YouTube)"
                    value={newMovie.trailerLink}
                    onChange={(e) => setNewMovie({ ...newMovie, trailerLink: e.target.value })}
                />
                <textarea
                    placeholder="Description"
                    value={newMovie.description}
                    onChange={(e) => setNewMovie({ ...newMovie, description: e.target.value })}
                    style={{ gridColumn: '1 / -1', padding: '1rem', borderRadius: '0.5rem', background: 'var(--bg-primary)', color: 'white', border: '1px solid var(--glass-border)', outline: 'none', minHeight: '100px' }}
                    required
                />
                <button type="submit" className="btn" style={{ gridColumn: '1 / -1' }}>
                    Add Movie
                </button>
            </form>
        </div>
    );
};

export default AddMovie;
