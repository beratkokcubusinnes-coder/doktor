"use client";

import { useState } from "react";
import { useLanguage } from "../contexts/LanguageContext";
import { useAppointments } from "../contexts/AppointmentContext";
import { Appointment } from "../types/appointment";

export default function ServiceAppointmentForm() {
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
    const [focusedField, setFocusedField] = useState<string | null>(null);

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
            alert(t('appointment.success'));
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

    const handleFocus = (name: string) => setFocusedField(name);
    const handleBlur = () => setFocusedField(null);

    const getInputClass = (name: string) => `
        cs_form_field_premium d-flex align-items-center
        ${focusedField === name ? 'focused' : ''}
        ${formData[name as keyof Appointment] ? 'filled' : ''}
    `;

    return (
        <form className="cs_service_appointment_form" onSubmit={handleSubmit}>
            <style jsx>{`
                .cs_service_appointment_form {
                    background: #ffffff;
                    border-radius: 20px;
                    padding: 40px;
                    box-shadow: 0 10px 40px rgba(0,0,0,0.08);
                }
                
                .cs_form_group {
                    margin-bottom: 25px;
                    position: relative;
                }

                .cs_form_label {
                    display: block;
                    font-size: 14px;
                    font-weight: 600;
                    color: #fff;
                    margin-bottom: 8px;
                    transition: all 0.3s ease;
                }

                .cs_form_field_premium {
                    background: #f8f9fa;
                    border: 2px solid #eef2f6;
                    border-radius: 12px;
                    padding: 12px 20px;
                    transition: all 0.3s ease;
                    position: relative;
                }

                .cs_form_field_premium:hover {
                    border-color: #dbeafe;
                    background: #fff;
                }

                .cs_form_field_premium.focused {
                    border-color: #0077D4;
                    background: #fff;
                    box-shadow: 0 0 0 4px rgba(0, 119, 212, 0.1);
                }

                .cs_input_icon {
                    color: #94a3b8;
                    font-size: 18px;
                    margin-right: 15px;
                    transition: all 0.3s ease;
                }

                .cs_form_field_premium.focused .cs_input_icon {
                    color: #0077D4;
                }

                .cs_input {
                    border: none;
                    background: transparent;
                    width: 100%;
                    font-size: 16px;
                    color: #1e293b;
                    font-weight: 500;
                    outline: none;
                }

                .cs_input::placeholder {
                    color: #cbd5e1;
                    font-weight: 400;
                }

                textarea.cs_input {
                    resize: none;
                    line-height: 1.6;
                }

                .cs_submit_btn {
                    width: 100%;
                    background: #0077D4;
                    color: white;
                    border: none;
                    padding: 18px;
                    border-radius: 12px;
                    font-size: 16px;
                    font-weight: 700;
                    text-transform: uppercase;
                    letter-spacing: 0.5px;
                    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 10px;
                    cursor: pointer;
                    margin-top: 10px;
                }

                .cs_submit_btn:hover {
                    background: #005fa9;
                    transform: translateY(-2px);
                    box-shadow: 0 10px 20px rgba(0, 119, 212, 0.25);
                }

                .cs_submit_btn:active {
                    transform: translateY(0);
                }
            `}</style>

            <h3 className="cs_fs_24 cs_bold mb-4 cs_heading_color">Randevu Bilgileri</h3>

            <div className="cs_form_group">
                <div className={getInputClass('name')}>
                    <i className="fa-regular fa-user cs_input_icon"></i>
                    <input
                        type="text"
                        name="name"
                        className="cs_input"
                        placeholder={t('appointment.namePlaceholder')}
                        value={formData.name}
                        onChange={handleChange}
                        onFocus={() => handleFocus('name')}
                        onBlur={handleBlur}
                        required
                    />
                </div>
            </div>

            <div className="cs_form_group">
                <div className={getInputClass('phone')}>
                    <i className="fa-solid fa-phone-volume cs_input_icon"></i>
                    <input
                        type="tel"
                        name="phone"
                        className="cs_input"
                        placeholder={t('appointment.phonePlaceholder')}
                        value={formData.phone}
                        onChange={handleChange}
                        onFocus={() => handleFocus('phone')}
                        onBlur={handleBlur}
                        required
                    />
                </div>
            </div>

            <div className="cs_form_group">
                <div className={getInputClass('department')}>
                    <i className="fa-solid fa-notes-medical cs_input_icon"></i>
                    <select
                        name="department"
                        className="cs_input"
                        value={formData.department}
                        onChange={handleChange}
                        onFocus={() => handleFocus('department')}
                        onBlur={handleBlur}
                        required
                        style={{ cursor: 'pointer' }}
                    >
                        <option value="">{t('appointment.selectDepartment')}</option>
                        <option value="Göz Muayenesi">{t('services.exam')}</option>
                        <option value="Retina">{t('services.retina')}</option>
                        <option value="Katarakt Ameliyatı">Katarakt Ameliyatı</option>
                        <option value="Laser Görme Düzeltmeleri">Laser Görme Düzeltmeleri</option>
                        <option value="Miyopi Kontrolü">Miyopi Kontrolü</option>
                    </select>
                </div>
            </div>

            <div className="cs_form_group">
                <div className={getInputClass('date')}>
                    <i className="fa-regular fa-calendar-days cs_input_icon"></i>
                    <input
                        type="text"
                        name="date"
                        id="datepicker2"
                        className="cs_input"
                        placeholder="Tarih Seçiniz"
                        value={formData.date}
                        onChange={handleChange}
                        onFocus={() => handleFocus('date')}
                        onBlur={handleBlur}
                        required
                        autoComplete="off"
                    />
                </div>
            </div>

            <div className="cs_form_group">
                <div className={getInputClass('message')} style={{ alignItems: 'flex-start', paddingTop: '15px' }}>
                    <i className="fa-regular fa-message cs_input_icon" style={{ marginTop: '5px' }}></i>
                    <textarea
                        name="message"
                        rows={3}
                        className="cs_input"
                        placeholder={t('appointment.placeholder.message')}
                        value={formData.message}
                        onChange={handleChange}
                        onFocus={() => handleFocus('message')}
                        onBlur={handleBlur}
                    ></textarea>
                </div>
            </div>

            <button type="submit" className="cs_submit_btn">
                <span>{isSubmitting ? 'Gönderiliyor...' : t('appointment.submit')}</span>
                <i className="fa-solid fa-arrow-right-long"></i>
            </button>
        </form>
    );
}
