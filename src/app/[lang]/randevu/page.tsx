"use client";

import { useState } from "react";
import AppointmentForm from "@/components/AppointmentForm";
import SEOManager from "@/components/SEOManager";
import PageHeading from "@/components/PageHeading";
import { useLanguage } from "@/contexts/LanguageContext";

export default function AppointmentPage() {
    const { t } = useLanguage();
    const [showSuccess, setShowSuccess] = useState(false);

    return (
        <main>
            <SEOManager page="appointment" />
            <PageHeading title={t('nav.appointment')} />

            <section className="cs_appointment_section">
                <div className="cs_height_120 cs_height_lg_80"></div>
                <div className="container">
                    <div className="row cs_gap_y_40">
                        <div className="col-lg-6 wow fadeInLeft" data-wow-duration="0.9s" data-wow-delay="0.25s">
                            <div className="cs_section_heading cs_style_1">
                                <p className="cs_section_subtitle cs_fs_18 cs_semibold cs_accent_color cs_heading_font">{t('appointment.subtitle')}</p>
                                <h2 className="cs_section_title cs_fs_48 mb-0">
                                    {t('appointment.title')} <br />
                                    <span className="cs_accent_color">{t('appointment.promo')}</span>
                                </h2>
                            </div>
                            <div className="cs_height_50 cs_height_lg_40"></div>

                            {/* Icon Boxes */}
                            <div className="cs_iconbox_list">
                                <div className="cs_iconbox cs_style_3 cs_type_1 mb-4 d-flex align-items-start gap-4 p-4 rounded-4" style={{ background: '#f8fafc' }}>
                                    <div className="cs_iconbox_icon cs_center" style={{ width: '70px', height: '70px', minWidth: '70px', background: '#fff', borderRadius: '20px', boxShadow: '0 10px 20px rgba(0,0,0,0.05)' }}>
                                        <img src="/assets/img/icons/security_icon.svg" alt="Icon" style={{ width: '35px' }} />
                                    </div>
                                    <div className="cs_iconbox_text">
                                        <h3 className="cs_iconbox_title cs_fs_24 cs_semibold mb-2">{t('appointment.feature1.title')}</h3>
                                        <p className="cs_iconbox_subtitle mb-0 opacity-75">{t('appointment.feature1.desc')}</p>
                                    </div>
                                </div>

                                <div className="cs_iconbox cs_style_3 cs_type_1 mb-4 d-flex align-items-start gap-4 p-4 rounded-4" style={{ background: '#f8fafc' }}>
                                    <div className="cs_iconbox_icon cs_center" style={{ width: '70px', height: '70px', minWidth: '70px', background: '#fff', borderRadius: '20px', boxShadow: '0 10px 20px rgba(0,0,0,0.05)' }}>
                                        <img src="/assets/img/icons/surgery_icon.svg" alt="Icon" style={{ width: '35px' }} />
                                    </div>
                                    <div className="cs_iconbox_text">
                                        <h3 className="cs_iconbox_title cs_fs_24 cs_semibold mb-2">{t('appointment.feature2.title')}</h3>
                                        <p className="cs_iconbox_subtitle mb-0 opacity-75">{t('appointment.feature2.desc')}</p>
                                    </div>
                                </div>

                                <div className="cs_iconbox cs_style_3 cs_type_1 d-flex align-items-start gap-4 p-4 rounded-4" style={{ background: '#f8fafc' }}>
                                    <div className="cs_iconbox_icon cs_center" style={{ width: '70px', height: '70px', minWidth: '70px', background: '#fff', borderRadius: '20px', boxShadow: '0 10px 20px rgba(0,0,0,0.05)' }}>
                                        <img src="/assets/img/icons/support_icon.svg" alt="Icon" style={{ width: '35px' }} />
                                    </div>
                                    <div className="cs_iconbox_text">
                                        <h3 className="cs_iconbox_title cs_fs_24 cs_semibold mb-2">{t('appointment.feature3.title')}</h3>
                                        <p className="cs_iconbox_subtitle mb-0 opacity-75">{t('appointment.feature3.desc')}</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="col-lg-6 wow fadeInRight" data-wow-duration="0.9s" data-wow-delay="0.25s">
                            <div className="cs_appointment_form_wrapper cs_radius_25 p-5 shadow-lg" style={{ background: '#132573' }}>
                                <h3 className="cs_appointment_heading cs_white_color cs_fs_32 mb-2">{t('appointment.formTitle')}</h3>
                                <p className="text-white opacity-75 mb-4">{t('appointment.formSubtitle')}</p>
                                <AppointmentForm onSuccess={() => setShowSuccess(true)} variant="dark" />
                            </div>
                        </div>
                    </div>
                </div>
                <div className="cs_height_120 cs_height_lg_80"></div>
            </section>

            {/* Success Modal */}
            {showSuccess && (
                <div className="cs_modal_overlay cs_center" style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.8)', zIndex: 1000 }}>
                    <div className="cs_modal_content p-5 rounded-4 text-center animate-in zoom-in duration-300" style={{ background: '#fff', maxWidth: '500px', width: '90%' }}>
                        <div className="cs_success_icon mb-4 mx-auto cs_center" style={{ width: '100px', height: '100px', background: '#e6fdf5', borderRadius: '50%' }}>
                            <i className="fa-solid fa-check cs_fs_48" style={{ color: '#10b981' }}></i>
                        </div>
                        <h2 className="cs_fs_32 cs_semibold mb-3">Tebrikler!</h2>
                        <p className="cs_fs_18 opacity-75 mb-4">{t('appointment.success')}</p>
                        <button
                            onClick={() => setShowSuccess(false)}
                            className="cs_btn cs_style_1 cs_fs_18 cs_semibold cs_accent_bg cs_radius_100 px-5"
                        >
                            <span className="cs_btn_text">Kapat</span>
                        </button>
                    </div>
                </div>
            )}
        </main>
    );
}

