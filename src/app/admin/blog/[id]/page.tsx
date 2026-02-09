"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useBlog } from "@/contexts/BlogContext";
import { BlogPost } from "@/types/blog";
import Link from "next/link";
import TiptapEditor from "@/components/TiptapEditor";
import MediaModal from "@/components/admin/MediaModal";

type TabType = 'tr' | 'en' | 'ru' | 'de' | 'ar';

export default function EditBlogPostPage() {
    const { id } = useParams();
    const router = useRouter();
    const { posts, updatePost, categories } = useBlog();
    const [post, setPost] = useState<BlogPost | null>(null);
    const [activeTab, setActiveTab] = useState<TabType>('tr');
    const [isMediaModalOpen, setIsMediaModalOpen] = useState(false);
    const [isSaving, setIsSaving] = useState(false);

    useEffect(() => {
        const foundPost = posts.find(p => p.id === id);
        if (foundPost) {
            setPost({ ...foundPost });
        }
    }, [id, posts]);

    if (!post) {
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
        updatePost(post.id, post);
        setTimeout(() => {
            setIsSaving(false);
            router.push('/admin/blog');
        }, 500);
    };

    const updateBaseField = (field: keyof BlogPost, value: any) => {
        setPost({ ...post, [field]: value });
    };

    const updateTranslationField = (lang: TabType, field: string, value: string) => {
        if (lang === 'tr') {
            setPost({ ...post, [field]: value });
            return;
        }

        const translations = { ...(post.translations || {}) };
        if (!translations[lang as 'en' | 'ru' | 'de' | 'ar']) {
            translations[lang as 'en' | 'ru' | 'de' | 'ar'] = {};
        }
        (translations[lang as 'en' | 'ru' | 'de' | 'ar'] as any)[field] = value;
        setPost({ ...post, translations });
    };

    const getFieldValue = (lang: TabType, field: string) => {
        if (lang === 'tr') return (post as any)[field] || '';
        return (post.translations?.[lang as 'en' | 'ru' | 'de' | 'ar'] as any)?.[field] || '';
    };

    const languages: { code: TabType; label: string; flag: string }[] = [
        { code: 'tr', label: 'Türkçe', flag: '🇹🇷' },
        { code: 'en', label: 'English', flag: '🇺🇸' },
        { code: 'ru', label: 'Русский', flag: '🇷🇺' },
        { code: 'de', label: 'Deutsch', flag: '🇩🇪' },
        { code: 'ar', label: 'العربية', flag: '🇸🇦' },
    ];

    return (
        <div className="cs_admin_edit_blog">
            {/* Header */}
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div className="d-flex align-items-center gap-3">
                    <Link href="/admin/blog" className="btn btn-light cs_radius_10 p-2">
                        <i className="fa-solid fa-arrow-left"></i>
                    </Link>
                    <h2 className="cs_fs_28 cs_bold mb-0">Blog Yazısını Düzenle</h2>
                </div>
                <div className="d-flex gap-3">
                    <button
                        onClick={() => router.push('/admin/blog')}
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
                                <label className="cs_fs_14 cs_medium mb-2">Yazı Başlığı ({activeTab.toUpperCase()})</label>
                                <input
                                    type="text"
                                    className="form-control cs_radius_10 p-3"
                                    value={getFieldValue(activeTab, 'title')}
                                    onChange={(e) => updateTranslationField(activeTab, 'title', e.target.value)}
                                    placeholder={`${activeTab.toUpperCase()} başlık...`}
                                />
                            </div>

                            <div className="mb-4">
                                <label className="cs_fs_14 cs_medium mb-2">Kısa Özet / Excerpt ({activeTab.toUpperCase()})</label>
                                <textarea
                                    rows={3}
                                    className="form-control cs_radius_10 p-3"
                                    value={getFieldValue(activeTab, 'excerpt')}
                                    onChange={(e) => updateTranslationField(activeTab, 'excerpt', e.target.value)}
                                    placeholder={`${activeTab.toUpperCase()} kısa özet...`}
                                />
                            </div>

                            <div className="mb-4">
                                <label className="cs_fs_14 cs_bold mb-2">Yazı İçeriği ({activeTab.toUpperCase()})</label>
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

                {/* Right Side: Sidebar Settings */}
                <div className="col-lg-4">
                    <div className="cs_admin_card p-4 mb-4" style={{ background: 'white', borderRadius: '20px', border: '1px solid rgba(0,0,0,0.05)' }}>
                        <h3 className="cs_fs_20 cs_bold mb-4">Yazı Ayarları</h3>

                        <div className="mb-4">
                            <label className="cs_fs_14 cs_medium mb-2">Kapak Görseli</label>
                            <div
                                className="cs_image_preview border rounded-4 d-flex align-items-center justify-content-center position-relative overflow-hidden mb-2"
                                style={{ height: '200px', background: '#f8fafc', cursor: 'pointer', borderStyle: 'dashed !important' }}
                                onClick={() => setIsMediaModalOpen(true)}
                            >
                                {post.image ? (
                                    <>
                                        <img src={post.image} className="w-100 h-100 object-fit-cover" alt="Post" />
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
                            <label className="cs_fs_14 cs_medium mb-2">URL (Slug)</label>
                            <input
                                type="text"
                                className="form-control cs_radius_10 p-3"
                                value={post.slug}
                                onChange={(e) => updateBaseField('slug', e.target.value)}
                            />
                        </div>

                        <div className="mb-4">
                            <label className="cs_fs_14 cs_medium mb-2">Kategori</label>
                            <select
                                className="form-select cs_radius_10 p-3"
                                value={post.category}
                                onChange={(e) => updateBaseField('category', e.target.value)}
                            >
                                {categories.map(cat => (
                                    <option key={cat.id} value={cat.name}>{cat.name}</option>
                                ))}
                            </select>
                        </div>

                        <div className="mb-4">
                            <label className="cs_fs_14 cs_medium mb-2">Yazar</label>
                            <input
                                type="text"
                                className="form-control cs_radius_10 p-3"
                                value={post.author}
                                onChange={(e) => updateBaseField('author', e.target.value)}
                            />
                        </div>

                        <div className="mb-0">
                            <label className="cs_fs_14 cs_medium mb-2">Durum</label>
                            <select
                                className="form-select cs_radius_10 p-3"
                                value={post.status}
                                onChange={(e) => updateBaseField('status', e.target.value)}
                            >
                                <option value="Taslak">Taslak</option>
                                <option value="Yayımlandı">Yayımlandı</option>
                            </select>
                        </div>
                    </div>

                    <div className="cs_admin_card p-4" style={{ background: '#f8fafc', borderRadius: '20px', border: '1px solid rgba(0,0,0,0.05)' }}>
                        <div className="d-flex align-items-center gap-2 mb-3">
                            <i className="fa-solid fa-clock cs_accent_color"></i>
                            <h4 className="cs_fs_16 cs_bold mb-0">Yayımlanma Tarihi</h4>
                        </div>
                        <input
                            type="date"
                            className="form-control cs_radius_10 p-2 mb-2"
                            value={new Date(post.date).toISOString().split('T')[0]}
                            onChange={(e) => updateBaseField('date', new Date(e.target.value).toISOString())}
                        />
                        <p className="cs_fs_12 text-muted mb-0">
                            Yazının sitede görünecek tarihini buradan değiştirebilirsiniz.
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
            `}</style>
        </div>
    );
}
