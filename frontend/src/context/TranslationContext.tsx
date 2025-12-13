"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode, useCallback, useRef } from 'react';


export const SUPPORTED_LANGUAGES = [
    { code: 'en', name: 'English', nativeName: 'English' },
    { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी' },
    { code: 'ta', name: 'Tamil', nativeName: 'தமிழ்' },
    { code: 'te', name: 'Telugu', nativeName: 'తెలుగు' },
    { code: 'kn', name: 'Kannada', nativeName: 'ಕನ್ನಡ' },
    { code: 'ml', name: 'Malayalam', nativeName: 'മലയാളം' },
    { code: 'bn', name: 'Bengali', nativeName: 'বাংলা' },
    { code: 'gu', name: 'Gujarati', nativeName: 'ગુજરાતી' },
    { code: 'mr', name: 'Marathi', nativeName: 'मराठी' },
    { code: 'pa', name: 'Punjabi', nativeName: 'ਪੰਜਾਬੀ' },
    { code: 'or', name: 'Odia', nativeName: 'ଓଡ଼ିଆ' },
    { code: 'as', name: 'Assamese', nativeName: 'অসমীয়া' },
    { code: 'ur', name: 'Urdu', nativeName: 'اردو' },
];


const MAX_CHUNK_SIZE = 400;

interface TranslationContextType {
    currentLanguage: string;
    setLanguage: (code: string) => void;
    translate: (text: string) => Promise<string>;
    isTranslating: boolean;
    getCurrentLanguageName: () => string;
    isInitialized: boolean;
}

const TranslationContext = createContext<TranslationContextType | undefined>(undefined);


const translationCache: Map<string, Map<string, string>> = new Map();


interface QueueItem {
    text: string;
    langCode: string;
    resolve: (value: string) => void;
    reject: (error: Error) => void;
}

const translationQueue: QueueItem[] = [];
let isProcessingQueue = false;


function splitIntoChunks(text: string): string[] {
    if (text.length <= MAX_CHUNK_SIZE) {
        return [text];
    }

    const chunks: string[] = [];
    const sentences = text.split(/(?<=[.!?।])\s+/);
    let currentChunk = '';

    for (const sentence of sentences) {
        if (sentence.length > MAX_CHUNK_SIZE) {
            if (currentChunk) {
                chunks.push(currentChunk.trim());
                currentChunk = '';
            }
            const words = sentence.split(' ');
            let wordChunk = '';
            for (const word of words) {
                if ((wordChunk + ' ' + word).length > MAX_CHUNK_SIZE) {
                    if (wordChunk) chunks.push(wordChunk.trim());
                    wordChunk = word;
                } else {
                    wordChunk = wordChunk ? wordChunk + ' ' + word : word;
                }
            }
            if (wordChunk) currentChunk = wordChunk;
        } else if ((currentChunk + ' ' + sentence).length > MAX_CHUNK_SIZE) {
            chunks.push(currentChunk.trim());
            currentChunk = sentence;
        } else {
            currentChunk = currentChunk ? currentChunk + ' ' + sentence : sentence;
        }
    }

    if (currentChunk.trim()) {
        chunks.push(currentChunk.trim());
    }

    return chunks;
}


async function processQueue() {
    if (isProcessingQueue || translationQueue.length === 0) return;

    isProcessingQueue = true;

    while (translationQueue.length > 0) {
        const item = translationQueue.shift()!;

        try {
            // Check cache first
            const langCache = translationCache.get(item.langCode);
            if (langCache?.has(item.text)) {
                item.resolve(langCache.get(item.text)!);
                continue;
            }

            const response = await fetch(
                `https://api.mymemory.translated.net/get?q=${encodeURIComponent(item.text)}&langpair=en|${item.langCode}`
            );
            const data = await response.json();

            if (data.responseStatus === 200 && data.responseData?.translatedText) {
                const translatedText = data.responseData.translatedText;

                // Store in cache
                if (!translationCache.has(item.langCode)) {
                    translationCache.set(item.langCode, new Map());
                }
                translationCache.get(item.langCode)!.set(item.text, translatedText);

                item.resolve(translatedText);
            } else {
                console.warn('Translation API returned:', data);
                item.resolve(item.text);
            }
        } catch (error) {
            console.error('Translation error:', error);
            item.resolve(item.text);
        }

        // Rate limiting: 100ms delay between API calls
        await new Promise(resolve => setTimeout(resolve, 100));
    }

    isProcessingQueue = false;
}


function getStoredLanguage(): string {
    if (typeof window !== 'undefined') {
        const saved = localStorage.getItem('preferredLanguage');
        if (saved && SUPPORTED_LANGUAGES.find(l => l.code === saved)) {
            return saved;
        }
    }
    return 'en';
}

export function TranslationProvider({ children }: { children: ReactNode }) {

    const [currentLanguage, setCurrentLanguageState] = useState<string>(() => getStoredLanguage());
    const [isTranslating, setIsTranslating] = useState(false);
    const [isInitialized, setIsInitialized] = useState(false);
    const activeTranslations = useRef(0);

    // Re-check localStorage on mount to ensure we have the latest value
    useEffect(() => {
        const savedLanguage = getStoredLanguage();
        if (savedLanguage !== currentLanguage) {
            setCurrentLanguageState(savedLanguage);
        }
        setIsInitialized(true);
    }, []);

    const setLanguage = useCallback((code: string) => {
        setCurrentLanguageState(code);
        if (typeof window !== 'undefined') {
            localStorage.setItem('preferredLanguage', code);
        }
        // Dispatch custom event for cross-component communication
        if (typeof window !== 'undefined') {
            window.dispatchEvent(new CustomEvent('languageChange', { detail: code }));
        }
    }, []);

    const translate = useCallback(async (text: string): Promise<string> => {
        // If English is selected or text is empty, return original
        if (currentLanguage === 'en' || !text.trim()) {
            return text;
        }

        // Check cache first for the full text
        const langCache = translationCache.get(currentLanguage);
        if (langCache?.has(text)) {
            return langCache.get(text)!;
        }

        activeTranslations.current++;
        setIsTranslating(true);

        try {
            // Split text into manageable chunks
            const chunks = splitIntoChunks(text);
            const translatedChunks: string[] = [];

            for (const chunk of chunks) {
                // Check cache for each chunk
                if (langCache?.has(chunk)) {
                    translatedChunks.push(langCache.get(chunk)!);
                    continue;
                }

                // Queue the translation
                const translatedChunk = await new Promise<string>((resolve, reject) => {
                    translationQueue.push({
                        text: chunk,
                        langCode: currentLanguage,
                        resolve,
                        reject
                    });
                    processQueue();
                });

                translatedChunks.push(translatedChunk);
            }

            const fullTranslation = translatedChunks.join(' ');

            // Cache the full translation
            if (!translationCache.has(currentLanguage)) {
                translationCache.set(currentLanguage, new Map());
            }
            translationCache.get(currentLanguage)!.set(text, fullTranslation);

            return fullTranslation;
        } catch (error) {
            console.error('Translation error:', error);
            return text;
        } finally {
            activeTranslations.current--;
            if (activeTranslations.current === 0) {
                setIsTranslating(false);
            }
        }
    }, [currentLanguage]);

    const getCurrentLanguageName = useCallback(() => {
        const lang = SUPPORTED_LANGUAGES.find(l => l.code === currentLanguage);
        return lang ? lang.nativeName : 'English';
    }, [currentLanguage]);

    return (
        <TranslationContext.Provider value={{
            currentLanguage,
            setLanguage,
            translate,
            isTranslating,
            getCurrentLanguageName,
            isInitialized
        }}>
            {children}
        </TranslationContext.Provider>
    );
}

export function useTranslation() {
    const context = useContext(TranslationContext);
    if (context === undefined) {
        throw new Error('useTranslation must be used within a TranslationProvider');
    }
    return context;
}
