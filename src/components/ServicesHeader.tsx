"use client";

import Link from "next/link";
import { useState, useRef, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useLanguage } from "../contexts/LanguageContext";

export default function ServicesHeader() {
    const { t, language } = useLanguage();
    const pathname = usePathname();
    const router = useRouter();
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    const languages = [
        { code: 'tr', label: 'Türkçe', short: 'TR', flag: '🇹🇷' },
        { code: 'en', label: 'English', short: 'EN', flag: '🇬🇧' },
        { code: 'ru', label: 'Русский', short: 'RU', flag: '🇷🇺' },
        { code: 'de', label: 'Deutsch', short: 'DE', flag: '🇩🇪' }
    ];

    const currentLang = languages.find(l => l.code === language) || languages[0];

    const handleLanguageChange = (newLang: string) => {
        const segments = pathname.split('/');
        segments[1] = newLang;
        const newPathname = segments.join('/');
        router.push(newPathname);
        setIsOpen(false);
    };

    const lp = (path: string) => `/${language}${path.startsWith('/') ? path : '/' + path}`;

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    return (
        <header className="cs_site_header cs_style_1 cs_type_3 cs_sticky_header cs_heading_font">
            <div className="cs_main_header">
                <div className="container-fluid">
                    <div className="cs_main_header_in">
                        <div className="cs_main_header_left">
                            <Link className="cs_site_branding" href={lp('/')}>
                                <img src="/assets/img/logo.svg" alt="Logo" />
                            </Link>
                            <div className="cs_nav cs_fs_18 cs_semibold">
                                <div className="cs_nav_list_wrap">
                                    <ul className="cs_nav_list">
                                        <li><Link href={lp('/')}>{t('nav.home')}</Link></li>
                                        <li><Link href={lp('/hizmetler')}>{t('nav.services') || 'Hizmetler'}</Link></li>
                                        <li><Link href={lp('/hakkimizda')}>{t('nav.about')}</Link></li>
                                        <li><Link href={lp('/iletisim')}>{t('nav.contact')}</Link></li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                        <div className="cs_main_header_right">
                            <div className="cs_header_icon_boxes cs_fs_18 cs_semibold">
                                {/* Language Switcher styled like demo */}
                                <div className="cs_language_switcher_wrapper position-relative" ref={dropdownRef} style={{ zIndex: 100 }}>
                                    <button
                                        className="cs_center bg-transparent border-0 text-white"
                                        onClick={() => setIsOpen(!isOpen)}
                                        style={{ cursor: 'pointer', padding: 0 }}
                                    >
                                        {currentLang.short}
                                    </button>
                                    {isOpen && (
                                        <div className="position-absolute" style={{ top: '100%', right: 0, background: 'white', border: '1px solid #ddd', borderRadius: '8px', overflow: 'hidden', minWidth: '120px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
                                            {languages.map(lang => (
                                                <button
                                                    key={lang.code}
                                                    className="w-100 text-start px-3 py-2 border-0 bg-white hover-bg-light cs_fs_14 text-dark"
                                                    onClick={() => handleLanguageChange(lang.code)}
                                                    style={{ transition: 'background 0.2s' }}
                                                >
                                                    {lang.label}
                                                </button>
                                            ))}
                                        </div>
                                    )}
                                </div>

                                <button type="button" className="cs_search_toggle_btn cs_center">
                                    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <g clipPath="url(#clip0_47_5956)">
                                            <path d="M4.96094 9.88281C4.65909 9.88281 4.41406 10.1276 4.41406 10.4295C4.41406 10.7313 4.65909 10.9763 4.96094 10.9763C5.26279 10.9763 5.50781 10.7313 5.50781 10.4295C5.50781 10.1276 5.26279 9.88281 4.96094 9.88281Z" fill="white" />
                                            <path d="M20.2847 16.4181C20.1824 16.3156 20.0431 16.2579 19.898 16.2579C19.8925 16.259 19.6823 16.2472 19.5114 16.4181L19.1249 16.8046L17.8684 15.5482C20.6412 11.6614 20.2195 6.29966 16.8048 2.88511C12.9583 -0.961383 6.73203 -0.962024 2.88511 2.88511C-0.961383 6.73139 -0.962024 12.9579 2.88511 16.8048C6.29133 20.2112 11.6509 20.6483 15.548 17.8684L16.8046 19.1249L16.4181 19.5114C16.2047 19.7248 16.2045 20.0713 16.4181 20.2849L23.3318 27.198C24.4001 28.2669 26.1294 28.2676 27.198 27.1982C28.2669 26.1301 28.2673 24.4006 27.198 23.332L20.2847 16.4181ZM17.5779 18.3516L16.407 17.1807C16.5431 17.0588 16.6762 16.9336 16.8048 16.8048C16.9336 16.6762 17.0588 16.5431 17.1807 16.4072L18.3516 17.5781L17.5779 18.3516ZM3.65842 16.0315C0.239177 12.6124 0.23875 7.07789 3.65842 3.65842C7.07746 0.239177 12.612 0.23875 16.0315 3.65842C19.443 7.06977 19.4603 12.603 16.0315 16.0315C12.5639 19.4994 7.03089 19.4041 3.65842 16.0315ZM19.898 17.5781L21.4444 19.1247L19.1247 21.4444L17.5781 19.898L19.898 17.5781ZM26.4246 26.4249C25.7838 27.0664 24.7466 27.0666 24.1053 26.4249L19.898 22.2178L22.2178 19.898L26.4249 24.1055C27.0661 24.7462 27.0668 25.7833 26.4246 26.4249Z" fill="white" />
                                            <path d="M15.2567 4.43107C12.2662 1.44057 7.42143 1.43886 4.42964 4.43065C1.44533 7.4156 1.44533 12.2725 4.42964 15.2577C7.42185 18.2497 12.2638 18.2499 15.2563 15.2577C18.2412 12.2725 18.2414 7.41581 15.2567 4.43107ZM14.4829 14.4842C11.9184 17.0487 7.76814 17.0493 5.20295 14.4844C2.64503 11.9256 2.64503 7.76252 5.20295 5.20375C7.76621 2.6407 11.9193 2.64006 14.4834 5.20439C17.0417 7.76274 17.0415 11.9256 14.4829 14.4842Z" fill="white" />
                                            <path d="M9.84478 4.375C8.38317 4.375 7.01001 4.94366 5.97821 5.9761C5.38006 6.57425 4.93979 7.28091 4.66977 8.07687C4.57278 8.3627 4.72574 8.67331 5.01178 8.77029C5.29825 8.86749 5.60843 8.71368 5.70541 8.42828C5.92096 7.79275 6.27301 7.22793 6.75152 6.7492C7.57696 5.92355 8.67541 5.46875 9.84478 5.46875C10.1468 5.46875 10.3917 5.22394 10.3917 4.92187C10.3917 4.61981 10.1468 4.375 9.84478 4.375Z" fill="white" />
                                        </g>
                                        <defs>
                                            <clipPath id="clip0_47_5956">
                                                <rect width="28" height="28" fill="white" />
                                            </clipPath>
                                        </defs>
                                    </svg>
                                </button>

                                <Link href="#" className="cs_center">
                                    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M5.83464 9.04688C5.67355 9.04688 5.54297 9.17746 5.54297 9.33854V24.5052C5.54297 24.6663 5.67355 24.7969 5.83464 24.7969H22.168C22.3291 24.7969 22.4596 24.6663 22.4596 24.5052V9.33854C22.4596 9.17746 22.3291 9.04688 22.168 9.04688H5.83464ZM3.79297 9.33854C3.79297 8.21096 4.70705 7.29688 5.83464 7.29688H22.168C23.2956 7.29688 24.2096 8.21096 24.2096 9.33854V24.5052C24.2096 25.6328 23.2956 26.5469 22.168 26.5469H5.83464C4.70705 26.5469 3.79297 25.6328 3.79297 24.5052V9.33854Z" fill="white" />
                                        <path d="M14.0013 3.21094C12.2294 3.21094 10.793 4.64736 10.793 6.41927V10.5026C10.793 10.9858 10.4012 11.3776 9.91797 11.3776C9.43472 11.3776 9.04297 10.9858 9.04297 10.5026V6.41927C9.04297 3.68086 11.2629 1.46094 14.0013 1.46094C16.7397 1.46094 18.9596 3.68086 18.9596 6.41927V10.5026C18.9596 10.9858 18.5679 11.3776 18.0846 11.3776C17.6014 11.3776 17.2096 10.9858 17.2096 10.5026V6.41927C17.2096 4.64736 15.7732 3.21094 14.0013 3.21094Z" fill="white" />
                                    </svg>
                                </Link>
                            </div>
                            <Link href={lp('/randevu')} className="cs_btn cs_style_1 cs_fs_18 cs_semibold cs_accent_bg cs_radius_100">
                                <span className="cs_btn_text">{t('nav.appointment')}</span>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
            {/* Search Modal */}
            <div className="cs_modal_search cs_center">
                <div className="cs_search_overlay cs_header_overlay"></div>
                <form action="#" className="cs_modal_search_form">
                    <button className="cs_search_close" type="button">
                        <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M26.4233 14.7567L21.18 20L26.4233 25.2433C26.7483 25.5683 26.7483 26.0967 26.4233 26.4217C26.26 26.585 26.0467 26.665 25.8333 26.665C25.62 26.665 25.4067 26.5833 25.2433 26.4217L20 21.1783L14.7567 26.4217C14.5933 26.585 14.38 26.665 14.1667 26.665C13.9533 26.665 13.74 26.5833 13.5767 26.4217C13.2517 26.0967 13.2517 25.5683 13.5767 25.2433L18.82 20L13.5767 14.7567C13.2517 14.4317 13.2517 13.9033 13.5767 13.5783C13.9017 13.2533 14.43 13.2533 14.755 13.5783L19.9983 18.8217L25.2417 13.5783C25.5667 13.2533 26.095 13.2533 26.42 13.5783C26.745 13.9033 26.745 14.4317 26.42 14.7567H26.4233ZM40 20C40 31.0283 31.0283 40 20 40C8.97167 40 0 31.0283 0 20C0 8.97167 8.97167 0 20 0C31.0283 0 40 8.97167 40 20ZM38.3333 20C38.3333 9.89167 30.1083 1.66667 20 1.66667C9.89167 1.66667 1.66667 9.89167 1.66667 20C1.66667 30.1083 9.89167 38.3333 20 38.3333C30.1083 38.3333 38.3333 30.1083 38.3333 20Z" fill="currentColor" />
                        </svg>
                    </button>
                    <input type="text" placeholder="Type to search..." className="cs_fs_32 cs_modal_search_input" />
                </form>
            </div>
        </header>
    );
}
