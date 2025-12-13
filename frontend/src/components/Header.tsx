"use client";

import LanguageSelector from './LanguageSelector';

interface HeaderProps {
    onMenuClick: () => void;
    title: string;
}

export default function Header({ onMenuClick, title }: HeaderProps) {
    return (
        <header className="glass sticky top-0 z-30 px-4 lg:px-6 py-4 flex items-center justify-between border-b border-base-content/5">
            <div className="flex items-center gap-4">
                <button
                    onClick={onMenuClick}
                    className="lg:hidden p-2 rounded-lg hover:bg-base-200 text-base-content/70 transition-colors"
                >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                </button>
                <h1 className="text-xl lg:text-2xl font-bold text-base-content">{title}</h1>
            </div>

            <div className="flex items-center gap-4">
                <LanguageSelector />
                <div className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-full bg-base-200/50 border border-base-content/10">
                    <svg className="w-4 h-4 text-base-content/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <span className="text-sm text-base-content/70">
                        {new Date().toLocaleDateString('en-US', {
                            weekday: 'short',
                            month: 'short',
                            day: 'numeric'
                        })}
                    </span>
                </div>
            </div>
        </header>
    );
}

