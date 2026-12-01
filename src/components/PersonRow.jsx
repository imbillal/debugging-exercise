import { useState } from 'react';

export default function PersonRow({ person, isFavorite, onToggleFavorite }) {
    const [note, setNote] = useState('');

    return (
        <li className="row">
            <button
                className={isFavorite ? 'star active' : 'star'}
                onClick={() => onToggleFavorite(person.id)}
                aria-label="Toggle favorite"
            >
                {isFavorite ? '★' : '☆'}
            </button>
            <div className="info">
                <strong>{person.name}</strong>
                <span>{person.role}</span>
            </div>
            <input
                className="note"
                placeholder="Add a note..."
                value={note}
                onChange={(e) => setNote(e.target.value)}
            />
        </li>
    );
}
