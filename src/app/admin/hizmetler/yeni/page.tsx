"use client";

import { useState } from "react";
import { useServices } from "@/contexts/ServiceContext";
import { useMenu } from "@/contexts/MenuContext";
import { useRouter } from "next/navigation";
import Link from "next/link";
import TiptapEditor from "@/components/TiptapEditor";
import MediaModal from "@/components/admin/MediaModal";
import { Service } from "@/types/service";

type TabType = 'tr' | 'en' | 'ru' | 'de' | 'ar';

export default function NewServicePage() {
    const { addService } = useServices();
    const { addMenuItem } = useMenu();
    const router = useRouter();

    const [activeTab, setActiveTab] = useState<TabType>('tr');
    const [isMediaModalOpen, setIsMediaModalOpen] = useState(false);
    const [isSaving, setIsSaving] = useState(false);

    const [formData, setFormData] = useState<any>({
        title: '',
        slug: '',
        description: '',
        content: '',
        icon: 'fa-stethoscope',
        category: 'Genel',
        author: 'Dr. Ayşe Yılmaz',
        readingTime: '5 dk',
        tags: [],
        image: '',
        metaTitle: '',
        metaDescription: '',
        addToMenu: false,
        translations: {
            en: { title: '', description: '', content: '', metaTitle: '', metaDescription: '' },
            ru: { title: '', description: '', content: '', metaTitle: '', metaDescription: '' },
            de: { title: '', description: '', content: '', metaTitle: '', metaDescription: '' },
            ar: { title: '', description: '', content: '', metaTitle: '', metaDescription: '' }
        }
    });

    const updateBaseField = (field: string, value: any) => {
        setFormData({ ...formData, [field]: value });
    };

    const updateTranslationField = (lang: TabType, field: string, value: string) => {
        if (lang === 'tr') {
            setFormData({ ...formData, [field]: value });
            return;
        }

        const translations = { ...formData.translations };
        translations[lang][field] = value;
        setFormData({ ...formData, translations });
    };

    const getFieldValue = (lang: TabType, field: string) => {
        if (lang === 'tr') return formData[field] || '';
        return formData.translations[lang][field] || '';
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.title) {
            alert("Lütfen en azından Türkçe başlığı doldurun.");
            return;
        }

        setIsSaving(true);
        addService(formData);

        if (formData.addToMenu) {
            addMenuItem({
                label: formData.title,
                href: `/hizmetler/${formData.slug}`,
                parentId: null,
                order: 99,
                translations: {
                    en: { label: formData.translations.en.title || formData.title },
                    ru: { label: formData.translations.ru.title || formData.title },
                    de: { label: formData.translations.de.title || formData.title },
                    ar: { label: formData.translations.ar.title || formData.title }
                }
            });
        }

        setTimeout(() => {
            setIsSaving(false);
            router.push('/admin/hizmetler');
        }, 500);
    };

    const languages: { code: TabType; label: string; flag: string }[] = [
        { code: 'tr', label: 'Türkçe', flag: '🇹🇷' },
        { code: 'en', label: 'English', flag: '🇺🇸' },
        { code: 'ru', label: 'Русский', flag: '🇷🇺' },
        { code: 'de', label: 'Deutsch', flag: '🇩🇪' },
        { code: 'ar', label: 'العربية', flag: '🇸🇦' },
    ];

    return (
        <div className="cs_admin_new_service">
            {/* Header */}
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div className="d-flex align-items-center gap-3">
                    <Link href="/admin/hizmetler" className="btn btn-light cs_radius_10 p-2">
                        <i className="fa-solid fa-arrow-left"></i>
                    </Link>
                    <h2 className="cs_fs_28 cs_bold mb-0">Yeni Hizmet Oluştur</h2>
                </div>
                <div className="d-flex gap-3">
                    <button
                        onClick={() => router.push('/admin/hizmetler')}
                        className="btn btn-light cs_radius_12 px-4 py-2 cs_bold border"
                    >
                        İptal
                    </button>
                    <button
                        onClick={handleSubmit}
                        disabled={isSaving}
                        className="btn cs_accent_bg text-white cs_radius_12 px-5 py-2 cs_bold border-0 shadow-sm"
                        style={{ background: '#0077D4' }}
                    >
                        {isSaving ? 'Oluşturuluyor...' : 'Yayına Al'}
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
                                    type="button"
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
                                <label className="cs_fs_14 cs_medium mb-2">Hizmet Başlığı ({activeTab.toUpperCase()})</label>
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
                                <label className="cs_fs_14 cs_bold mb-2">Detaylı Makale İçeriği ({activeTab.toUpperCase()})</label>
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
                        </div>
                    </div>
                </div>

                {/* Right Side: General Settings */}
                <div className="col-lg-4">
                    <div className="cs_admin_card p-4 mb-4" style={{ background: 'white', borderRadius: '20px', border: '1px solid rgba(0,0,0,0.05)' }}>
                        <h3 className="cs_fs_20 cs_bold mb-4">Ortak Ayarlar</h3>

                        <div className="mb-4">
                            <label className="cs_fs_14 cs_medium mb-2">Öne Çıkan Görsel</label>
                            <div
                                className="cs_image_preview border rounded-4 d-flex align-items-center justify-content-center position-relative overflow-hidden mb-2"
                                style={{ height: '200px', background: '#f8fafc', cursor: 'pointer', borderStyle: 'dashed !important' }}
                                onClick={() => setIsMediaModalOpen(true)}
                            >
                                {formData.image ? (
                                    <>
                                        <img src={formData.image} className="w-100 h-100 object-fit-cover" alt="Service" />
                                        <div className="position-absolute top-0 end-0 m-2">
                                            <button
                                                className="btn btn-danger btn-sm rounded-circle"
                                                type="button"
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
                                value={formData.slug}
                                onChange={(e) => updateBaseField('slug', e.target.value)}
                                placeholder="katarakt-cerrahisi"
                            />
                        </div>

                        <div className="mb-4">
                            <label className="cs_fs_14 cs_medium mb-2">Kategori</label>
                            <input
                                type="text"
                                className="form-control cs_radius_10 p-3"
                                value={formData.category}
                                onChange={(e) => updateBaseField('category', e.target.value)}
                            />
                        </div>

                        <div className="mb-4">
                            <label className="cs_fs_14 cs_medium mb-2">İkon</label>
                            <input
                                type="text"
                                className="form-control cs_radius_10 p-3"
                                value={formData.icon}
                                onChange={(e) => updateBaseField('icon', e.target.value)}
                            />
                        </div>

                        <div className="mb-0 d-flex align-items-center gap-2">
                            <input
                                type="checkbox"
                                id="addToMenu"
                                className="form-check-input"
                                checked={formData.addToMenu}
                                onChange={(e) => updateBaseField('addToMenu', e.target.checked)}
                            />
                            <label htmlFor="addToMenu" className="cs_fs_14 cs_medium mb-0" style={{ cursor: 'pointer' }}>
                                Navigasyona (Menüye) Ekle?
                            </label>
                        </div>
                    </div>

                    <div className="cs_admin_card p-4" style={{ background: '#f8fafc', borderRadius: '20px', border: '1px solid rgba(0,0,0,0.05)' }}>
                        <div className="d-flex align-items-center gap-2 mb-3">
                            <i className="fa-solid fa-lightbulb cs_accent_color"></i>
                            <h4 className="cs_fs_16 cs_bold mb-0">İpucu</h4>
                        </div>
                        <p className="cs_fs_13 text-muted mb-0">
                            Türkçe dışındaki diller için içerik girilmezse, o dillerde bu hizmet görüntülenmeyecek veya varsayılan dil kullanılacaktır.
                        </p>
                    </div>
                </div>
            </div>

            <MediaModal
                isOpen={isMediaModalOpen}
                onClose={() => setIsMediaModalOpen(false)}
                onSelect={(url) => updateBaseField('image', url)}
            />
        </div>
    );
}
