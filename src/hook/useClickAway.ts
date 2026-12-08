import { useEffect, useRef } from 'react';

/**
 * Calls onClickAway when the user clicks outside the element that gets the returned ref
 */
const useClickAway = <T extends HTMLElement = HTMLDivElement>(onClickAway: (event: MouseEvent) => void) => {
    const ref = useRef<T>(null);
    const handler = useRef(onClickAway);
    handler.current = onClickAway;

    useEffect(() => {
        const listener = (event: MouseEvent) => {
            if (ref.current && !ref.current.contains(event.target as Node)) handler.current(event);
        };
        document.addEventListener('click', listener);
        return () => document.removeEventListener('click', listener);
    }, []);

    return ref;
};

export default useClickAway;
