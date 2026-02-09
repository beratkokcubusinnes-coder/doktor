"use client";

import { useState } from "react";
import { Appointment } from "../types/appointment";
import { useLanguage } from "../contexts/LanguageContext";
import { useAppointments } from "../contexts/AppointmentContext";

interface AppointmentFormProps {
    onSuccess?: () => void;
    variant?: 'light' | 'dark';
}

export function SimpleAppointmentForm({ onSuccess, variant = 'light' }: AppointmentFormProps) {
    const { t } = useLanguage();
    const { addAppointment } = useAppointments();
    const [formData, setFormData] = useState<Appointment>({
        name: "",
        phone: "",
        department: "",
        doctor: "",
        date: "",
        time: "",
        message: ""
    });
    const [isSubmitting, setIsSubmitting] = useState(false);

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
            if (onSuccess) {
                onSuccess();
            } else {
                alert(t('appointment.success'));
            }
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

    const inputBg = variant === 'dark' ? 'rgba(255,255,255,0.05)' : '#f8f9fa'; // Slightly darker background for light mode inputs
    const inputColor = variant === 'dark' ? '#fff' : '#000';
    const inputBorder = variant === 'dark' ? 'rgba(255,255,255,0.1)' : 'transparent'; // Clean look
    const btnClass = variant === 'dark' ? 'cs_white_bg cs_accent_color' : 'cs_accent_bg cs_white_color';
    const iconColor = variant === 'dark' ? 'text-white' : 'cs_accent_color';

    return (
        <form className={`cs_appointment_form row cs_gap_y_30 ${variant === 'dark' ? 'cs_dark_form' : ''}`} onSubmit={handleSubmit}>
            <style jsx global>{`
                .cs_dark_form ::placeholder {
                    color: rgba(255, 255, 255, 0.6) !important;
                    opacity: 1;
                }
                .cs_dark_form :-ms-input-placeholder {
                    color: rgba(255, 255, 255, 0.6) !important;
                }
                .cs_dark_form ::-ms-input-placeholder {
                    color: rgba(255, 255, 255, 0.6) !important;
                }
            `}</style>

            <div className="col-md-6">
                <div className="cs_form_field_wrapper cs_radius_10">
                    <input
                        type="text"
                        name="name"
                        className="cs_form_field cs_fs_16"
                        placeholder={t('appointment.namePlaceholder')}
                        value={formData.name}
                        onChange={handleChange}
                        required
                        style={{ background: inputBg, color: inputColor, borderColor: inputBorder }}
                    />
                </div>
            </div>
            <div className="col-md-6">
                <div className="cs_form_field_wrapper cs_radius_10">
                    <input
                        type="tel"
                        name="phone"
                        className="cs_form_field cs_fs_16"
                        placeholder={t('appointment.phonePlaceholder')}
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        style={{ background: inputBg, color: inputColor, borderColor: inputBorder }}
                    />
                </div>
            </div>
            <div className="col-md-6">
                <div className="cs_form_field_wrapper cs_radius_10">
                    <select
                        name="department"
                        className="cs_form_field cs_fs_16 cs_select"
                        value={formData.department}
                        onChange={handleChange}
                        required
                        style={{ background: inputBg, color: inputColor, borderColor: inputBorder }}
                    >
                        <option value="" style={{ color: '#000' }}>{t('appointment.selectDepartment')}</option>
                        <option value="Göz Muayenesi" style={{ color: '#000' }}>{t('services.exam')}</option>
                        <option value="Retina" style={{ color: '#000' }}>{t('services.retina')}</option>
                        <option value="Katarakt Ameliyatı" style={{ color: '#000' }}>Katarakt Ameliyatı</option>
                        <option value="Laser Görme Düzeltmeleri" style={{ color: '#000' }}>Laser Görme Düzeltmeleri</option>
                        <option value="Miyopi Kontrolü" style={{ color: '#000' }}>Miyopi Kontrolü</option>
                    </select>
                </div>
            </div>
            <div className="col-md-6">
                <div className="cs_form_field_wrapper cs_radius_10 position-relative">
                    <input
                        type="text"
                        name="date"
                        className="cs_form_field cs_fs_16"
                        id="datepicker2"
                        value={formData.date}
                        onChange={handleChange}
                        required
                        autoComplete="off"
                        placeholder={t('time.date') || 'Tarih Seçin'}
                        style={{ background: inputBg, color: inputColor, borderColor: inputBorder }}
                    />
                    <span className="cs_input_icon position-absolute" style={{ right: '20px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }}>
                        <i className={`fa-regular fa-calendar-days ${iconColor}`}></i>
                    </span>
                </div>
            </div>
            <div className="col-md-12">
                <div className="cs_form_field_wrapper cs_radius_10">
                    <textarea
                        name="message"
                        rows={4}
                        className="cs_form_field cs_fs_16"
                        placeholder={t('appointment.placeholder.message')}
                        value={formData.message}
                        onChange={handleChange}
                        style={{ background: inputBg, color: inputColor, borderColor: inputBorder }}
                    ></textarea>
                </div>
            </div>
            <div className="col-md-12">
                <button
                    type="submit"
                    className={`cs_btn cs_style_1 cs_fs_18 cs_semibold cs_radius_100 w-100 ${btnClass}`}
                    disabled={isSubmitting}
                >
                    <span className="cs_btn_text">{isSubmitting ? 'Gönderiliyor...' : t('appointment.submit')}</span>
                </button>
            </div>
        </form>
    );
}

export default function AppointmentForm({ onSuccess, variant = 'light' }: AppointmentFormProps) {
    return <SimpleAppointmentForm onSuccess={onSuccess} variant={variant} />;
}
