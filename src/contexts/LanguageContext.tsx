"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type Language = 'tr' | 'en' | 'ru' | 'de' | 'ar';

interface LanguageContextType {
    language: Language;
    setLanguage: (lang: Language) => void;
    t: (key: string) => string;
    translations: Record<string, any>;
    updateTranslations: (key: string, value: string) => void;
    saveAllTranslations: (newTranslations: Record<string, any>) => Promise<void>;
    locales: Language[];
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({
    children,
    initialLang,
    dictionary
}: {
    children: ReactNode,
    initialLang: Language,
    dictionary: Record<string, any>
}) {
    const [language, setLanguageState] = useState<Language>(initialLang);
    const [translations, setTranslations] = useState<Record<string, any>>(dictionary);

    const locales: Language[] = ['tr', 'en', 'ru', 'de', 'ar'];

    // Load from localStorage on mount and merge with initial dictionary
    useEffect(() => {
        const saved = localStorage.getItem('translations_v2');
        if (saved) {
            try {
                const parsed = JSON.parse(saved);

                // Validate structure to prevent mismatches between Admin (nested) and Public (flat) pages
                const isExpectedNested = !!(dictionary.tr && typeof dictionary.tr === 'object');
                const isParsedNested = !!(parsed.tr && typeof parsed.tr === 'object');

                if (isExpectedNested === isParsedNested) {
                    // Start with dictionary (server content) and merge parsed (local edits) on top
                    // This ensures new keys from server appear, and local edits are preserved
                    let merged = { ...dictionary };

                    if (isExpectedNested) {
                        // Deep merge for nested structure
                        Object.keys(parsed).forEach(lang => {
                            if (merged[lang]) {
                                merged[lang] = { ...merged[lang], ...parsed[lang] };
                            } else {
                                merged[lang] = parsed[lang];
                            }
                        });
                    } else {
                        // Shallow merge for flat structure
                        merged = { ...merged, ...parsed };
                    }

                    setTranslations(merged);
                } else {
                    console.warn("Translation structure mismatch (Nested vs Flat). Skipping cache.");
                }
            } catch (e) {
                console.error("Error loading translations from localStorage", e);
            }
        }
    }, [dictionary]);

    // Save to localStorage whenever translations change
    useEffect(() => {
        localStorage.setItem('translations_v2', JSON.stringify(translations));
    }, [translations]);

    useEffect(() => {
        if (initialLang && initialLang !== language) {
            setLanguageState(initialLang);
            document.documentElement.lang = initialLang;
            document.documentElement.dir = initialLang === 'ar' ? 'rtl' : 'ltr';
        }
    }, [initialLang, language]);

    const setLanguage = (lang: Language) => {
        setLanguageState(lang);
        document.documentElement.lang = lang;
        document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    };

    const t = (key: string): string => {
        // Handle nested structure (used in admin)
        if (translations[language] && typeof translations[language] === 'object') {
            return (translations[language] as Record<string, string>)[key] || key;
        }
        // Handle flat structure (used in public pages)
        return (translations as Record<string, string>)[key] || key;
    };

    const updateTranslations = (key: string, value: string) => {
        setTranslations(prev => {
            if (prev[language] && typeof prev[language] === 'object') {
                return {
                    ...prev,
                    [language]: {
                        ...prev[language] as Record<string, string>,
                        [key]: value
                    }
                };
            }
            return {
                ...prev,
                [key]: value
            };
        });
    };

    const saveAllTranslations = async (newTranslations: Record<string, any>) => {
        setTranslations(newTranslations);

        // Sync with server (database/files)
        try {
            const languages = Object.keys(newTranslations);
            for (const lang of languages) {
                await fetch('/api/translations', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        lang,
                        translations: newTranslations[lang]
                    })
                });
            }
            console.log("All translations synced with server");
        } catch (error) {
            console.error("Failed to sync translations with server", error);
        }
    };

    return (
        <LanguageContext.Provider value={{
            language,
            setLanguage,
            t,
            translations,
            updateTranslations,
            saveAllTranslations,
            locales
        }}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useLanguage() {
    const context = useContext(LanguageContext);
    if (context === undefined) {
        throw new Error('useLanguage must be used within a LanguageProvider');
    }
    return context;
}
