"use client";

import Link from "next/link";
import { useLanguage } from "../contexts/LanguageContext";

interface PageHeadingProps {
    title: string;
    bgImage?: string;
}

export default function PageHeading({ title, bgImage = "/assets/img/page_heading_bg.jpg" }: PageHeadingProps) {
    const { t, language } = useLanguage();
    const lp = (path: string) => `/${language}${path.startsWith('/') ? path : '/' + path}`;

    return (
        <section
            className="cs_page_heading cs_bg_filed"
            style={{
                backgroundImage: `url(${bgImage})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                position: 'relative'
            }}
        >
            <div className="container" style={{ position: 'relative', zIndex: 2 }}>
                <div className="cs_page_heading_in">
                    <h1 className="cs_page_heading_title cs_fs_48 cs_white_color">{title}</h1>
                    <div className="cs_fs_20 cs_white_color cs_heading_font d-flex align-items-center gap-2">
                        <Link href={lp('/')}>{t('nav.home')}</Link>
                        <span>/</span>
                        <span>{title}</span>
                    </div>
                </div>
            </div>
            {/* Overlay */}
            <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                background: 'rgba(0,0,0,0.4)',
                zIndex: 1
            }}></div>
        </section>
    );
}
