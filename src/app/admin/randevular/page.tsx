"use client";

import { useState } from "react";
import { useAppointments } from "../../../contexts/AppointmentContext";

export default function AppointmentsPage() {
    const [filter, setFilter] = useState("Hepsi");
    const [selectedApp, setSelectedApp] = useState<any>(null);
    const { appointments, updateStatus, deleteAppointment } = useAppointments();

    const getStatusStyle = (status: string) => {
        switch (status) {
            case 'Onaylandı': return { bg: '#27ae6015', text: '#27ae60', icon: 'fa-check-circle' };
            case 'Beklemede': return { bg: '#f39c1215', text: '#f39c12', icon: 'fa-clock' };
            case 'Tamamlandı': return { bg: '#0077D415', text: '#0077D4', icon: 'fa-circle-check' };
            case 'İptal Edildi': return { bg: '#ff4b4b15', text: '#ff4b4b', icon: 'fa-circle-xmark' };
            default: return { bg: '#eee', text: '#666', icon: 'fa-question-circle' };
        }
    };

    const filteredAppointments = appointments.filter(a => filter === "Hepsi" || a.status === filter);

    return (
        <div className="cs_admin_appointments">
            <div className="cs_admin_card p-4" style={{ background: 'white', borderRadius: '20px', border: '1px solid rgba(0,0,0,0.05)' }}>
                <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
                    <div className="d-flex gap-2">
                        {["Hepsi", "Beklemede", "Onaylandı", "Tamamlandı", "İptal Edildi"].map((btn) => (
                            <button
                                key={btn}
                                onClick={() => setFilter(btn)}
                                className={`cs_fs_14 cs_medium px-4 py-2 cs_radius_50 transition-all border-0`}
                                style={{
                                    backgroundColor: filter === btn ? '#0077D4' : '#f0f4f8',
                                    color: filter === btn ? 'white' : 'inherit'
                                }}
                            >
                                {btn}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="table-responsive">
                    <table className="table table-hover align-middle mb-0">
                        <thead>
                            <tr className="border-bottom" style={{ borderColor: 'rgba(0,0,0,0.05)' }}>
                                <th className="p-3 cs_fs_14 text-muted">ID</th>
                                <th className="p-3 cs_fs_14 text-muted">Hasta</th>
                                <th className="p-3 cs_fs_14 text-muted">Bölüm / Doktor</th>
                                <th className="p-3 cs_fs_14 text-muted">Tarih & Saat</th>
                                <th className="p-3 cs_fs_14 text-muted">Durum</th>
                                <th className="p-3 cs_fs_14 text-muted">İşlemler</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredAppointments.length > 0 ? (
                                filteredAppointments.map((app) => (
                                    <tr key={app.id}>
                                        <td className="p-3 cs_fs_14 text-muted">#{app.id.toString().slice(-4)}</td>
                                        <td className="p-3">
                                            <div
                                                className="cs_fs_15 cs_semibold cs_accent_hover"
                                                style={{ cursor: 'pointer', color: '#0077D4' }}
                                                onClick={() => setSelectedApp(app)}
                                            >
                                                {app.name}
                                            </div>
                                            <div className="cs_fs_13 text-muted">{app.phone}</div>
                                        </td>
                                        <td className="p-3">
                                            <div className="cs_fs_14 cs_medium">{app.department}</div>
                                            <div className="cs_fs_12 text-muted">{app.doctor}</div>
                                        </td>
                                        <td className="p-3">
                                            <div className="cs_fs_14 cs_medium">{app.date}</div>
                                            <div className="cs_fs_12 text-muted">{app.time}</div>
                                        </td>
                                        <td className="p-3">
                                            <select
                                                value={app.status}
                                                onChange={(e) => updateStatus(app.id, e.target.value as any)}
                                                className="cs_fs_12 cs_bold px-2 py-1 rounded-pill"
                                                style={{
                                                    backgroundColor: getStatusStyle(app.status).bg,
                                                    color: getStatusStyle(app.status).text,
                                                    border: 'none',
                                                    outline: 'none',
                                                    cursor: 'pointer'
                                                }}
                                            >
                                                <option value="Beklemede">Beklemede</option>
                                                <option value="Onaylandı">Onaylandı</option>
                                                <option value="Tamamlandı">Tamamlandı</option>
                                                <option value="İptal Edildi">İptal Edildi</option>
                                            </select>
                                        </td>
                                        <td className="p-3">
                                            <div className="d-flex gap-2">
                                                <button
                                                    onClick={() => setSelectedApp(app)}
                                                    className="btn btn-sm btn-light cs_center cs_radius_8"
                                                    style={{ width: '30px', height: '30px' }}
                                                    title="Detaylar"
                                                >
                                                    <i className="fa-solid fa-eye cs_fs_12 text-primary"></i>
                                                </button>
                                                <button
                                                    onClick={() => deleteAppointment(app.id)}
                                                    className="btn btn-sm btn-light cs_center cs_radius_8"
                                                    style={{ width: '30px', height: '30px' }}
                                                    title="Sil"
                                                >
                                                    <i className="fa-solid fa-trash cs_fs_12 text-danger"></i>
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={6} className="text-center p-5 text-muted">
                                        Henüz randevu bulunmuyor.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Randevu Detay Modal */}
            {selectedApp && (
                <div className="cs_modal_overlay position-fixed w-100 h-100 top-0 start-0 d-flex align-items-center justify-content-center" style={{ background: 'rgba(0,0,0,0.5)', zIndex: 1100 }}>
                    <div className="cs_modal_card bg-white cs_radius_25 shadow-lg overflow-hidden" style={{ width: '500px', maxWidth: '90%' }}>
                        <div className="cs_modal_header p-4 d-flex justify-content-between align-items-center text-white" style={{ background: '#0077D4' }}>
                            <h3 className="cs_fs_20 cs_bold mb-0">Randevu Detayları</h3>
                            <button onClick={() => setSelectedApp(null)} className="btn-close btn-close-white shadow-none"></button>
                        </div>
                        <div className="cs_modal_body p-4">
                            <div className="d-flex align-items-center gap-3 mb-4 p-3 cs_radius_15" style={{ background: '#f8f9fa' }}>
                                <div className="cs_patient_avatar cs_center cs_accent_bg text-white cs_fs_24 cs_bold cs_radius_15" style={{ width: '60px', height: '60px' }}>
                                    {selectedApp.name.split(' ').map((n: string) => n[0]).join('').substring(0, 2).toUpperCase()}
                                </div>
                                <div>
                                    <h4 className="cs_fs_18 cs_bold mb-0">{selectedApp.name}</h4>
                                    <div className="d-flex align-items-center gap-2 mt-1 px-2 py-1 rounded-pill cs_fs_12 cs_bold" style={{ backgroundColor: getStatusStyle(selectedApp.status).bg, color: getStatusStyle(selectedApp.status).text, width: 'fit-content' }}>
                                        <i className={`fa-solid ${getStatusStyle(selectedApp.status).icon}`}></i>
                                        {selectedApp.status}
                                    </div>
                                </div>
                            </div>

                            <div className="row g-4">
                                <div className="col-6">
                                    <div className="text-muted cs_fs_12 mb-1">Telefon</div>
                                    <div className="cs_fs_15 cs_semibold">
                                        <i className="fa-solid fa-phone me-2 cs_accent_color"></i>
                                        {selectedApp.phone}
                                    </div>
                                </div>
                                <div className="col-6">
                                    <div className="text-muted cs_fs_12 mb-1">Bölüm</div>
                                    <div className="cs_fs_15 cs_semibold">
                                        <i className="fa-solid fa-stethoscope me-2 cs_accent_color"></i>
                                        {selectedApp.department}
                                    </div>
                                </div>
                                <div className="col-6">
                                    <div className="text-muted cs_fs_12 mb-1">Doktor</div>
                                    <div className="cs_fs_15 cs_semibold">
                                        <i className="fa-solid fa-user-doctor me-2 cs_accent_color"></i>
                                        {selectedApp.doctor}
                                    </div>
                                </div>
                                <div className="col-6">
                                    <div className="text-muted cs_fs_12 mb-1">Tarih & Saat</div>
                                    <div className="cs_fs_15 cs_semibold">
                                        <i className="fa-solid fa-calendar-days me-2 cs_accent_color"></i>
                                        {selectedApp.date} {selectedApp.time}
                                    </div>
                                </div>
                                <div className="col-12">
                                    <hr className="my-2 opacity-10" />
                                    <div className="text-muted cs_fs_12 mb-2">Hasta Notu / Mesaj</div>
                                    <div className="p-3 cs_radius_15 border cs_fs_14 italic text-muted" style={{ background: '#fdfdfd', minHeight: '80px' }}>
                                        {selectedApp.message || 'Hasta tarafından bir not bırakılmadı.'}
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="cs_modal_footer p-4 bg-light text-end">
                            <button onClick={() => setSelectedApp(null)} className="btn cs_accent_bg text-white px-5 cs_radius_15 cs_bold transition-all hover_shadow">
                                Kapat
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
