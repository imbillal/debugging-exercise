import { useSyncExternalStore } from 'react';
import { requestLog } from '../api';

// Dev tool: shows every call to the mock API, newest first.
export default function RequestLog() {
    const requests = useSyncExternalStore(requestLog.subscribe, requestLog.getSnapshot);

    // Order in which responses came back (1 = first to finish).
    const finishOrder = new Map(
        requests
            .filter((r) => r.status === 'done')
            .sort((a, b) => a.finishedAt - b.finishedAt)
            .map((r, index) => [r.id, index + 1]),
    );

    return (
        <aside className="log">
            <div className="log-header">
                <h2>Mock API requests</h2>
                <button onClick={requestLog.clear}>Clear</button>
            </div>
            <p className="muted">
                {requests.length} total · {requests.filter((r) => r.status === 'pending').length} pending
            </p>
            {requests.length === 0 ? (
                <p className="muted">No requests yet.</p>
            ) : (
                <ol className="log-list">
                    {requests.map((r) => (
                        <li key={r.id} className={`log-item ${r.status}`}>
                            <div className="log-line">
                                <span className="log-id">#{r.id}</span>
                                <code>search("{r.query}")</code>
                            </div>
                            <div className="log-meta">
                                <span className={`badge ${r.status}`}>{r.status}</span>
                                <span>{r.delay}ms</span>
                                {r.status === 'done' && (
                                    <>
                                        <span>{r.results} results</span>
                                        <span>finished {ordinal(finishOrder.get(r.id))}</span>
                                    </>
                                )}
                            </div>
                        </li>
                    ))}
                </ol>
            )}
        </aside>
    );
}

function ordinal(n) {
    const suffix = ['th', 'st', 'nd', 'rd'][n % 100 > 10 && n % 100 < 14 ? 0 : n % 10] || 'th';
    return `${n}${suffix}`;
}
