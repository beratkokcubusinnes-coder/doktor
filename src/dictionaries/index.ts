import 'server-only';

export const i18n = {
    defaultLocale: 'tr',
    locales: ['tr', 'en', 'ru', 'de', 'ar'],
} as const;

export type Locale = (typeof i18n)['locales'][number];

const dictionaries = {
    tr: () => import('./tr.json').then((module) => module.default),
    en: () => import('./en.json').then((module) => module.default),
    ru: () => import('./ru.json').then((module) => module.default),
    de: () => import('./de.json').then((module) => module.default),
    ar: () => import('./ar.json').then((module) => module.default),
};

export const getDictionary = async (locale: Locale) => {
    return dictionaries[locale] ? dictionaries[locale]() : dictionaries.tr();
};

export const getAllDictionaries = async () => {
    const [tr, en, ru, de, ar] = await Promise.all([
        dictionaries.tr(),
        dictionaries.en(),
        dictionaries.ru(),
        dictionaries.de(),
        dictionaries.ar(),
    ]);
    return { tr, en, ru, de, ar };
};
