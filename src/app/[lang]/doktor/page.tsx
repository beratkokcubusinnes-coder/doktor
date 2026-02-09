"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import Link from "next/link";
import SEOManager from "@/components/SEOManager";
import { useState } from "react";

export default function DoctorDetailsPage() {
    const { t, language } = useLanguage();
    const lp = (path: string) => `/${language}${path.startsWith('/') ? path : '/' + path}`;

    return (
        <>
            <SEOManager page="home" /> {/* Or specific SEO for doctor */}

            {/* Page Header */}
            <section className="cs_page_heading cs_bg_filed" style={{ backgroundImage: 'url(/assets/img/page_heading_bg.jpg)' }}>
                <div className="container">
                    <div className="cs_page_heading_in">
                        <h1 className="cs_page_heading_title cs_fs_48 cs_white_color">{t('doctor.pageTitle')}</h1>
                        <div className="cs_fs_20 cs_white_color cs_heading_font d-flex align-items-center gap-2">
                            <Link href={lp('/')} className="d-flex align-items-center gap-1 text-white text-decoration-none">
                                <i className="fa-solid fa-house"></i>
                                {t('nav.home')}
                            </Link>
                            <span>/</span>
                            <span>{t('doctor.breadcrumb')}</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Doctor Details Section */}
            <section>
                <div className="cs_height_120 cs_height_lg_80"></div>
                <div className="container">
                    <div className="cs_team_details cs_heading_font">
                        <div className="row cs_gap_y_40">
                            <div className="col-lg-6">
                                <div className="cs_section_heading cs_style_1 text-start">
                                    <p className="cs_section_subtitle cs_accent_color cs_fs_18 cs_semibold cs_heading_font">
                                        {t('doctor.specialty')}
                                    </p>
                                    <h2 className="cs_section_title cs_fs_48 mb-0">{t('hero.welcome')}</h2>
                                </div>
                                <div className="cs_height_10 cs_height_lg_10"></div>

                                <p className="cs_team_degree" dangerouslySetInnerHTML={{ __html: t('doctor.degrees') }}></p>
                                <p className="cs_team_status" dangerouslySetInnerHTML={{ __html: t('doctor.status') }}></p>

                                <ul className="cs_team_contact_list cs_fs_20 cs_heading_color cs_mp0">
                                    <li>
                                        <a href={`mailto:${t('common.email')}`}>{t('common.email')}</a>
                                    </li>
                                    <li>
                                        <a href={`tel:${t('common.phone').replace(/\D/g, '')}`}>{t('common.phone')}</a>
                                    </li>
                                </ul>

                                <div className="cs_social_btns cs_style_1">
                                    <a href="#" className="cs_center cs_radius_50">
                                        <i className="fa-brands fa-facebook-f"></i>
                                    </a>
                                    <a href="#" className="cs_center cs_radius_50">
                                        <i className="fa-brands fa-x-twitter"></i>
                                    </a>
                                    <a href="#" className="cs_center cs_radius_50">
                                        <i className="fa-brands fa-linkedin-in"></i>
                                    </a>
                                    <a href="#" className="cs_center cs_radius_50">
                                        <i className="fa-brands fa-instagram"></i>
                                    </a>
                                </div>

                                <p className="cs_team_info cs_fs_18 mb-0 mt-4">
                                    {t('about.description')}
                                </p>

                                <div className="cs_height_60 cs_height_lg_50"></div>
                                <h3 className="cs_contact_heading cs_fs_42 cs_semibold">{t('doctor.contactTitle')}</h3>

                                <DoctorContactForm />

                            </div>
                            <div className="col-lg-6">
                                <div className="cs_team_thumbnail">
                                    <img
                                        src={t('settings.home.hero.img')}
                                        alt="Doctor"
                                        className="w-100 cs_radius_20"
                                        style={{ objectFit: 'cover' }}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="cs_height_120 cs_height_lg_80"></div>
            </section>
        </>
    );
}

function DoctorContactForm() {
    const { t } = useLanguage();
    const [status, setStatus] = useState<'idle' | 'sending' | 'success'>('idle');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('sending');
        // Simulate sending
        setTimeout(() => {
            setStatus('success');
            (e.target as HTMLFormElement).reset();
            setTimeout(() => setStatus('idle'), 3000);
        }, 1000);
    };

    return (
        <form className="cs_reply_form cs_type_1 row cs_gap_y_24 cs_heading_font" onSubmit={handleSubmit}>
            <div className="col-md-6">
                <input type="text" name="name" placeholder={t('doctor.form.name')} className="cs_form_field" required />
            </div>
            <div className="col-md-6">
                <input type="email" name="email" placeholder={t('doctor.form.email')} className="cs_form_field" required />
            </div>
            <div className="col-md-12">
                <textarea name="message" rows={4} placeholder={t('doctor.form.message')} className="cs_form_field" required></textarea>
            </div>
            <div className="col-md-12">
                <button type="submit" className="cs_btn cs_style_1 cs_accent_bg cs_fs_18 cs_semibold cs_radius_100">
                    <span className="cs_btn_text">
                        {status === 'sending' ? '...' : status === 'success' ? t('contact.success') : t('doctor.form.send')}
                    </span>
                </button>
            </div>
        </form>
    );
}
