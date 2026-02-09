"use client";

import { useState, useEffect } from "react";
import { useLanguage } from "../contexts/LanguageContext";
import { useAppointments } from "../contexts/AppointmentContext";
import { Appointment } from "../types/appointment";

export default function HomeAppointmentSection() {
    const { t } = useLanguage();
    const { addAppointment } = useAppointments();
    const [formData, setFormData] = useState<Appointment>({
        name: "",
        phone: "",
        department: "",
        doctor: "Prof. Dr. Erdinç Özek",
        date: "",
        time: "",
        message: ""
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        try {
            await addAppointment(formData);
            setFormData({
                name: "",
                phone: "",
                department: "",
                doctor: "",
                date: "",
                time: "",
                message: ""
            });
            setShowSuccess(true);
            setTimeout(() => setShowSuccess(false), 5000);
        } catch (error) {
            console.error(error);
            alert("Bir hata oluştu.");
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    // Sync with jQuery plugins (Select2, Datepicker)
    useEffect(() => {
        const interval = setInterval(() => {
            const $ = (window as any).jQuery;
            if ($) {
                // Department Select Sync
                const depSelect = $('select[name="department"]');
                if (depSelect.length > 0) {
                    depSelect.on('change', (e: any) => {
                        setFormData(prev => ({ ...prev, department: e.target.value }));
                    });
                }

                // Date Picker Sync
                const dateInput = $('#datepicker');
                if (dateInput.length > 0) {
                    dateInput.on('change', (e: any) => {
                        setFormData(prev => ({ ...prev, date: e.target.value }));
                    });
                }

                clearInterval(interval);
            }
        }, 500);
        return () => clearInterval(interval);
    }, []);

    return (
        <section>
            <div className="cs_height_120 cs_height_lg_80"></div>
            <div className="container">
                <div className="row cs_gap_y_40">
                    <div className="col-lg-6">
                        <div className="cs_section_heading cs_style_1">
                            <p className="cs_section_subtitle cs_accent_color">{t('appointment.subtitle')}</p>
                            <h2 className="cs_section_title cs_fs_48 mb-0">
                                {t('appointment.title')} <br />
                                <span className="cs_accent_color">{t('appointment.promo')}</span>
                            </h2>
                        </div>
                        <div className="cs_height_50 cs_height_lg_40"></div>
                        <div className="row cs_gap_y_40">
                            <div className="col-12">
                                <div className="cs_iconbox cs_style_3 cs_type_1">
                                    <div className="cs_iconbox_icon cs_center">
                                        <img src="/assets/img/icons/security_icon.svg" alt="Icon" />
                                    </div>
                                    <div className="cs_iconbox_text">
                                        <h3 className="cs_iconbox_title cs_fs_32">{t('appointment.feature1.title')}</h3>
                                        <p className="cs_iconbox_subtitle mb-0">{t('appointment.feature1.desc')}</p>
                                    </div>
                                </div>
                            </div>
                            <div className="col-12">
                                <div className="cs_iconbox cs_style_3 cs_type_1">
                                    <div className="cs_iconbox_icon cs_center">
                                        <img src="/assets/img/icons/surgery_icon.svg" alt="Icon" />
                                    </div>
                                    <div className="cs_iconbox_text">
                                        <h3 className="cs_iconbox_title cs_fs_32">{t('appointment.feature2.title')}</h3>
                                        <p className="cs_iconbox_subtitle mb-0">{t('appointment.feature2.desc')}</p>
                                    </div>
                                </div>
                            </div>
                            <div className="col-12">
                                <div className="cs_iconbox cs_style_3 cs_type_1">
                                    <div className="cs_iconbox_icon cs_center">
                                        <img src="/assets/img/icons/support_icon.svg" alt="Icon" />
                                    </div>
                                    <div className="cs_iconbox_text">
                                        <h3 className="cs_iconbox_title cs_fs_32">{t('appointment.feature3.title')}</h3>
                                        <p className="cs_iconbox_subtitle mb-0">{t('appointment.feature3.desc')}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-6">
                        <div className="cs_appointment_form_wrapper cs_type_3 cs_radius_10">
                            <h3 className="cs_appointment_heading cs_white_color">{t('appointment.formTitle')}</h3>
                            <form className="cs_appointment_form row cs_gap_y_30" onSubmit={handleSubmit}>
                                <div className="col-md-6">
                                    <div className="cs_form_field_wrapper cs_radius_10">
                                        <input type="text" name="name" className="cs_form_field cs_fs_14" placeholder={t('appointment.namePlaceholder')} value={formData.name} onChange={handleChange} required />
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <div className="cs_form_field_wrapper cs_radius_10">
                                        <input type="text" name="phone" className="cs_form_field cs_fs_14" placeholder={t('appointment.phonePlaceholder')} value={formData.phone} onChange={handleChange} required />
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <div className="cs_form_field_wrapper cs_radius_10">
                                        <select
                                            name="department"
                                            className="cs_form_field cs_fs_14 cs_select custom-white-select"
                                            value={formData.department}
                                            onChange={handleChange}
                                            required
                                        >
                                            <option value="">{t('nav.select')}</option>
                                            <option value={t('services.exam')}>{t('services.exam')}</option>
                                            <option value={t('services.retina')}>{t('services.retina')}</option>
                                            <option value="Omurga ve Omurilik Hastalıkları">{t('services.dryEye')}</option>
                                            <option value="Katarakt">Katarakt</option>
                                            <option value="Lazer">Lazer</option>
                                            <option value="Miyopi">Miyopi</option>
                                        </select>
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <div className="cs_form_field_wrapper cs_radius_10 position-relative">
                                        <input
                                            type="text"
                                            name="date"
                                            className="cs_form_field"
                                            id="datepicker"
                                            value={formData.date}
                                            onChange={handleChange}
                                            required
                                            autoComplete="off"
                                            placeholder={t('time.date')}
                                        />
                                        <span className="cs_input_icon position-absolute" style={{ right: '20px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }}>
                                            <i className="fa-regular fa-calendar-days text-white"></i>
                                        </span>
                                    </div>
                                </div>
                                <div className="col-md-12">
                                    <div className="cs_form_field_wrapper cs_radius_10">
                                        <textarea name="message" rows={6} className="cs_form_field cs_fs_14" placeholder={t('appointment.placeholder.message')} value={formData.message} onChange={handleChange}></textarea>
                                    </div>
                                </div>
                                <div className="col-md-12">
                                    <button type="submit" className="cs_btn cs_style_1 cs_fs_18 cs_semibold cs_white_bg cs_radius_100">
                                        <span className="cs_btn_text">{isSubmitting ? '...' : t('appointment.submit')}</span>
                                    </button>
                                    {showSuccess && <div className="mt-3 text-white fw-bold">{t('appointment.success')}</div>}
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
            <div className="cs_height_120 cs_height_lg_80"></div>
        </section>
    );
}
