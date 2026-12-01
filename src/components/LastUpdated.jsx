import { useEffect, useState } from 'react';

export default function LastUpdated() {
    const [seconds, setSeconds] = useState(0);

    useEffect(() => {
        const id = setInterval(() => {
            setSeconds((s) => s + 1);
        }, 1000);
        return () => clearInterval(id);
    }, []);

    return <span className="muted">Page open for {seconds}s</span>;
}
