// Adds jest-dom matchers such as toBeInTheDocument to Vitest's expect.
import '@testing-library/jest-dom/vitest';
import Swal from 'sweetalert2';
import { afterAll, vi } from 'vitest';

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

// lottie-web draws on a canvas, which jsdom does not implement
vi.mock('lottie-react', () => ({ Lottie: () => null }));

// sweetalert2 finishes opening and closing its alerts in timers (10 and 100 ms). Close the open one and
// let those timers run before Vitest tears jsdom down; otherwise they fail with "window is not defined".
afterAll(async () => {
    Swal.close();
    await new Promise((resolve) => setTimeout(resolve, 150));
});
