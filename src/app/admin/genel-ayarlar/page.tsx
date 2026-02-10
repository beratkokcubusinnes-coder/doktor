"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import { useState } from "react";
import MediaModal from "@/components/admin/MediaModal";

export default function GeneralSettings() {
    const { translations, saveAllTranslations } = useLanguage();
    const [editedTranslations, setEditedTranslations] = useState(translations);
    const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);
    const [isMediaModalOpen, setIsMediaModalOpen] = useState(false);
    const [activeMediaTarget, setActiveMediaTarget] = useState<string | null>(null);

    const imageSettings = [
        { id: 'logo', name: 'Site Logosu', key: 'settings.logo', description: 'Header ve Admin panelinde görünen ana logo' },
        { id: 'favicon', name: 'Site Faviconu', key: 'settings.favicon', description: 'Tarayıcı sekmesinde görünen küçük simge' },
        { id: 'hero.bg', name: 'Hero Arkaplan Görseli', key: 'settings.home.hero.bg', description: 'Hero bölümünün büyük arkaplan görseli' },
        { id: 'hero.img', name: 'Hero Ön Plan Görseli', key: 'settings.home.hero.img', description: 'Hero bölümünde sağ tarafta duran doktor/hasta görseli' },
        { id: 'about.img1', name: 'Hakkımızda Görsel 1 (Video Üstü)', key: 'settings.home.about.img1', description: 'Hakkımızda bölümündeki video butonunun olduğu görsel' },
        { id: 'about.img2', name: 'Hakkımızda Görsel 2 (Alt)', key: 'settings.home.about.img2', description: 'Hakkımızda bölümündeki alt tarafta duran küçük görsel' },
        { id: 'video.bg', name: 'Video Bölümü Arkaplanı', key: 'settings.home.video.bg', description: 'Hemen randevu al butonunun üstündeki video arkaplanı' },
        { id: 'testimonial.img', name: 'Yorumlar Bölümü Görseli', key: 'settings.home.testimonial.img', description: 'Hasta yorumları kısmında solda duran görsel' },
    ];

    const handleAllLanguagesUpdate = (key: string, value: string) => {
        const languages = ['tr', 'en', 'ru', 'de'] as const;
        setEditedTranslations(prev => {
            const newState = { ...prev };
            languages.forEach(lang => {
                if (newState[lang]) {
                    newState[lang] = {
                        ...newState[lang],
                        [key]: value
                    };
                }
            });
            return newState;
        });
    };

    const handleSave = async () => {
        try {
            await saveAllTranslations(editedTranslations);
            setMessage({ type: 'success', text: 'Tüm ayarlar başarıyla kaydedildi!' });
            setTimeout(() => setMessage(null), 3000);
        } catch (err) {
            setMessage({ type: 'error', text: 'Kaydedilirken bir hata oluştu.' });
        }
    };

    return (
        <div className="p-4 max-w-7xl mx-auto pb-20">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">Genel Ayarlar</h1>
                    <p className="text-gray-600">Ana sayfa görsellerini buradan yönetin. Seçtiğiniz görseller tüm dillerde geçerli olacaktır.</p>
                </div>
                <button
                    onClick={handleSave}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold transition-colors shadow-sm flex items-center gap-2"
                >
                    <i className="fa-solid fa-floppy-disk"></i>
                    Değişiklikleri Kaydet
                </button>
            </div>

            {message && (
                <div className={`p-4 rounded-lg mb-6 flex items-center gap-3 animate-in fade-in slide-in-from-top-2 duration-300 ${message.type === 'success' ? 'bg-green-100 text-green-700 border border-green-200' : 'bg-red-100 text-red-700 border border-red-200'
                    }`}>
                    <i className={`fa-solid ${message.type === 'success' ? 'fa-check-circle' : 'fa-exclamation-triangle'}`}></i>
                    {message.text}
                </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {imageSettings.map((setting) => {
                    // Use 'tr' value as the reference for the preview
                    const currentValue = editedTranslations['tr']?.[setting.key] || "";

                    return (
                        <div key={setting.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden flex flex-col">
                            <div className="bg-gray-50 p-3 border-b">
                                <h2 className="text-sm font-bold text-gray-800 truncate">{setting.name}</h2>
                                <p className="text-[10px] text-gray-500 mt-1 line-clamp-1">{setting.description}</p>
                            </div>
                            <div className="p-4 flex-grow flex flex-col gap-4">
                                <div
                                    className="cs_settings_image_picker border-2 border-dashed rounded-xl p-2 d-flex align-items-center justify-content-center position-relative overflow-hidden group cursor-pointer"
                                    style={{ minHeight: '180px', background: '#f8fafc' }}
                                    onClick={() => {
                                        setActiveMediaTarget(setting.key);
                                        setIsMediaModalOpen(true);
                                    }}
                                >
                                    {currentValue ? (
                                        <div className="w-full h-full">
                                            <img
                                                src={currentValue}
                                                alt="Preview"
                                                className="w-full h-full object-cover rounded-lg"
                                                style={{ maxHeight: '180px' }}
                                            />
                                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                                                <i className="fa-solid fa-camera text-white text-2xl"></i>
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="text-center">
                                            <i className="fa-regular fa-image text-gray-300 text-4xl mb-2"></i>
                                            <p className="text-xs text-gray-400">Görsel Seç</p>
                                        </div>
                                    )}
                                </div>
                                <div className="flex gap-2">
                                    <input
                                        type="text"
                                        className="flex-grow text-[11px] p-2 border rounded bg-gray-50 text-gray-500 truncate"
                                        value={currentValue}
                                        readOnly
                                        placeholder="Görsel URL"
                                    />
                                    <button
                                        className="bg-red-50 text-red-600 px-3 rounded hover:bg-red-100 border border-red-100 transition-colors"
                                        onClick={() => handleAllLanguagesUpdate(setting.key, '')}
                                        title="Görseli Kaldır"
                                    >
                                        <i className="fa-solid fa-trash-can"></i>
                                    </button>
                                </div>
                            </div>
                            <div className="px-4 py-2 bg-blue-50/30 border-t border-gray-50 flex items-center gap-2">
                                <div className="flex -space-x-1 overflow-hidden">
                                    {['tr', 'en', 'ru', 'de'].map(l => (
                                        <span key={l} className="inline-block w-4 h-4 rounded-full border border-white bg-blue-600 text-white text-[6px] text-center leading-4 uppercase font-bold">{l}</span>
                                    ))}
                                </div>
                                <span className="text-[10px] text-gray-400 font-medium">Tüm dillerde aynı</span>
                            </div>
                        </div>
                    );
                })}
            </div>

            <MediaModal
                isOpen={isMediaModalOpen}
                onClose={() => setIsMediaModalOpen(false)}
                onSelect={(url) => {
                    if (activeMediaTarget) {
                        handleAllLanguagesUpdate(activeMediaTarget, url);
                    }
                }}
            />
        </div>
    );
}
