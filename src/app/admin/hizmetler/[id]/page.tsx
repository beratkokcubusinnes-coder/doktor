"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useServices } from "@/contexts/ServiceContext";
import { Service } from "@/types/service";
import Link from "next/link";
import TiptapEditor from "@/components/TiptapEditor";
import MediaModal from "@/components/admin/MediaModal";

type TabType = 'tr' | 'en' | 'ru' | 'de' | 'ar';

export default function EditServicePage() {
    const { id } = useParams();
    const router = useRouter();
    const { services, updateService } = useServices();
    const [service, setService] = useState<Service | null>(null);
    const [activeTab, setActiveTab] = useState<TabType>('tr');
    const [isMediaModalOpen, setIsMediaModalOpen] = useState(false);
    const [isSaving, setIsSaving] = useState(false);

    useEffect(() => {
        const foundService = services.find(s => s.id === id);
        if (foundService) {
            setService({ ...foundService });
        }
    }, [id, services]);

    if (!service) {
        return (
            <div className="container p-5 text-center">
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Yükleniyor...</span>
                </div>
            </div>
        );
    }

    const handleSave = () => {
        setIsSaving(true);
        updateService(service.id, service);
        setTimeout(() => {
            setIsSaving(false);
            router.push('/admin/hizmetler');
        }, 500);
    };

    const updateBaseField = (field: keyof Service, value: any) => {
        setService({ ...service, [field]: value });
    };

    const updateTranslationField = (lang: TabType, field: string, value: string) => {
        if (lang === 'tr') {
            setService({ ...service, [field]: value });
            return;
        }

        const translations = { ...(service.translations || {}) };
        if (!translations[lang as 'en' | 'ru' | 'de' | 'ar']) {
            translations[lang as 'en' | 'ru' | 'de' | 'ar'] = {};
        }
        (translations[lang as 'en' | 'ru' | 'de' | 'ar'] as any)[field] = value;
        setService({ ...service, translations });
    };

    const getFieldValue = (lang: TabType, field: string) => {
        if (lang === 'tr') return (service as any)[field] || '';
        return (service.translations?.[lang as 'en' | 'ru' | 'de' | 'ar'] as any)?.[field] || '';
    };

    const languages: { code: TabType; label: string; flag: string }[] = [
        { code: 'tr', label: 'Türkçe', flag: '🇹🇷' },
        { code: 'en', label: 'English', flag: '🇺🇸' },
        { code: 'ru', label: 'Русский', flag: '🇷🇺' },
        { code: 'de', label: 'Deutsch', flag: '🇩🇪' },
        { code: 'ar', label: 'العربية', flag: '🇸🇦' },
    ];

    return (
        <div className="cs_admin_edit_service">
            {/* Header */}
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div className="d-flex align-items-center gap-3">
                    <Link href="/admin/hizmetler" className="btn btn-light cs_radius_10 p-2">
                        <i className="fa-solid fa-arrow-left"></i>
                    </Link>
                    <h2 className="cs_fs_28 cs_bold mb-0">Hizmeti Düzenle</h2>
                </div>
                <div className="d-flex gap-3">
                    <button
                        onClick={() => router.push('/admin/hizmetler')}
                        className="btn btn-light cs_radius_12 px-4 py-2 cs_bold border"
                    >
                        İptal
                    </button>
                    <button
                        onClick={handleSave}
                        disabled={isSaving}
                        className="btn cs_accent_bg text-white cs_radius_12 px-5 py-2 cs_bold border-0 shadow-sm"
                        style={{ background: '#0077D4' }}
                    >
                        {isSaving ? 'Kaydediliyor...' : 'Kaydet'}
                    </button>
                </div>
            </div>

            <div className="row g-4">
                {/* Left Side: Content & Multi-language */}
                <div className="col-lg-8">
                    <div className="cs_admin_card p-0 mb-4" style={{ background: 'white', borderRadius: '20px', border: '1px solid rgba(0,0,0,0.05)', overflow: 'hidden' }}>
                        {/* Tab Headers */}
                        <div className="d-flex bg-light border-bottom">
                            {languages.map((lang) => (
                                <button
                                    key={lang.code}
                                    onClick={() => setActiveTab(lang.code)}
                                    className={`px-4 py-3 border-0 transition-all cs_fs_14 cs_medium ${activeTab === lang.code ? 'bg-white cs_accent_color border-bottom border-primary border-3' : 'text-muted bg-light'}`}
                                    style={{ borderBottom: activeTab === lang.code ? '3px solid #0077D4 !important' : 'none' }}
                                >
                                    <span className="me-2">{lang.flag}</span> {lang.label}
                                </button>
                            ))}
                        </div>

                        {/* Tab Content */}
                        <div className="p-4">
                            <div className="mb-4">
                                <label className="cs_fs_14 cs_medium mb-2">Başlık ({activeTab.toUpperCase()})</label>
                                <input
                                    type="text"
                                    className="form-control cs_radius_10 p-3"
                                    value={getFieldValue(activeTab, 'title')}
                                    onChange={(e) => updateTranslationField(activeTab, 'title', e.target.value)}
                                    placeholder={`${activeTab.toUpperCase()} başlık yazın...`}
                                />
                            </div>

                            <div className="mb-4">
                                <label className="cs_fs_14 cs_medium mb-2">Kısa Açıklama ({activeTab.toUpperCase()})</label>
                                <textarea
                                    rows={3}
                                    className="form-control cs_radius_10 p-3"
                                    value={getFieldValue(activeTab, 'description')}
                                    onChange={(e) => updateTranslationField(activeTab, 'description', e.target.value)}
                                    placeholder={`${activeTab.toUpperCase()} kısa açıklama...`}
                                />
                            </div>

                            <div className="mb-4">
                                <label className="cs_fs_14 cs_bold mb-2">Makale İçeriği ({activeTab.toUpperCase()})</label>
                                <div className="border rounded-4 overflow-hidden">
                                    <TiptapEditor
                                        content={getFieldValue(activeTab, 'content')}
                                        onChange={(content) => updateTranslationField(activeTab, 'content', content)}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* SEO Section (Localized) */}
                    <div className="cs_admin_card p-4 mb-4" style={{ background: 'white', borderRadius: '20px', border: '1px solid rgba(0,0,0,0.05)' }}>
                        <div className="d-flex align-items-center gap-2 mb-4">
                            <i className="fa-solid fa-search cs_accent_color"></i>
                            <h3 className="cs_fs_20 cs_bold mb-0">SEO Ayarları ({activeTab.toUpperCase()})</h3>
                        </div>
                        <div className="mb-4">
                            <label className="cs_fs_14 cs_medium mb-2">Meta Title</label>
                            <input
                                type="text"
                                className="form-control cs_radius_10 p-3"
                                value={getFieldValue(activeTab, 'metaTitle')}
                                onChange={(e) => updateTranslationField(activeTab, 'metaTitle', e.target.value)}
                                placeholder="Arama motoru başlığı..."
                            />
                            <small className="text-muted mt-1 d-block">Önerilen: 60 karakter</small>
                        </div>
                        <div className="mb-0">
                            <label className="cs_fs_14 cs_medium mb-2">Meta Description</label>
                            <textarea
                                rows={3}
                                className="form-control cs_radius_10 p-3"
                                value={getFieldValue(activeTab, 'metaDescription')}
                                onChange={(e) => updateTranslationField(activeTab, 'metaDescription', e.target.value)}
                                placeholder="Arama motoru açıklaması..."
                            />
                            <small className="text-muted mt-1 d-block">Önerilen: 160 karakter</small>
                        </div>
                    </div>
                </div>

                {/* Right Side: General Settings */}
                <div className="col-lg-4">
                    <div className="cs_admin_card p-4 mb-4" style={{ background: 'white', borderRadius: '20px', border: '1px solid rgba(0,0,0,0.05)' }}>
                        <h3 className="cs_fs_20 cs_bold mb-4">Genel Ayarlar</h3>

                        <div className="mb-4">
                            <label className="cs_fs_14 cs_medium mb-2">Öne Çıkan Görsel</label>
                            <div
                                className="cs_image_preview border rounded-4 d-flex align-items-center justify-content-center position-relative overflow-hidden mb-2"
                                style={{ height: '200px', background: '#f8fafc', cursor: 'pointer', borderStyle: 'dashed !important' }}
                                onClick={() => setIsMediaModalOpen(true)}
                            >
                                {service.image ? (
                                    <>
                                        <img src={service.image} className="w-100 h-100 object-fit-cover" alt="Service" />
                                        <div className="position-absolute top-0 end-0 m-2">
                                            <button
                                                className="btn btn-danger btn-sm rounded-circle"
                                                onClick={(e) => { e.stopPropagation(); updateBaseField('image', ''); }}
                                            >
                                                <i className="fa-solid fa-times"></i>
                                            </button>
                                        </div>
                                    </>
                                ) : (
                                    <div className="text-center text-muted">
                                        <i className="fa-solid fa-image cs_fs_40 mb-2"></i>
                                        <div className="cs_fs_12">Görsel Seç</div>
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="mb-4">
                            <label className="cs_fs_14 cs_medium mb-2">Slug (URL Uzantısı)</label>
                            <input
                                type="text"
                                className="form-control cs_radius_10 p-3"
                                value={service.slug}
                                onChange={(e) => updateBaseField('slug', e.target.value)}
                            />
                        </div>

                        <div className="mb-4">
                            <label className="cs_fs_14 cs_medium mb-2">İkon</label>
                            <div className="input-group">
                                <span className="input-group-text bg-light cs_radius_left_10"><i className={`fa-solid ${service.icon || 'fa-stethoscope'}`}></i></span>
                                <input
                                    type="text"
                                    className="form-control cs_radius_right_10 p-3"
                                    value={service.icon || ''}
                                    onChange={(e) => updateBaseField('icon', e.target.value)}
                                />
                            </div>
                        </div>

                        <div className="mb-4">
                            <label className="cs_fs_14 cs_medium mb-2">Kategori</label>
                            <input
                                type="text"
                                className="form-control cs_radius_10 p-3"
                                value={service.category || ''}
                                onChange={(e) => updateBaseField('category', e.target.value)}
                            />
                        </div>

                        <div className="row g-3">
                            <div className="col-6">
                                <label className="cs_fs_14 cs_medium mb-2">Okuma Süresi</label>
                                <input
                                    type="text"
                                    className="form-control cs_radius_10 p-3"
                                    value={service.readingTime || ''}
                                    onChange={(e) => updateBaseField('readingTime', e.target.value)}
                                />
                            </div>
                            <div className="col-6">
                                <label className="cs_fs_14 cs_medium mb-2">Durum</label>
                                <select className="form-select cs_radius_10 p-3 h-100">
                                    <option value="active">Yayında</option>
                                    <option value="draft">Taslak</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    <div className="cs_admin_card p-4" style={{ background: '#f8fafc', borderRadius: '20px', border: '1px solid rgba(0,0,0,0.05)' }}>
                        <div className="d-flex align-items-center gap-2 mb-3">
                            <i className="fa-solid fa-info-circle cs_accent_color"></i>
                            <h4 className="cs_fs_16 cs_bold mb-0">Bilgi</h4>
                        </div>
                        <p className="cs_fs_13 text-muted mb-0">
                            Bu hizmet en son <b>{new Date(service.updatedAt).toLocaleString('tr-TR')}</b> tarihinde güncellendi.
                            Görsel ve genel ayarlar tüm diller için ortaktır.
                        </p>
                    </div>
                </div>
            </div>

            <MediaModal
                isOpen={isMediaModalOpen}
                onClose={() => setIsMediaModalOpen(false)}
                onSelect={(url) => updateBaseField('image', url)}
            />

            <style jsx global>{`
                .cs_accent_color { color: #0077D4 !important; }
                .form-control:focus, .form-select:focus {
                    border-color: #0077D4;
                    box-shadow: 0 0 10px rgba(0, 119, 212, 0.1);
                }
            `}</style>
        </div>
    );
}
