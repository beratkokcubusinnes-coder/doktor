"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useLanguage } from "../contexts/LanguageContext";
import { useMenu } from "../contexts/MenuContext";

export default function Header() {
    const { t, language } = useLanguage();
    const pathname = usePathname();
    const router = useRouter();
    const { menuItems } = useMenu();
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    const languages = [
        { code: 'tr', label: 'Türkçe', short: 'TR', flag: '🇹🇷' },
        { code: 'en', label: 'English', short: 'EN', flag: '🇬🇧' },
        { code: 'ru', label: 'Русский', short: 'RU', flag: '🇷🇺' },
        { code: 'de', label: 'Deutsch', short: 'DE', flag: '🇩🇪' },
        { code: 'ar', label: 'العربية', short: 'AR', flag: '🇸🇦' }
    ];

    const currentLang = languages.find(l => l.code === language) || languages[0];

    const handleLanguageChange = (newLang: string) => {
        // Replace current locale in pathname with newLang
        const segments = pathname.split('/');
        // Assuming [lang] is the first segment after /
        segments[1] = newLang;
        const newPathname = segments.join('/');
        router.push(newPathname);
        setIsOpen(false);
    };

    // Helper to get localized path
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
        <header className="cs_site_header cs_style_1 cs_sticky_header cs_heading_color cs_heading_font">
            <div className="cs_main_header">
                <div className="container-fluid">
                    <div className="cs_main_header_in">
                        <div className="cs_main_header_left">
                            <Link className="cs_site_branding" href={lp('/')}>
                                <img src={t('settings.logo') || "/assets/img/logo_black.svg"} alt="Logo" />
                            </Link>
                        </div>
                        <div className="cs_main_header_center">
                            <div className="cs_nav cs_fs_18 cs_semibold">
                                <div className="cs_nav_list_wrap">
                                    <ul className="cs_nav_list">
                                        {menuItems.filter(item => !item.parentId).sort((a, b) => a.order - b.order).map((item) => {
                                            const subItems = menuItems.filter(sub => sub.parentId === item.id).sort((a, b) => a.order - b.order);
                                            const itemLabel = (language !== 'tr' && item.translations?.[language as 'en' | 'ru' | 'de' | 'ar']?.label) || item.label;
                                            const isActive = pathname === lp(item.href) || (item.href !== '/' && pathname.includes(item.href));

                                            if (subItems.length > 0) {
                                                return (
                                                    <li key={item.id} className="menu-item-has-children">
                                                        <Link href={lp(item.href)} className={isActive ? 'active' : ''}>{itemLabel}</Link>
                                                        <ul>
                                                            {subItems.map(sub => (
                                                                <li key={sub.id}>
                                                                    <Link href={lp(sub.href)}>{(language !== 'tr' && sub.translations?.[language as 'en' | 'ru' | 'de' | 'ar']?.label) || sub.label}</Link>
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    </li>
                                                );
                                            }

                                            return (
                                                <li key={item.id}>
                                                    <Link href={lp(item.href)} className={isActive ? 'active' : ''}>{itemLabel}</Link>
                                                </li>
                                            );
                                        })}
                                    </ul>
                                </div>
                            </div>
                        </div>
                        <div className="cs_main_header_right d-flex align-items-center gap-4">
                            {/* Modern Language Switcher */}
                            <div className="cs_language_switcher_wrapper position-relative" ref={dropdownRef}>
                                <button
                                    className="cs_language_current d-flex align-items-center gap-2 cs_fs_16 cs_medium cs_heading_color"
                                    onClick={() => setIsOpen(!isOpen)}
                                    style={{
                                        border: '1px solid rgba(0,0,0,0.1)',
                                        background: 'white',
                                        padding: '8px 16px',
                                        borderRadius: '50px',
                                        cursor: 'pointer',
                                        transition: 'all 0.3s ease',
                                        boxShadow: isOpen ? '0 4px 12px rgba(0,0,0,0.1)' : 'none'
                                    }}
                                >
                                    <span style={{ fontSize: '20px' }}>{currentLang.flag}</span>
                                    <span>{currentLang.short}</span>
                                    <i className={`fa-solid fa-chevron-down cs_fs_12 transition-all ${isOpen ? 'rotate-180' : ''}`}
                                        style={{ transition: 'transform 0.3s ease', transform: isOpen ? 'rotate(180deg)' : 'none' }}></i>
                                </button>

                                {isOpen && (
                                    <div className="cs_language_dropdown position-absolute"
                                        style={{
                                            top: '120%',
                                            right: '0',
                                            background: 'white',
                                            borderRadius: '12px',
                                            boxShadow: '0 10px 30px rgba(0,0,0,0.15)',
                                            padding: '8px',
                                            minWidth: '160px',
                                            zIndex: 100,
                                            border: '1px solid rgba(0,0,0,0.05)',
                                            animation: 'cs_dropdown_fade 0.3s ease-out'
                                        }}
                                    >
                                        {languages.map((lang) => (
                                            <button
                                                key={lang.code}
                                                onClick={() => handleLanguageChange(lang.code)}
                                                className={`cs_lang_item d-flex align-items-center gap-3 w-100 cs_fs_15 ${language === lang.code ? 'cs_accent_color' : 'cs_heading_color'}`}
                                                style={{
                                                    border: 'none',
                                                    background: language === lang.code ? 'rgba(0, 119, 212, 0.05)' : 'none',
                                                    padding: '10px 12px',
                                                    cursor: 'pointer',
                                                    borderRadius: '8px',
                                                    textAlign: 'left',
                                                    transition: 'all 0.2s ease',
                                                }}
                                                onMouseEnter={(e) => {
                                                    if (language !== lang.code) e.currentTarget.style.background = 'rgba(0,0,0,0.03)';
                                                }}
                                                onMouseLeave={(e) => {
                                                    if (language !== lang.code) e.currentTarget.style.background = 'none';
                                                }}
                                            >
                                                <span style={{ fontSize: '18px' }}>{lang.flag}</span>
                                                <span className="cs_medium">{lang.label}</span>
                                                {language === lang.code && <i className="fa-solid fa-check ms-auto cs_fs_12"></i>}
                                            </button>
                                        ))}
                                    </div>
                                )}
                            </div>

                            <a href={`tel:${t('common.phone').replace(/\D/g, '')}`} className="cs_header_number cs_accent_color cs_fs_24 cs_bold">
                                {t('common.phone')}
                            </a>
                        </div>
                    </div>
                </div>
            </div>
            <style jsx>{`
                @keyframes cs_dropdown_fade {
                    from { opacity: 0; transform: translateY(-10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
            `}</style>
        </header>
    );
}
