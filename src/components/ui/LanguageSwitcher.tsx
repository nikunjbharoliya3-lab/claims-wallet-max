"use client";

import React from 'react';
import { Globe } from 'lucide-react';
// import { useTranslation } from 'react-i18next'; // Skipping actual i18n logic for now to avoid complex setup, using mock

export function LanguageSwitcher() {
    const [isOpen, setIsOpen] = React.useState(false);
    const [language, setLanguage] = React.useState('en');

    const languages = [
        { code: 'en', name: 'English' },
        { code: 'es', name: 'Español' },
        { code: 'fr', name: 'Français' },
    ];

    const handleLanguageChange = (langCode: string) => {
        setLanguage(langCode);
        setIsOpen(false);
    };

    return (
        <div className="relative">
            <button
                onClick={() => setIsOpen(!isOpen)}
                onBlur={() => setTimeout(() => setIsOpen(false), 200)}
                className="flex items-center gap-2 text-sm text-gray-700 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-200"
            >
                <Globe className="h-4 w-4" />
                <span>{languages.find(lang => lang.code === language)?.name}</span>
            </button>

            {isOpen && (
                <div className="absolute bottom-full left-0 mb-2 w-40 bg-white dark:bg-gray-900 rounded-lg shadow-lg border border-gray-200 dark:border-gray-800 py-2 z-50">
                    {languages.map((lang) => (
                        <button
                            key={lang.code}
                            onClick={() => handleLanguageChange(lang.code)}
                            className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 dark:hover:bg-gray-800 ${language === lang.code ? 'text-blue-600 dark:text-blue-400' : 'text-gray-600 dark:text-gray-400'
                                }`}
                        >
                            {lang.name}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}
