"use client";

import { useAppointments } from "../../contexts/AppointmentContext";
import { useContact } from "../../contexts/ContactContext";
import Link from "next/link";

export default function AdminDashboard() {
    const { appointments } = useAppointments();
    const { messages } = useContact();

    const stats = [
        { label: 'Toplam Randevu', value: appointments.length.toString(), grow: '+12.5%', icon: 'fa-calendar-check', color: '#0077D4' },
        { label: 'Yeni Hastalar', value: appointments.filter(a => a.status === 'Beklemede').length.toString(), grow: '+8.2%', icon: 'fa-user-plus', color: '#6222cc' },
        { label: 'Gelir', value: '₺' + (appointments.filter(a => a.status === 'Tamamlandı').length * 500).toLocaleString(), grow: '+24.3%', icon: 'fa-wallet', color: '#27ae60' },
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
                    <div key={index} className="col-lg-3 col-sm-6">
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
                            <button className="btn cs_accent_bg text-white cs_radius_12 p-3 cs_bold d-flex align-items-center justify-content-center gap-2 border-0 shadow-sm" style={{ background: '#0077D4' }}>
                                <i className="fa-solid fa-plus"></i> Yeni Randevu Ekle
                            </button>
                            <button className="btn btn-light cs_radius_12 p-3 cs_bold d-flex align-items-center justify-content-center gap-2 border-0" style={{ background: '#f0f4f8' }}>
                                <i className="fa-solid fa-file-export cs_accent_color"></i> Rapor İndir (PDF)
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
        </div>
    );
}
