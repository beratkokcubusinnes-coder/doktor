"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import { useState } from "react";
import MediaModal from "@/components/admin/MediaModal";

export default function SEOPage() {
    const { translations, saveAllTranslations } = useLanguage();
    const [editedTranslations, setEditedTranslations] = useState(translations);
    const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);
    const [isMediaModalOpen, setIsMediaModalOpen] = useState(false);
    const [activeMediaTarget, setActiveMediaTarget] = useState<{ lang: string, key: string } | null>(null);

    const seoPages = [
        { id: 'home', name: 'Ana Sayfa', icon: 'fa-house' },
        { id: 'services', name: 'Hizmetler Sayfası', icon: 'fa-stethoscope' },
        { id: 'blog', name: 'Blog Sayfası', icon: 'fa-newspaper' },
        { id: 'about', name: 'Hakkımızda Sayfası', icon: 'fa-info-circle' },
        { id: 'contact', name: 'İletişim Sayfası', icon: 'fa-envelope' },
        { id: 'appointment', name: 'Randevu Sayfası', icon: 'fa-calendar-check' },
    ];

    const handleInputChange = (lang: string, key: string, value: string) => {
        setEditedTranslations(prev => ({
            ...prev,
            [lang]: {
                ...prev[lang as keyof typeof prev],
                [key]: value
            }
        }));
    };

    const handleSave = async () => {
        try {
            await saveAllTranslations(editedTranslations);
            setMessage({ type: 'success', text: 'SEO ayarları tüm diller için başarıyla kaydedildi!' });
            setTimeout(() => setMessage(null), 3000);
        } catch (err) {
            setMessage({ type: 'error', text: 'Kaydedilirken bir hata oluştu.' });
        }
    };

    return (
        <div className="p-4 max-w-7xl mx-auto pb-20">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">SEO Ayarları</h1>
                    <p className="text-gray-600">Sayfalarınızın arama motoru görünürlüğünü buradan yönetin.</p>
                </div>
                <button
                    onClick={handleSave}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold transition-colors shadow-sm flex items-center gap-2"
                >
                    <i className="fa-solid fa-floppy-disk"></i>
                    Ayarları Kaydet
                </button>
            </div>

            {message && (
                <div className={`p-4 rounded-lg mb-6 flex items-center gap-3 animate-in fade-in slide-in-from-top-2 duration-300 ${message.type === 'success' ? 'bg-green-100 text-green-700 border border-green-200' : 'bg-red-100 text-red-700 border border-red-200'
                    }`}>
                    <i className={`fa-solid ${message.type === 'success' ? 'fa-check-circle' : 'fa-exclamation-triangle'}`}></i>
                    {message.text}
                </div>
            )}

            <div className="space-y-8">
                {seoPages.map((page) => (
                    <div key={page.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                        <div className="bg-gray-50 p-4 border-b flex items-center gap-3">
                            <div className="w-10 h-10 rounded-lg bg-blue-100 text-blue-600 cs_center text-xl">
                                <i className={`fa-solid ${page.icon}`}></i>
                            </div>
                            <h2 className="text-lg font-bold text-gray-800">{page.name} SEO Ayarları</h2>
                        </div>
                        <div className="p-6">
                            <div className="row g-4">
                                {(['tr', 'en', 'ru', 'de'] as const).map((lang) => (
                                    <div key={lang} className="col-lg-6">
                                        <div className="p-4 rounded-lg border border-gray-100 bg-gray-50/30">
                                            <h3 className="text-sm font-bold text-blue-600 mb-4 flex items-center gap-2 uppercase">
                                                <span className="w-6 h-6 rounded bg-blue-600 text-white cs_center text-[10px]">{lang}</span>
                                                {lang === 'tr' ? 'Türkçe' : lang === 'en' ? 'İngilizce' : lang === 'ru' ? 'Rusça' : 'Almanca'}
                                            </h3>

                                            <div className="space-y-4">
                                                <div>
                                                    <label className="block text-xs font-bold text-gray-500 mb-1 uppercase">Meta Başlık (Title)</label>
                                                    <input
                                                        type="text"
                                                        className="w-full p-2 border rounded focus:border-blue-500 outline-none transition-all"
                                                        value={(editedTranslations[lang] && editedTranslations[lang][`seo.${page.id}.title`]) || ""}
                                                        onChange={(e) => handleInputChange(lang, `seo.${page.id}.title`, e.target.value)}
                                                        placeholder="Örnek: Kliniğimiz - En İyi Göz Tedavisi"
                                                    />
                                                </div>

                                                <div>
                                                    <label className="block text-xs font-bold text-gray-500 mb-1 uppercase">Meta Açıklama (Description)</label>
                                                    <textarea
                                                        rows={3}
                                                        className="w-full p-2 border rounded focus:border-blue-500 outline-none transition-all"
                                                        value={(editedTranslations[lang] && editedTranslations[lang][`seo.${page.id}.description`]) || ""}
                                                        onChange={(e) => handleInputChange(lang, `seo.${page.id}.description`, e.target.value)}
                                                        placeholder="Sayfa hakkında kısa bir özet yazın..."
                                                    />
                                                </div>

                                                <div>
                                                    <label className="block text-xs font-bold text-gray-500 mb-1 uppercase">Paylaşım Görseli (Featured Image)</label>
                                                    <button
                                                        onClick={() => {
                                                            setActiveMediaTarget({ lang, key: `seo.${page.id}.ogImage` });
                                                            setIsMediaModalOpen(true);
                                                        }}
                                                        className="w-full h-10 border rounded bg-white hover:bg-gray-50 flex items-center justify-between px-3 text-xs text-gray-600 transition-colors"
                                                    >
                                                        <span>{(editedTranslations[lang] && editedTranslations[lang][`seo.${page.id}.ogImage` as keyof typeof translations]) || "Görsel Seç..."}</span>
                                                        <i className="fa-solid fa-image"></i>
                                                    </button>
                                                </div>
                                                {editedTranslations[lang] && editedTranslations[lang][`seo.${page.id}.ogImage`] && (
                                                    <div className="mt-2 h-24 rounded bg-gray-100 overflow-hidden relative group border">
                                                        <img
                                                            src={editedTranslations[lang][`seo.${page.id}.ogImage`]}
                                                            alt="Önizleme"
                                                            className="w-full h-full object-cover"
                                                        />
                                                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                                                            <button
                                                                onClick={() => {
                                                                    setActiveMediaTarget({ lang, key: `seo.${page.id}.ogImage` });
                                                                    setIsMediaModalOpen(true);
                                                                }}
                                                                className="w-8 h-8 rounded-full bg-white text-blue-600 cs_center shadow-sm"
                                                            >
                                                                <i className="fa-solid fa-pen text-[10px]"></i>
                                                            </button>
                                                            <button
                                                                onClick={() => handleInputChange(lang, `seo.${page.id}.ogImage`, '')}
                                                                className="w-8 h-8 rounded-full bg-white text-red-600 cs_center shadow-sm"
                                                            >
                                                                <i className="fa-solid fa-trash text-[10px]"></i>
                                                            </button>
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="mt-8 bg-amber-50 p-6 rounded-xl border border-amber-100 flex items-start gap-4">
                <i className="fa-solid fa-circle-info text-amber-500 text-xl mt-1"></i>
                <div>
                    <h4 className="font-bold text-amber-900 mb-1">SEO Neden Önemlidir?</h4>
                    <p className="text-amber-800 text-sm leading-relaxed">
                        Meta başlıklar ve açıklamalar, web sitenizin Google ve diğer arama motorlarındaki görünümünü belirler.
                        Paylaşım görseli ise sitenizin linkini WhatsApp, Twitter veya Facebook üzerinde paylaştığınızda görünen kapak fotoğrafıdır.
                    </p>
                </div>
            </div>

            <MediaModal
                isOpen={isMediaModalOpen}
                onClose={() => setIsMediaModalOpen(false)}
                onSelect={(url) => {
                    if (activeMediaTarget) {
                        handleInputChange(activeMediaTarget.lang, activeMediaTarget.key, url);
                    }
                }}
            />
        </div >
    );
}
