import { PEOPLE } from './data';

// ---------------------------------------------------------------------------
// Mock API log (dev tool). Records every call so the "Mock API requests"
// panel can show it. You don't need to change this part.
// ---------------------------------------------------------------------------
let requests = [];
const listeners = new Set();

const emit = () => listeners.forEach((listener) => listener());

const updateRequest = (id, patch) => {
    requests = requests.map((r) => (r.id === id ? { ...r, ...patch } : r));
    emit();
};

export const requestLog = {
    subscribe(listener) {
        listeners.add(listener);
        return () => listeners.delete(listener);
    },
    getSnapshot: () => requests,
    clear() {
        requests = [];
        emit();
    },
};

// ---------------------------------------------------------------------------
// Fake API: answers after a random delay (150ms - 1200ms), like a real network.
// ---------------------------------------------------------------------------
export function searchPeople(query) {
    const id = requests.length ? requests[0].id + 1 : 1;
    const delay = Math.round(150 + Math.random() * 1050);
    const startedAt = performance.now();
    const q = query.trim().toLowerCase();

    requests = [{ id, query, delay, status: 'pending', startedAt, results: null }, ...requests];
    emit();

    return new Promise((resolve) => {
        setTimeout(() => {
            const results = PEOPLE.filter(
                (p) => p.name.toLowerCase().includes(q) || p.role.toLowerCase().includes(q),
            ).map((p) => ({ ...p }));
            updateRequest(id, { status: 'done', results: results.length, finishedAt: performance.now() });
            resolve(results);
        }, delay);
    });
}
