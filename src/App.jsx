import { useEffect, useState } from 'react';
import { searchPeople } from './api';
import SearchBar from './components/SearchBar';
import PeopleList from './components/PeopleList';
import LastUpdated from './components/LastUpdated';
import RequestLog from './components/RequestLog';

export default function App() {
    const [query, setQuery] = useState('');
    const [people, setPeople] = useState([]);
    const [loading, setLoading] = useState(false);
    const [sortAsc, setSortAsc] = useState(true);
    const [favoriteIds, setFavoriteIds] = useState([]);

    useEffect(() => {
        setLoading(true);
        searchPeople(query).then((results) => {
            setPeople(results);
            setLoading(false);
        });
    }, [query]);

    const toggleFavorite = (id) => {
        if (favoriteIds.includes(id)) {
            favoriteIds.splice(favoriteIds.indexOf(id), 1);
        } else {
            favoriteIds.push(id);
        }
        setFavoriteIds(favoriteIds);
    };

    const favoriteAllVisible = () => {
        setFavoriteIds((prev) => [...new Set([...prev, ...people.map((person) => person.id)])]);
    };

    const sortedPeople = [...people].sort((a, b) =>
        sortAsc ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name),
    );

    const favoriteCount = favoriteIds.length;

    return (
        <div className="layout">
            <main className="app">
                <header>
                    <h1>Team Directory</h1>
                    <LastUpdated />
                </header>

                <SearchBar value={query} onSearch={setQuery} />

                <div className="toolbar">
                    <span>
                        {loading ? 'Loading...' : `${people.length} people`} · ★ {favoriteCount} favorites
                    </span>
                    <div className="actions">
                        <button onClick={() => setSortAsc(!sortAsc)}>Sort {sortAsc ? 'Z → A' : 'A → Z'}</button>
                        <button onClick={favoriteAllVisible}>Favorite all visible</button>
                    </div>
                </div>

                <PeopleList people={sortedPeople} favoriteIds={favoriteIds} onToggleFavorite={toggleFavorite} />
            </main>
            <RequestLog />
        </div>
    );
}
