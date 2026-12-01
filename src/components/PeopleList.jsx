import PersonRow from './PersonRow';

export default function PeopleList({ people, favoriteIds, onToggleFavorite }) {
    if (people.length === 0) {
        return <p className="empty">No people found.</p>;
    }

    return (
        <ul className="list">
            {people.map((person, index) => (
                <PersonRow
                    key={index}
                    person={person}
                    isFavorite={favoriteIds.includes(person.id)}
                    onToggleFavorite={onToggleFavorite}
                />
            ))}
        </ul>
    );
}
