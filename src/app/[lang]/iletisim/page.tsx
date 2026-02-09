"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import { useContact } from "@/contexts/ContactContext";
import { useState } from "react";
import Link from "next/link";
import SEOManager from "@/components/SEOManager";

export default function ContactPage() {
    const { t, language } = useLanguage();
    const lp = (path: string) => `/${language}${path.startsWith('/') ? path : '/' + path}`;
    const { addMessage } = useContact();
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
    });
    const [status, setStatus] = useState<{ type: 'success' | 'error', text: string } | null>(null);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        try {
            addMessage(formData);
            setStatus({ type: 'success', text: t('contact.success') });
            setFormData({
                firstName: '',
                lastName: '',
                email: '',
                phone: '',
                subject: '',
                message: ''
            });
            setTimeout(() => setStatus(null), 5000);
        } catch (err) {
            setStatus({ type: 'error', text: 'Bir hata oluştu.' });
        }
    };

    return (
        <>
            <SEOManager page="contact" />
            {/* Page Header */}
            <section className="cs_page_heading cs_bg_filed" style={{ backgroundImage: 'url(/assets/img/page_heading_bg.jpg)' }}>
                <div className="container">
                    <div className="cs_page_heading_in">
                        <h1 className="cs_page_heading_title cs_fs_48 cs_white_color">{t('contact.pageTitle')}</h1>
                        <div className="cs_fs_20 cs_white_color cs_heading_font d-flex align-items-center gap-2">
                            <Link href={lp('/')}>{t('nav.home')}</Link>
                            <span>/</span>
                            <span>{t('nav.contact')}</span>
                        </div>
                    </div>
                </div>
            </section>

            <div className="cs_height_120 cs_height_lg_80"></div>

            <div className="container">
                <div className="row cs_gap_y_40">
                    {/* Main Contact Form */}
                    <div className="col-lg-6">
                        <div className="contact_form_wrapper cs_heading_font cs_bg_filed cs_hide_before_after" style={{ backgroundImage: 'url(/assets/img/contact_form_bg_1.png)' }}>
                            <div className="cs_section_heading cs_style_1">
                                <h2 className="cs_section_title cs_fs_40 mb-0">{t('contact.formTitle')}</h2>
                                <div className="cs_height_20 cs_height_lg_20"></div>
                                <div>{t('contact.formSubtitle')}</div>
                            </div>
                            <div className="cs_height_45 cs_height_lg_40"></div>

                            {status && (
                                <div className={`p-4 rounded mb-4 ${status.type === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                                    {status.text}
                                </div>
                            )}

                            <form onSubmit={handleSubmit} className="row cs_row_gap_30 cs_gap_y_30">
                                <div className="col-sm-6">
                                    <div className="cs_form_field_wrapper cs_type_1 cs_radius_5">
                                        <input
                                            type="text"
                                            name="firstName"
                                            className="cs_form_field cs_type_1"
                                            placeholder={t('contact.firstName')}
                                            required
                                            value={formData.firstName}
                                            onChange={handleChange}
                                        />
                                    </div>
                                </div>
                                <div className="col-sm-6">
                                    <div className="cs_form_field_wrapper cs_type_1 cs_radius_5">
                                        <input
                                            type="text"
                                            name="lastName"
                                            className="cs_form_field cs_type_1"
                                            placeholder={t('contact.lastName')}
                                            required
                                            value={formData.lastName}
                                            onChange={handleChange}
                                        />
                                    </div>
                                </div>
                                <div className="col-sm-6">
                                    <div className="cs_form_field_wrapper cs_type_1 cs_radius_5">
                                        <input
                                            type="email"
                                            name="email"
                                            className="cs_form_field cs_type_1"
                                            placeholder={t('contact.email')}
                                            required
                                            value={formData.email}
                                            onChange={handleChange}
                                        />
                                    </div>
                                </div>
                                <div className="col-sm-6">
                                    <div className="cs_form_field_wrapper cs_type_1 cs_radius_5">
                                        <input
                                            type="text"
                                            name="phone"
                                            className="cs_form_field cs_type_1"
                                            placeholder={t('contact.phone')}
                                            required
                                            value={formData.phone}
                                            onChange={handleChange}
                                        />
                                    </div>
                                </div>
                                <div className="col-lg-12">
                                    <div className="cs_form_field_wrapper cs_type_1 cs_radius_5">
                                        <input
                                            type="text"
                                            name="subject"
                                            className="cs_form_field cs_type_1"
                                            placeholder={t('contact.subject')}
                                            required
                                            value={formData.subject}
                                            onChange={handleChange}
                                        />
                                    </div>
                                </div>
                                <div className="col-lg-12">
                                    <div className="cs_form_field_wrapper cs_type_1 cs_radius_5">
                                        <textarea
                                            name="message"
                                            rows={5}
                                            placeholder={t('contact.message')}
                                            className="cs_form_field cs_type_1"
                                            required
                                            value={formData.message}
                                            onChange={handleChange}
                                        ></textarea>
                                    </div>
                                </div>
                                <div className="col-lg-12">
                                    <button type="submit" className="cs_btn cs_style_1 cs_fs_18 cs_semibold cs_accent_bg cs_radius_5 w-100 border-0">
                                        <span className="cs_btn_text">{t('contact.send')}</span>
                                        <span className="cs_btn_text"><i className="fa-solid fa-arrow-right"></i></span>
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>

                    {/* Contact Info & Help Section */}
                    <div className="col-lg-6">
                        <div className="row cs_gap_y_24">
                            <div className="col-lg-12">
                                <div className="contact_form_wrapper cs_heading_font cs_type_1 cs_radius_5 position-relative">
                                    <div className="cs_section_heading cs_style_1">
                                        <h2 className="cs_section_title cs_fs_40 mb-0">{t('contact.needHelp')}</h2>
                                        <div className="cs_height_20 cs_height_lg_20"></div>
                                        <div>{t('contact.helpSubtitle')}</div>
                                    </div>
                                    <div className="cs_height_45 cs_height_lg_40"></div>
                                    <div className="row cs_gap_y_30">
                                        <div className="col-md-4">
                                            <div className="cs_iconbox cs_style_11">
                                                <div className="cs_iconbox_icon cs_center cs_radius_50 cs_accent_bg cs_white_color">
                                                    <i className="fa-solid fa-phone"></i>
                                                </div>
                                                <a href={`tel:${t('common.phone').replace(/\D/g, '')}`} className="cs_iconbox_text text-decoration-none">
                                                    {t('common.phone')}
                                                </a>
                                            </div>
                                        </div>
                                        <div className="col-md-4">
                                            <div className="cs_iconbox cs_style_11">
                                                <div className="cs_iconbox_icon cs_center cs_radius_50 cs_accent_bg cs_white_color">
                                                    <i className="fa-regular fa-envelope"></i>
                                                </div>
                                                <a href={`mailto:${t('common.email')}`} className="cs_iconbox_text text-decoration-none">
                                                    {t('common.email')}
                                                </a>
                                            </div>
                                        </div>
                                        <div className="col-md-4">
                                            <div className="cs_iconbox cs_style_11">
                                                <div className="cs_iconbox_icon cs_center cs_radius_50 cs_accent_bg cs_white_color">
                                                    <i className="fa-solid fa-location-dot"></i>
                                                </div>
                                                <p className="cs_iconbox_text mb-0">{t('common.address')}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-12">
                                <div className="cs_location_map cs_radius_5 overflow-hidden">
                                    <iframe
                                        src={t('contact.mapUrl') || "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3009.61053072382!2d28.99042437651036!3d41.05051661649237!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14cab70868eb3701%3A0xe8a95d0d82914ebd!2zTmnFn2FudGHFn8SxLCDFnmnFn2xpL8Swc3RhbmJ1bA!5e0!3m2!1str!2str!4v1715423000000!5m2!1str!2str"}
                                        width="100%"
                                        height="350"
                                        style={{ border: 0 }}
                                        allowFullScreen
                                        loading="lazy"
                                    ></iframe>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="cs_height_120 cs_height_lg_80"></div>
        </>
    );
}
