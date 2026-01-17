import React from 'react';
import { Search, Star } from 'lucide-react';

const Filter = ({ filterTitle, setFilterTitle, filterRating, setFilterRating }) => {
    return (
        <div className="filters">
            <div className="filter-group">
                <label>Search by Title</label>
                <div style={{ position: 'relative' }}>
                    <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
                    <input
                        type="text"
                        placeholder="Search..."
                        value={filterTitle}
                        onChange={(e) => setFilterTitle(e.target.value)}
                        style={{ paddingLeft: '2.5rem' }}
                    />
                </div>
            </div>
            <div className="filter-group">
                <label>Minimum Rating</label>
                <div style={{ position: 'relative' }}>
                    <Star size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
                    <input
                        type="number"
                        min="0"
                        max="5"
                        placeholder="1-5"
                        value={filterRating}
                        onChange={(e) => setFilterRating(e.target.value)}
                        style={{ paddingLeft: '2.5rem', width: '100px' }}
                    />
                </div>
            </div>
        </div>
    );
};

export default Filter;
