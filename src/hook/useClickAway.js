import { useEffect, useRef } from 'react';

/**
 * Calls onClickAway when the user clicks outside the element that gets the returned ref
 * @param {(event: MouseEvent) => void} onClickAway
 */
const useClickAway = (onClickAway) => {
    const ref = useRef(null);
    const handler = useRef(onClickAway);
    handler.current = onClickAway;

    useEffect(() => {
        const listener = event => {
            if (ref.current && !ref.current.contains(event.target)) handler.current(event);
        };
        document.addEventListener('click', listener);
        return () => document.removeEventListener('click', listener);
    }, []);

    return ref;
};

export default useClickAway;
