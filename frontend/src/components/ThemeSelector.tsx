"use client";

import { useTheme, THEMES, ThemeId } from '@/context/ThemeContext';
import { useState, useRef, useEffect } from 'react';

export default function ThemeSelector() {
    const { theme, setTheme } = useTheme();
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    const currentTheme = THEMES.find(t => t.id === theme) || THEMES[0];


    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleThemeSelect = (themeId: ThemeId) => {
        setTheme(themeId);
        setIsOpen(false);
    };

    return (
        <div className="theme-selector" ref={dropdownRef}>
            <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className="theme-selector-btn"
                aria-expanded={isOpen}
                aria-haspopup="listbox"
            >
                <div className="theme-preview">
                    {currentTheme.colors.map((color, i) => (
                        <div
                            key={i}
                            className="theme-color-dot"
                            style={{ backgroundColor: color }}
                        />
                    ))}
                </div>
                <span className="theme-name">{currentTheme.name}</span>
                <svg
                    className={`dropdown-arrow ${isOpen ? 'open' : ''}`}
                    width="12"
                    height="12"
                    viewBox="0 0 12 12"
                    fill="none"
                >
                    <path
                        d="M2.5 4.5L6 8L9.5 4.5"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </svg>
            </button>

            {isOpen && (
                <div className="theme-dropdown" role="listbox">
                    {THEMES.map((t) => (
                        <button
                            key={t.id}
                            type="button"
                            role="option"
                            aria-selected={theme === t.id}
                            onClick={() => handleThemeSelect(t.id)}
                            className={`theme-option ${theme === t.id ? 'active' : ''}`}
                        >
                            <div className="theme-preview">
                                {t.colors.map((color, i) => (
                                    <div
                                        key={i}
                                        className="theme-color-dot"
                                        style={{ backgroundColor: color }}
                                    />
                                ))}
                            </div>
                            <span className="theme-option-name">{t.name}</span>
                            {theme === t.id && (
                                <svg
                                    className="check-icon"
                                    width="16"
                                    height="16"
                                    viewBox="0 0 16 16"
                                    fill="none"
                                >
                                    <path
                                        d="M3 8L6.5 11.5L13 5"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                </svg>
                            )}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}
