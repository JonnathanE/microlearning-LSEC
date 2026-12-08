// Adds jest-dom matchers such as toBeInTheDocument to Vitest's expect.
import '@testing-library/jest-dom/vitest';

// jsdom does not implement matchMedia, which sweetalert2 uses to draw its icons
Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: (query: string): MediaQueryList => ({
        matches: false,
        media: query,
        onchange: null,
        addListener: () => {},
        removeListener: () => {},
        addEventListener: () => {},
        removeEventListener: () => {},
        dispatchEvent: () => false,
    }),
});
