"use client";

import { useEffect } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';

interface SEOManagerProps {
    page?: 'home' | 'services' | 'blog' | 'about' | 'contact' | 'appointment';
    customTitle?: string;
    customDescription?: string;
    customImage?: string;
}

export default function SEOManager({ page, customTitle, customDescription, customImage }: SEOManagerProps) {
    const { t } = useLanguage();

    useEffect(() => {
        const title = customTitle || (page ? t(`seo.${page}.title`) : t(`seo.home.title`));
        const description = customDescription || (page ? t(`seo.${page}.description`) : t(`seo.home.description`));
        const ogImage = customImage || (page ? t(`seo.${page}.ogImage`) : t(`seo.home.ogImage`));

        if (title) document.title = title;

        // Meta description
        let metaDesc = document.querySelector('meta[name="description"]');
        if (!metaDesc) {
            metaDesc = document.createElement('meta');
            metaDesc.setAttribute('name', 'description');
            document.head.appendChild(metaDesc);
        }
        metaDesc.setAttribute('content', description || "");

        // Open Graph tags
        const ogTags = {
            'og:title': title,
            'og:description': description,
            'og:image': ogImage,
            'twitter:title': title,
            'twitter:description': description,
            'twitter:image': ogImage,
        };

        Object.entries(ogTags).forEach(([key, value]) => {
            if (!value) return;
            let tag = document.querySelector(`meta[property="${key}"], meta[name="${key}"]`);
            if (!tag) {
                tag = document.createElement('meta');
                if (key.startsWith('og:')) {
                    tag.setAttribute('property', key);
                } else {
                    tag.setAttribute('name', key);
                }
                document.head.appendChild(tag);
            }
            tag.setAttribute('content', value);
        });

    }, [page, t, customTitle, customDescription, customImage]);

    return null;
}
