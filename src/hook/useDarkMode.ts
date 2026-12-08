import { useEffect, useState } from 'react';

export type Theme = 'light' | 'dark';

/**
 * Applies the theme to <html> and remembers it. Returns the theme to switch to and the setter.
 */
export default function useDarkMode() {

    const [theme, setTheme] = useState<Theme>(localStorage.theme === 'dark' ? 'dark' : 'light');
    const colorTheme: Theme = theme === 'dark' ? 'light' : 'dark';

    useEffect(() => {
        const root = window.document.documentElement;
        root.classList.remove(colorTheme);
        root.classList.add(theme);
        localStorage.setItem('theme', theme);
    }, [theme, colorTheme]);

    return [colorTheme, setTheme] as const;
}
