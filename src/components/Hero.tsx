"use client";

import Link from "next/link";
import { useLanguage } from "../contexts/LanguageContext";

export default function Hero() {
    const { t, language } = useLanguage();

    // Adjust font size for languages with longer text (Russian, German) to prevent visual overlap
    const titleClass = ['ru', 'de'].includes(language) ? 'cs_fs_45' : 'cs_fs_70';

    return (
        <section
            className="cs_hero cs_style_1 cs_type_5 cs_bg_filed position-relative"
            style={{
                backgroundImage: `url(${t('settings.home.hero.bg')})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center'
            }}
        >
            <div className="container">
                <div className="cs_hero_content_wrapper">
                    <div className="cs_hero_thumbnail">
                        <img src={t('settings.home.hero.img')} alt="Hero" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                    <div className="cs_hero_content wow fadeInRight" data-wow-duration="0.9s" data-wow-delay="0.25s">
                        <h3 className="cs_hero_title_mini cs_fs_18 cs_accent_color cs_semibold">{t('hero.welcome')}</h3>
                        <h1 className={`cs_hero_title ${titleClass}`} style={['ru', 'de'].includes(language) ? { fontSize: '42px', lineHeight: '1.3' } : {}}>{t('hero.title')}</h1>
                        <p className="cs_hero_subtitle cs_fs_20 cs_medium cs_heading_color">
                            {t('hero.subtitle')}
                        </p>
                        <div className="cs_hero_btn_group">
                            <Link href="/randevu" className="cs_btn cs_style_1 cs_fs_18 cs_semibold cs_accent_bg cs_radius_100">
                                <span className="cs_btn_text">{t('hero.appointment')}</span>
                            </Link>
                            <a href="https://www.youtube.com/embed/rRid6GCJtgc" className="cs_player_btn cs_style_1 cs_type_1 cs_video_open">
                                <span className="cs_player_btn_icon cs_center">
                                    <i className="fa-solid fa-play"></i>
                                </span>
                                <span className="cs_play_btn_text cs_fs_18 cs_semibold cs_accent_color">{t('process.title')}</span>
                            </a>
                        </div>
                        <div className="cs_height_66 cs_height_lg_40"></div>
                        <div className="cs_counter_1_wrap">
                            <div className="cs_counter cs_style_1">
                                <h2 className="cs_counter_number cs_fs_48 cs_accent_color mb-0">40+</h2>
                                <p className="cs_fs_20 cs_medium mb-0">{t('about.certified')}</p>
                            </div>
                            <div className="cs_counter cs_style_1">
                                <h2 className="cs_counter_number cs_fs_48 cs_accent_color mb-0">24/7</h2>
                                <p className="cs_fs_20 cs_medium mb-0">{t('about.support')}</p>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="cs_hero_shape_2 position-absolute">
                    <img src="/assets/img/hero_shape_1.svg" alt="Shape" />
                </div>
            </div>
        </section>
    );
}
