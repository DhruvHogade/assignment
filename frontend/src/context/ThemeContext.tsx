"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';


export const THEMES = [
    { id: 'dark', name: 'Dark', colors: ['#1a1a2e', '#16213e', '#0f3460', '#e94560'] },
    { id: 'light', name: 'Light', colors: ['#ffffff', '#f0f0f0', '#3d52a0', '#7091e6'] },
    { id: 'cupcake', name: 'Cupcake', colors: ['#faf7f5', '#efeae6', '#65c3c8', '#ef9fbc'] },
    { id: 'cyberpunk', name: 'Cyberpunk', colors: ['#ffee00', '#ff00ff', '#00ffff', '#191a1f'] },
    { id: 'synthwave', name: 'Synthwave', colors: ['#1a103c', '#2d1b69', '#e779c1', '#58c7f3'] },
    { id: 'forest', name: 'Forest', colors: ['#171212', '#1a2e05', '#2e5a1c', '#4ade80'] },
    { id: 'aqua', name: 'Aqua', colors: ['#345da7', '#6fb1fc', '#34bfff', '#ffffff'] },
    { id: 'dracula', name: 'Dracula', colors: ['#282a36', '#44475a', '#bd93f9', '#ff79c6'] },
    { id: 'night', name: 'Night', colors: ['#0f172a', '#1e293b', '#38bdf8', '#818cf8'] },
    { id: 'luxury', name: 'Luxury', colors: ['#09090b', '#171618', '#dca54c', '#ffffff'] },
] as const;

export type ThemeId = typeof THEMES[number]['id'];

interface ThemeContextType {
    theme: ThemeId;
    setTheme: (theme: ThemeId) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const THEME_STORAGE_KEY = 'taskflow-theme';

export function ThemeProvider({ children }: { children: ReactNode }) {
    const [theme, setThemeState] = useState<ThemeId>('dark');
    const [mounted, setMounted] = useState(false);


    useEffect(() => {
        const savedTheme = localStorage.getItem(THEME_STORAGE_KEY) as ThemeId | null;
        if (savedTheme && THEMES.some(t => t.id === savedTheme)) {
            setThemeState(savedTheme);
        }
        setMounted(true);
    }, []);


    useEffect(() => {
        if (mounted) {
            document.documentElement.setAttribute('data-theme', theme);
            localStorage.setItem(THEME_STORAGE_KEY, theme);
        }
    }, [theme, mounted]);

    const setTheme = (newTheme: ThemeId) => {
        setThemeState(newTheme);
    };


    if (!mounted) {
        return (
            <ThemeContext.Provider value={{ theme: 'dark', setTheme }}>
                {children}
            </ThemeContext.Provider>
        );
    }

    return (
        <ThemeContext.Provider value={{ theme, setTheme }}>
            {children}
        </ThemeContext.Provider>
    );
}

export function useTheme() {
    const context = useContext(ThemeContext);
    if (context === undefined) {
        throw new Error('useTheme must be used within a ThemeProvider');
    }
    return context;
}
