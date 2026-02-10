"use client";

import { useAppointments } from "../../contexts/AppointmentContext";
import { useContact } from "../../contexts/ContactContext";
import Link from "next/link";
import { useState } from "react";

export default function AdminDashboard() {
    const { appointments, addAppointment } = useAppointments();
    const { messages } = useContact();
    const [showAddModal, setShowAddModal] = useState(false);
    const [newAppData, setNewAppData] = useState({
        name: '',
        phone: '',
        department: '',
        doctor: 'Prof. Dr. Erdinç Özek',
        date: '',
        time: '',
        message: ''
    });

    const handleAddAppointment = async (e: React.FormEvent) => {
        e.preventDefault();
        await addAppointment(newAppData);
        setShowAddModal(false);
        setNewAppData({
            name: '',
            phone: '',
            department: '',
            doctor: 'Prof. Dr. Erdinç Özek',
            date: '',
            time: '',
            message: ''
        });
    };

    const downloadExcell = () => {
        if (!appointments || appointments.length === 0) {
            alert('İndirilecek randevu kaydı bulunamadı.');
            return;
        }

        try {
            // Excel compatibility: UTF-8 BOM
            const BOM = '\uFEFF';
            const headers = ['ID', 'Hasta Adı', 'Telefon', 'Branş', 'Doktor', 'Tarih', 'Saat', 'Durum', 'Hasta Mesajı', 'Kayıt Tarihi'];

            const rows = appointments.map(app => {
                // Sanitize fields to prevent CSV injection and breaking columns
                const sanitize = (val: any) => `"${(val || '').toString().replace(/"/g, '""').replace(/;/g, ' ')}"`;

                return [
                    sanitize(app.id),
                    sanitize(app.name),
                    sanitize(app.phone),
                    sanitize(app.department),
                    sanitize(app.doctor),
                    sanitize(app.date),
                    sanitize(app.time),
                    sanitize(app.status),
                    sanitize((app.message || '').replace(/\n/g, ' ')),
                    sanitize(new Date(app.createdAt).toLocaleString('tr-TR'))
                ].join(';');
            });

            const csvContent = BOM + headers.join(';') + '\r\n' + rows.join('\r\n');
            const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8' });
            const url = window.URL.createObjectURL(blob);

            const link = document.createElement('a');
            link.href = url;
            link.download = `medixal_randevular_${new Date().toLocaleDateString('tr-TR').replace(/\./g, '_')}.csv`;

            document.body.appendChild(link);
            link.click();

            // Cleanup
            setTimeout(() => {
                document.body.removeChild(link);
                window.URL.revokeObjectURL(url);
            }, 100);
        } catch (error) {
            console.error('Export failed:', error);
            alert('Rapor oluşturulurken bir hata oluştu.');
        }
    };

    const stats = [
        { label: 'Toplam Randevu', value: appointments.length.toString(), grow: '+12.5%', icon: 'fa-calendar-check', color: '#0077D4' },
        { label: 'Yeni Hastalar', value: appointments.filter(a => a.status === 'Beklemede').length.toString(), grow: '+8.2%', icon: 'fa-user-plus', color: '#6222cc' },
        { label: 'Yeni Mesajlar', value: messages.filter(m => m.status === 'Yeni').length.toString(), grow: messages.length > 0 ? `+${messages.filter(m => m.status === 'Yeni').length}` : '0', icon: 'fa-envelope', color: '#f39c12' },
    ];

    const recentAppointments = appointments.slice(0, 4);

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'Onaylandı': return '#27ae60';
            case 'Beklemede': return '#f39c12';
            case 'Tamamlandı': return '#0077D4';
            case 'İptal Edildi': return '#ff4b4b';
            default: return '#666';
        }
    };

    return (
        <div className="cs_admin_dashboard">
            {/* Stats Grid */}
            <div className="row g-4 mb-5">
                {stats.map((stat, index) => (
                    <div key={index} className="col-lg-4 col-sm-6">
                        <div className="cs_admin_card p-4 h-100" style={{
                            background: 'white',
                            borderRadius: '20px',
                            border: '1px solid rgba(0,0,0,0.05)',
                            boxShadow: '0 4px 20px rgba(0,0,0,0.02)',
                            transition: 'transform 0.3s ease'
                        }}>
                            <div className="d-flex justify-content-between align-items-start mb-3">
                                <div className="cs_admin_card_icon cs_center" style={{
                                    width: '50px',
                                    height: '50px',
                                    borderRadius: '12px',
                                    backgroundColor: `${stat.color}10`,
                                    color: stat.color
                                }}>
                                    <i className={`fa-solid ${stat.icon} cs_fs_24`}></i>
                                </div>
                                <span className="cs_fs_14 cs_semibold" style={{ color: stat.grow.startsWith('+') ? '#27ae60' : '#ff4b4b' }}>
                                    {stat.grow} <i className={`fa-solid ${stat.grow.startsWith('+') ? 'fa-arrow-up' : 'fa-arrow-down'} ms-1`}></i>
                                </span>
                            </div>
                            <h3 className="cs_fs_16 text-muted mb-1">{stat.label}</h3>
                            <div className="cs_fs_32 cs_bold">{stat.value}</div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="row g-4">
                {/* Recent Appointments */}
                <div className="col-lg-8">
                    <div className="cs_admin_card p-4" style={{
                        background: 'white',
                        borderRadius: '20px',
                        border: '1px solid rgba(0,0,0,0.05)',
                    }}>
                        <div className="d-flex justify-content-between align-items-center mb-4">
                            <h2 className="cs_fs_22 cs_bold mb-0">Son Randevular</h2>
                            <Link href="/admin/randevular" className="cs_accent_color cs_semibold cs_fs_14 p-0 text-decoration-none">Tümünü Gör</Link>
                        </div>
                        <div className="table-responsive">
                            <table className="table table-borderless align-middle mb-0">
                                <thead>
                                    <tr className="border-bottom" style={{ borderColor: 'rgba(0,0,0,0.05)' }}>
                                        <th className="cs_fs_14 text-muted p-3">Hasta Adı</th>
                                        <th className="cs_fs_14 text-muted p-3">Hizmet</th>
                                        <th className="cs_fs_14 text-muted p-3">Saat</th>
                                        <th className="cs_fs_14 text-muted p-3">Durum</th>
                                        <th className="cs_fs_14 text-muted p-3">İşlem</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {recentAppointments.length > 0 ? (
                                        recentAppointments.map((app) => (
                                            <tr key={app.id} className="border-bottom" style={{ borderColor: 'rgba(0,0,0,0.02)' }}>
                                                <td className="p-3">
                                                    <div className="d-flex align-items-center gap-3">
                                                        <div className="cs_center cs_heading_color cs_fs_14 cs_bold" style={{ width: '35px', height: '35px', borderRadius: '50%', background: '#f0f4f8' }}>
                                                            {app.name.split(' ').map(n => n[0]).join('')}
                                                        </div>
                                                        <span className="cs_fs_15 cs_semibold">{app.name}</span>
                                                    </div>
                                                </td>
                                                <td className="p-3 cs_fs_15">{app.department}</td>
                                                <td className="p-3 cs_fs_15">{app.time}</td>
                                                <td className="p-3">
                                                    <span className="cs_fs_12 cs_bold px-3 py-1 rounded-pill" style={{
                                                        backgroundColor: `${getStatusColor(app.status)}15`,
                                                        color: getStatusColor(app.status)
                                                    }}>
                                                        {app.status}
                                                    </span>
                                                </td>
                                                <td className="p-3">
                                                    <button className="btn btn-light cs_center" style={{ width: '32px', height: '32px', borderRadius: '8px' }}>
                                                        <i className="fa-solid fa-ellipsis-vertical text-muted"></i>
                                                    </button>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan={5} className="text-center p-4 text-muted">Son randevu bulunmuyor.</td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="col-lg-4">
                    <div className="cs_admin_card p-4" style={{
                        background: 'white',
                        borderRadius: '20px',
                        border: '1px solid rgba(0,0,0,0.05)',
                    }}>
                        <h2 className="cs_fs_22 cs_bold mb-4">Hızlı İşlemler</h2>
                        <div className="d-grid gap-3">
                            <button
                                onClick={() => setShowAddModal(true)}
                                className="btn cs_accent_bg text-white cs_radius_12 p-3 cs_bold d-flex align-items-center justify-content-center gap-2 border-0 shadow-sm" style={{ background: '#0077D4' }}
                            >
                                <i className="fa-solid fa-plus"></i> Yeni Randevu Ekle
                            </button>
                            <button
                                onClick={downloadExcell}
                                className="btn btn-light cs_radius_12 p-3 cs_bold d-flex align-items-center justify-content-center gap-2 border-0" style={{ background: '#f0f4f8' }}
                            >
                                <i className="fa-solid fa-file-export cs_accent_color"></i> Rapor İndir (Excel)
                            </button>
                            <button className="btn btn-light cs_radius_12 p-3 cs_bold d-flex align-items-center justify-content-center gap-2 border-0" style={{ background: '#f0f4f8' }}>
                                <i className="fa-solid fa-bullhorn cs_accent_color"></i> Bildiri Yayınla
                            </button>
                            <Link href="/admin/iletisim" className="btn btn-light cs_radius_12 p-3 cs_bold d-flex align-items-center justify-content-center gap-2 border-0 text-decoration-none text-dark" style={{ background: '#f0f4f8' }}>
                                <i className="fa-solid fa-message cs_accent_color"></i> Gelen Mesajları Oku
                            </Link>
                            <Link href="/admin/ayarlar" className="btn btn-light cs_radius_12 p-3 cs_bold d-flex align-items-center justify-content-center gap-2 border-0 text-decoration-none text-dark" style={{ background: '#f0f4f8' }}>
                                <i className="fa-solid fa-language cs_accent_color"></i> Dil Ayarlarını Düzenle
                            </Link>
                        </div>

                        <div className="cs_height_30"></div>

                        <div className="p-4 cs_radius_12" style={{ background: 'linear-gradient(135deg, #0077D4 0%, #00a8ff 100%)', color: 'white' }}>
                            <h3 className="cs_fs_18 cs_bold mb-2">Destek Hattı</h3>
                            <p className="cs_fs_14 opacity-75 mb-3">Herhangi bir sorun yaşarsanız teknik ekibimizle iletişime geçin.</p>
                            <button className="btn btn-light text-primary cs_radius_50 cs_fs_14 cs_bold px-4">Yardım Al</button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Add Appointment Modal */}
            {showAddModal && (
                <div className="cs_modal_overlay position-fixed w-100 h-100 top-0 start-0 d-flex align-items-center justify-content-center" style={{ background: 'rgba(0,0,0,0.5)', zIndex: 1100 }}>
                    <div className="cs_modal_card bg-white cs_radius_25 shadow-lg overflow-hidden" style={{ width: '500px', maxWidth: '90%' }}>
                        <div className="cs_modal_header p-4 d-flex justify-content-between align-items-center text-white" style={{ background: '#0077D4' }}>
                            <h3 className="cs_fs_20 cs_bold mb-0">Yeni Randevu Ekle</h3>
                            <button onClick={() => setShowAddModal(false)} className="btn-close btn-close-white shadow-none"></button>
                        </div>
                        <form onSubmit={handleAddAppointment}>
                            <div className="cs_modal_body p-4" style={{ maxHeight: '70vh', overflowY: 'auto' }}>
                                <div className="mb-3">
                                    <label className="form-label cs_fs_14 cs_semibold">Hasta Adı Soyadı</label>
                                    <input
                                        type="text"
                                        className="form-control cs_radius_10 p-3"
                                        required
                                        value={newAppData.name}
                                        onChange={(e) => setNewAppData({ ...newAppData, name: e.target.value })}
                                    />
                                </div>
                                <div className="mb-3">
                                    <label className="form-label cs_fs_14 cs_semibold">Telefon Numarası</label>
                                    <input
                                        type="text"
                                        className="form-control cs_radius_10 p-3"
                                        required
                                        value={newAppData.phone}
                                        onChange={(e) => setNewAppData({ ...newAppData, phone: e.target.value })}
                                    />
                                </div>
                                <div className="row">
                                    <div className="col-md-6 mb-3">
                                        <label className="form-label cs_fs_14 cs_semibold">Branş / Bölüm</label>
                                        <select
                                            className="form-select cs_radius_10 p-3"
                                            required
                                            value={newAppData.department}
                                            onChange={(e) => setNewAppData({ ...newAppData, department: e.target.value })}
                                        >
                                            <option value="">Seçiniz</option>
                                            <option value="Bel ve Boyun Fıtığı">Bel ve Boyun Fıtığı</option>
                                            <option value="Beyin Tümörleri">Beyin Tümörleri</option>
                                            <option value="Omurga Hastalıkları">Omurga Hastalıkları</option>
                                            <option value="Katarakt">Katarakt</option>
                                            <option value="Lazer">Lazer</option>
                                        </select>
                                    </div>
                                    <div className="col-md-6 mb-3">
                                        <label className="form-label cs_fs_14 cs_semibold">Tarih</label>
                                        <input
                                            type="date"
                                            className="form-control cs_radius_10 p-3"
                                            required
                                            value={newAppData.date}
                                            onChange={(e) => setNewAppData({ ...newAppData, date: e.target.value })}
                                        />
                                    </div>
                                </div>
                                <div className="mb-3">
                                    <label className="form-label cs_fs_14 cs_semibold">Saat</label>
                                    <input
                                        type="time"
                                        className="form-control cs_radius_10 p-3"
                                        required
                                        value={newAppData.time}
                                        onChange={(e) => setNewAppData({ ...newAppData, time: e.target.value })}
                                    />
                                </div>
                                <div className="mb-0">
                                    <label className="form-label cs_fs_14 cs_semibold">Mesaj / Not</label>
                                    <textarea
                                        className="form-control cs_radius_10 p-3"
                                        rows={3}
                                        value={newAppData.message}
                                        onChange={(e) => setNewAppData({ ...newAppData, message: e.target.value })}
                                    ></textarea>
                                </div>
                            </div>
                            <div className="cs_modal_footer p-4 bg-light text-end">
                                <button type="button" onClick={() => setShowAddModal(false)} className="btn btn-light px-4 cs_radius_15 me-2 cs_bold">İptal</button>
                                <button type="submit" className="btn cs_accent_bg text-white px-4 cs_radius_15 cs_bold" style={{ background: '#0077D4' }}>Randevu Oluştur</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
