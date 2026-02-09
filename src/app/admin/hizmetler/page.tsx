"use client";

import { useState } from "react";
import { useServices } from "@/contexts/ServiceContext";
import { Service } from "@/types/service";
import Link from "next/link";

export default function AdminServicesPage() {
    const { services, deleteService } = useServices();
    const [activeMenu, setActiveMenu] = useState<string | null>(null);

    const handleDelete = (id: string, title: string) => {
        if (confirm(`"${title}" isimli hizmeti silmek istediğinize emin misiniz?`)) {
            deleteService(id);
        }
        setActiveMenu(null);
    };

    return (
        <div className="cs_admin_services" onClick={() => setActiveMenu(null)}>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2 className="cs_fs_28 cs_bold mb-0">Hizmet & Makale Yönetimi</h2>
                <Link
                    href="/admin/hizmetler/yeni"
                    className="btn cs_accent_bg text-white cs_radius_12 px-4 py-2 cs_bold d-flex align-items-center gap-2 border-0 shadow-sm"
                    style={{ background: '#0077D4' }}
                    onClick={(e) => e.stopPropagation()}
                >
                    <i className="fa-solid fa-plus"></i> Yeni Ekle
                </Link>
            </div>

            <div className="row g-4">
                {services.length > 0 ? services.map((service) => (
                    <div key={service.id} className="col-lg-4 col-md-6">
                        <div className="cs_admin_card h-100 overflow-hidden shadow-sm" style={{ background: 'white', borderRadius: '20px', border: '1px solid rgba(0,0,0,0.05)', position: 'relative' }}>
                            {service.image && (
                                <div className="cs_card_img_wrapper" style={{ height: '180px', overflow: 'hidden', position: 'relative' }}>
                                    <img src={service.image} alt={service.title} className="w-100 h-100 object-fit-cover" />
                                    <div className="position-absolute top-0 start-0 m-3">
                                        <span className="badge bg-white text-primary shadow-sm cs_radius_5 px-3 py-2">{service.category || 'Genel'}</span>
                                    </div>
                                </div>
                            )}
                            <div className="p-4">
                                <div className="d-flex justify-content-between align-items-start mb-2">
                                    <div className="d-flex align-items-center gap-2">
                                        <i className={`fa-solid ${service.icon || 'fa-stethoscope'} cs_accent_color`}></i>
                                        <span className="cs_fs_12 text-muted uppercase cs_medium" style={{ letterSpacing: '1px' }}>{service.slug}</span>
                                    </div>
                                    <div className="cs_action_dropdown_wrapper" style={{ position: 'relative' }}>
                                        <button
                                            className="btn btn-light cs_center p-0"
                                            style={{ width: '32px', height: '32px', borderRadius: '8px' }}
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                setActiveMenu(activeMenu === service.id ? null : service.id);
                                            }}
                                        >
                                            <i className="fa-solid fa-ellipsis text-muted"></i>
                                        </button>

                                        {activeMenu === service.id && (
                                            <div className="cs_action_menu shadow-lg border-0 cs_radius_12 p-2 bg-white" style={{
                                                position: 'absolute',
                                                top: '100%',
                                                right: 0,
                                                zIndex: 100,
                                                minWidth: '150px',
                                                marginTop: '5px'
                                            }}>
                                                <Link href={`/admin/hizmetler/${service.id}`} className="dropdown-item cs_fs_14 py-2 rounded-2 border-0 bg-transparent w-100 text-start hover_bg_light text-decoration-none">
                                                    <i className="fa-solid fa-pen-to-square me-2 text-primary"></i> Düzenle
                                                </Link>
                                                <hr className="my-1 opacity-50" />
                                                <button onClick={() => handleDelete(service.id, service.title)} className="dropdown-item cs_fs_14 py-2 text-danger rounded-2 border-0 bg-transparent w-100 text-start hover_bg_light">
                                                    <i className="fa-solid fa-trash me-2"></i> Sil
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                </div>
                                <h3 className="cs_fs_20 cs_bold mb-2 text-truncate" title={service.title}>{service.title}</h3>
                                <p className="cs_fs_14 text-muted mb-4 line-clamp-2" style={{ minHeight: '42px' }}>{service.description}</p>
                                <div className="d-flex align-items-center justify-content-between pt-3 border-top" style={{ borderColor: 'rgba(0,0,0,0.05)' }}>
                                    <div className="d-flex align-items-center gap-2">
                                        <div className="bg-light cs_radius_50 cs_center cs_fs_10 cs_bold" style={{ width: '24px', height: '24px' }}>
                                            {service.author?.split(' ').map(n => n[0]).join('').toUpperCase() || 'YZ'}
                                        </div>
                                        <span className="cs_fs_12 text-muted">{service.author || 'Yazar'}</span>
                                    </div>
                                    <a href={`/hizmetler/${service.slug}`} target="_blank" className="cs_fs_12 cs_accent_color cs_semibold text-decoration-none">İncele <i className="fa-solid fa-arrow-right ms-1"></i></a>
                                </div>
                            </div>
                        </div>
                    </div>
                )) : (
                    <div className="col-12 text-center p-5">
                        <div className="bg-white p-5 rounded-4 border border-dashed">
                            <i className="fa-solid fa-folder-open cs_fs_48 text-muted mb-3"></i>
                            <h4 className="text-muted">Henüz hiç hizmet eklenmemiş.</h4>
                            <Link href="/admin/hizmetler/yeni" className="cs_accent_color cs_semibold mt-2 d-inline-block text-decoration-none">Hemen ilk hizmetini ekle →</Link>
                        </div>
                    </div>
                )}
            </div>

            <style jsx>{`
                .line-clamp-2 {
                    display: -webkit-box;
                    -webkit-line-clamp: 2;
                    -webkit-box-orient: vertical;
                    overflow: hidden;
                }
                .cs_radius_5 { border-radius: 5px; }
            `}</style>
        </div>
    );
}
