"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useLanguage } from "../contexts/LanguageContext";
import { useMenu } from "../contexts/MenuContext";

export default function HeaderInner() {
    const { t, language } = useLanguage();
    const { menuItems } = useMenu();
    const pathname = usePathname();
    const router = useRouter();
    const [isOpen, setIsOpen] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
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
        <header className="cs_site_header cs_style_1 cs_heading_color cs_heading_font cs_inner_header" style={{ boxShadow: '0 5px 15px rgba(0,0,0,0.05)', background: '#fff' }}>
            <div className="cs_main_header">
                <div className="container-fluid">
                    <div className="cs_main_header_in">
                        <div className="cs_main_header_left">
                            <Link className="cs_site_branding" href={lp('/')}>
                                <img src="/assets/img/logo_black.svg" alt="Logo" />
                            </Link>
                        </div>
                        <div className="cs_main_header_center">
                            <div className="cs_nav cs_fs_18 cs_semibold">
                                <div className={`cs_nav_list_wrap ${isMobileMenuOpen ? 'd-block' : ''}`}>
                                    <ul className="cs_nav_list">
                                        {menuItems.filter(item => !item.parentId).sort((a, b) => a.order - b.order).map((item) => {
                                            const subItems = menuItems.filter(sub => sub.parentId === item.id).sort((a, b) => a.order - b.order);
                                            const itemLabel = (language !== 'tr' && item.translations?.[language as 'en' | 'ru' | 'de' | 'ar']?.label) || item.label;
                                            const isActive = pathname === lp(item.href) || (item.href !== '/' && pathname.includes(item.href));

                                            if (subItems.length > 0) {
                                                return (
                                                    <li key={item.id} className="menu-item-has-children">
                                                        <Link
                                                            href={lp(item.href)}
                                                            className={isActive ? 'cs_accent_color' : ''}
                                                            onClick={() => setIsMobileMenuOpen(false)}
                                                        >
                                                            {itemLabel}
                                                        </Link>
                                                        <ul>
                                                            {subItems.map(sub => (
                                                                <li key={sub.id}>
                                                                    <Link
                                                                        href={lp(sub.href)}
                                                                        onClick={() => setIsMobileMenuOpen(false)}
                                                                    >
                                                                        {(language !== 'tr' && sub.translations?.[language as 'en' | 'ru' | 'de' | 'ar']?.label) || sub.label}
                                                                    </Link>
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    </li>
                                                );
                                            }

                                            return (
                                                <li key={item.id}>
                                                    <Link
                                                        href={lp(item.href)}
                                                        className={isActive ? 'cs_accent_color' : ''}
                                                        onClick={() => setIsMobileMenuOpen(false)}
                                                    >
                                                        {itemLabel}
                                                    </Link>
                                                </li>
                                            );
                                        })}
                                    </ul>
                                </div>
                            </div>
                        </div>
                        <div className="cs_main_header_right d-flex align-items-center gap-3 gap-lg-4">

                            {/* Appointment Button - Tablet/Desktop */}
                            <Link href={lp('/randevu')} className="cs_btn cs_style_1 cs_fs_16 cs_semibold cs_accent_bg cs_radius_100 d-none d-md-inline-flex">
                                <span className="cs_btn_text">{t('hero.appointment')}</span>
                            </Link>

                            {/* Language Switcher */}
                            <div className="cs_language_switcher_wrapper position-relative" ref={dropdownRef}>
                                <button
                                    className="cs_language_current d-flex align-items-center gap-2 cs_fs_16 cs_medium cs_heading_color"
                                    onClick={() => setIsOpen(!isOpen)}
                                    style={{
                                        border: '1px solid rgba(0,0,0,0.1)',
                                        background: 'white',
                                        padding: '6px 14px',
                                        borderRadius: '50px',
                                        cursor: 'pointer',
                                    }}
                                >
                                    <span style={{ fontSize: '18px' }}>{currentLang.flag}</span>
                                    <span className="d-none d-sm-inline">{currentLang.short}</span>
                                    <i className={`fa-solid fa-chevron-down cs_fs_12 transition-all ${isOpen ? 'rotate-180' : ''}`}></i>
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

                            {/* Mobile Menu Toggle */}
                            <button
                                className="cs_mobile_menu_toggle d-lg-none cs_fs_24 bg-transparent border-0 cs_heading_color"
                                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            >
                                <i className={`fa-solid ${isMobileMenuOpen ? 'fa-xmark' : 'fa-bars'}`}></i>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
}
