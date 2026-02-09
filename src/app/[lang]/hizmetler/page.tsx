"use client";

import { useServices } from "@/contexts/ServiceContext";
import { useLanguage } from "@/contexts/LanguageContext";
import Link from "next/link";

import ServiceAppointmentForm from "@/components/ServiceAppointmentForm";
import SEOManager from "@/components/SEOManager";

export default function ServicesPage() {
    const { services } = useServices();
    const { t, language } = useLanguage();
    const lp = (path: string) => `/${language}${path.startsWith('/') ? path : '/' + path}`;

    return (
        <div className="cs_services_page_v2">
            <SEOManager page="services" />


            {/* Page Header */}
            <section className="cs_page_heading cs_bg_filed" style={{ backgroundImage: 'url(/assets/img/page_heading_bg.jpg)' }}>
                <div className="container">
                    <div className="cs_page_heading_in">
                        <h1 className="cs_page_heading_title cs_fs_48 cs_white_color">{t('services.pageTitle')}</h1>
                        <div className="cs_fs_18 cs_white_color cs_heading_font d-flex align-items-center gap-2">
                            <Link href={lp('/')}>{t('nav.home')}</Link>
                            <span>/</span>
                            <span>{t('nav.services')}</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Service Section */}
            <section className="cs_service_area cs_type_3">
                <div className="cs_height_120 cs_height_lg_80"></div>
                <div className="container">
                    <div className="cs_section_heading cs_style_1 cs_type_1 text-start">
                        <div className="cs_section_heading_left">
                            <p className="cs_section_subtitle cs_fs_18 cs_semibold cs_accent_color cs_heading_font">{t('services.pageSubtitle')}</p>
                            <h2 className="cs_section_title cs_accent_color mb-0">{t('services.pageHeaderTitle')}</h2>
                        </div>
                        <div className="cs_section_heading_right cs_accent_color text-end">
                            {t('services.pageHeaderDesc')}
                        </div>
                    </div>
                    <div className="cs_height_100 cs_height_lg_40"></div>
                    <div className="row cs_gap_y_30">
                        {services.map((service) => {
                            // Translate dynamic content
                            const title = (language !== 'tr' && service.translations?.[language as 'en' | 'ru' | 'de' | 'ar']?.title) || service.title;
                            const description = (language !== 'tr' && service.translations?.[language as 'en' | 'ru' | 'de' | 'ar']?.description) || service.description;

                            return (
                                <div key={service.id} className="col-lg-4">
                                    <div className="cs_iconbox cs_style_8 cs_white_bg h-100">
                                        <div className="cs_iconbox_icon cs_center cs_radius_50">
                                            <i className={`fa-solid ${service.icon || 'fa-stethoscope'} cs_fs_32 cs_accent_color`}></i>
                                        </div>
                                        <h3 className="cs_iconbox_title cs_fs_32 cs_semibold">
                                            <Link href={lp(`/hizmetler/${service.slug}`)}>{title}</Link>
                                        </h3>
                                        <p className="cs_iconbox_subtitle line-clamp-3">
                                            {description}
                                        </p>
                                        <Link href={lp(`/hizmetler/${service.slug}`)} className="cs_text_btn cs_fs_18 cs_semibold cs_heading_color">
                                            <span>{t('services.detailInfo')}</span>
                                            <div className="cs_text_btn_icon cs_center">
                                                <span><i className="fa-solid fa-arrow-right-long"></i></span>
                                                <span><i className="fa-solid fa-arrow-right-long"></i></span>
                                            </div>
                                        </Link>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
                <div className="cs_height_120 cs_height_lg_80"></div>
            </section>

            {/* Appointment Section */}
            <section className="cs_accent_bg">
                <div className="cs_height_120 cs_height_lg_80"></div>
                <div className="container">
                    <div className="row cs_gap_y_40">
                        <div className="col-lg-6">
                            <div className="cs_section_heading cs_style_1">
                                <p className="cs_section_subtitle cs_white_color">Online Randevu</p>
                                <h2 className="cs_section_title cs_fs_48 cs_white_color mb-0">Hemen Şimdi Uzmanlarımızdan Randevu Alın</h2>
                            </div>
                            <div className="cs_height_50 cs_height_lg_40"></div>
                            <div className="row cs_gap_y_40">
                                <div className="col-12">
                                    <div className="cs_iconbox cs_style_3">
                                        <div className="cs_iconbox_icon cs_center">
                                            <i className="fa-solid fa-shield-halved cs_fs_32 text-white"></i>
                                        </div>
                                        <div className="cs_iconbox_text">
                                            <h3 className="cs_iconbox_title cs_fs_32 cs_white_color">%100 Güvenilir Tedavi</h3>
                                            <p className="cs_iconbox_subtitle cs_white_color mb-0">Tedavi süreçlerimizde en yüksek güvenlik standartlarını uyguluyoruz.</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-12">
                                    <div className="cs_iconbox cs_style_3">
                                        <div className="cs_iconbox_icon cs_center">
                                            <i className="fa-solid fa-user-doctor cs_fs_32 text-white"></i>
                                        </div>
                                        <div className="cs_iconbox_text">
                                            <h3 className="cs_iconbox_title cs_fs_32 cs_white_color">Uzman Doktor Kadrosu</h3>
                                            <p className="cs_iconbox_subtitle cs_white_color mb-0">Alanında uzman cerrahlarımızla en iyi sonucu garanti ediyoruz.</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-6">
                            <div className="cs_appointment_form_wrapper">
                                <ServiceAppointmentForm />
                            </div>
                        </div>
                    </div>
                </div>
                <div className="cs_height_120 cs_height_lg_80"></div>
            </section>

            <style jsx>{`
                .cs_page_heading {
                    padding: 120px 0;
                    background-size: cover;
                    background-position: center;
                    position: relative;
                }
                .cs_page_heading::before {
                    content: '';
                    position: absolute;
                    top:0; left:0; right:0; bottom:0;
                    background: rgba(0,0,0,0.5);
                }
                .cs_page_heading_in { position: relative; z-index: 1; }
                
                .cs_iconbox.cs_style_8 {
                    padding: 50px 40px;
                    border-radius: 20px;
                    transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
                    position: relative;
                    z-index: 1;
                    overflow: hidden;
                    border: 1px solid #f1f5f9;
                }
                
                .cs_iconbox.cs_style_8:hover {
                    transform: translateY(-10px);
                    box-shadow: 0 20px 40px rgba(0, 119, 212, 0.1);
                    border-color: #0077D4;
                }

                .cs_iconbox.cs_style_8::after {
                    content: "";
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    background: linear-gradient(135deg, rgba(0, 119, 212, 0.02) 0%, rgba(0, 163, 255, 0.05) 100%);
                    z-index: -1;
                    opacity: 0;
                    transition: opacity 0.4s ease;
                }

                .cs_iconbox.cs_style_8:hover::after {
                    opacity: 1;
                }

                .cs_iconbox_icon {
                    width: 80px;
                    height: 80px;
                    background: #f8fafc;
                    transition: all 0.4s ease;
                    margin-bottom: 30px;
                }

                .cs_iconbox.cs_style_8:hover .cs_iconbox_icon {
                    background: #0077D4;
                    transform: rotateY(360deg);
                }

                .cs_iconbox.cs_style_8:hover .cs_iconbox_icon i {
                    color: white !important;
                }

                .cs_text_btn {
                    display: inline-flex;
                    align-items: center;
                    gap: 10px;
                    transition: all 0.3s ease;
                }

                .cs_text_btn:hover {
                    color: #0077D4 !important;
                    gap: 15px;
                }

                .line-clamp-3 {
                    display: -webkit-box;
                    -webkit-line-clamp: 3;
                    -webkit-box-orient: vertical;
                    overflow: hidden;
                    color: #64748b;
                    margin-bottom: 25px;
                }
                
                .breadcrumb-item + .breadcrumb-item::before {
                    color: #fff;
                    content: "/";
                    padding: 0 10px;
                }
                .breadcrumb-item a::after { content: none !important; }

                /* Section Heading Animations */
                .cs_section_title {
                    position: relative;
                }
                
                .cs_iconbox.cs_style_3 {
                    transition: all 0.3s ease;
                }
                
                .cs_iconbox.cs_style_3:hover {
                    transform: translateX(10px);
                }
                
                .cs_iconbox.cs_style_3 .cs_iconbox_icon {
                    background: rgba(255, 255, 255, 0.1);
                    border: 1px solid rgba(255, 255, 255, 0.2);
                    margin-bottom: 0;
                }

                .cs_iconbox.cs_style_3:hover .cs_iconbox_icon {
                    background: white;
                }
                
                .cs_iconbox.cs_style_3:hover .cs_iconbox_icon i {
                    color: #0077D4 !important;
                }
            `}</style>
        </div>
    );
}
