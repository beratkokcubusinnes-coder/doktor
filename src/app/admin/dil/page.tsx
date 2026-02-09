"use client";

import { useLanguage, Language } from "@/contexts/LanguageContext";
import { useState, useEffect } from "react";

export default function LanguagePage() {
    const { translations, saveAllTranslations } = useLanguage();
    const [activeLang, setActiveLang] = useState<Language>('tr');
    const [editedTranslations, setEditedTranslations] = useState(translations);
    const [searchTerm, setSearchTerm] = useState("");
    const [message, setMessage] = useState<{ type: 'success' | 'info' | 'error', text: string } | null>(null);
    const [isTranslating, setIsTranslating] = useState(false);
    const [translationProgress, setTranslationProgress] = useState(0);

    // Sync editedTranslations when translations are loaded/updated from context
    useEffect(() => {
        if (translations && translations.tr) {
            setEditedTranslations(translations);
        }
    }, [translations]);

    const handleInputChange = (lang: Language, key: string, value: string) => {
        setEditedTranslations(prev => ({
            ...prev,
            [lang]: {
                ...prev[lang],
                [key]: value
            }
        }));
    };

    const handleSave = async () => {
        try {
            await saveAllTranslations(editedTranslations);
            setMessage({ type: 'success', text: 'Tüm dillerdeki değişiklikler başarıyla kaydedildi!' });
            setTimeout(() => setMessage(null), 3000);
        } catch (err) {
            setMessage({ type: 'error', text: 'Kaydedilirken bir hata oluştu.' });
        }
    };

    const translateText = async (text: string, targetLang: string) => {
        try {
            // Using a public Google Translate workaround for demo purposes
            const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=tr&tl=${targetLang}&dt=t&q=${encodeURIComponent(text)}`;
            const response = await fetch(url);
            const data = await response.json();
            return data[0][0][0];
        } catch (error) {
            console.error("Translation error:", error);
            return text; // Fallback to original
        }
    };

    const handleAutoTranslate = async () => {
        if (!confirm("Tüm dillerdeki (EN, RU, DE) mevcut çeviriler TR içeriğine göre otomatik olarak güncellenecektir. Devam etmek istiyor musunuz?")) return;

        setIsTranslating(true);
        setTranslationProgress(0);
        setMessage({ type: 'info', text: 'Otomatik çeviri işlemi başlatıldı. Lütfen bekleyin...' });

        const targetLangs: Language[] = ['en', 'ru', 'de', 'ar'];
        const keys = editedTranslations.tr ? Object.keys(editedTranslations.tr) : [];
        if (keys.length === 0) {
            setIsTranslating(false);
            setMessage({ type: 'error', text: 'Çevrilecek metin bulunamadı.' });
            return;
        }

        const totalSteps = targetLangs.length * keys.length;
        let completedSteps = 0;

        const newTranslations = JSON.parse(JSON.stringify(editedTranslations));

        for (const lang of targetLangs) {
            for (const key of keys) {
                const trText = editedTranslations.tr[key];
                // Only translate if it's not a technical key (optional check)
                if (trText && trText.length > 0) {
                    try {
                        const translated = await translateText(trText, lang);
                        newTranslations[lang][key] = translated;
                    } catch (e) {
                        newTranslations[lang][key] = trText;
                    }
                }

                completedSteps++;
                setTranslationProgress(Math.floor((completedSteps / totalSteps) * 100));

                // Add a small delay to prevent rate limiting and show progress
                if (completedSteps % 5 === 0) {
                    await new Promise(resolve => setTimeout(resolve, 100));
                }
            }
        }

        setEditedTranslations(newTranslations);
        setIsTranslating(false);
        setTranslationProgress(0);
        setMessage({ type: 'success', text: 'Otomatik çeviri başarıyla tamamlandı! Kaydetmeyi unutmayın.' });
        setTimeout(() => setMessage(null), 5000);
    };

    // Group keys by category (prefix)
    const keys = editedTranslations?.tr ? Object.keys(editedTranslations.tr) : [];
    const filteredKeys = keys.filter(key =>
        key.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (editedTranslations.tr[key] && editedTranslations.tr[key].toLowerCase().includes(searchTerm.toLowerCase()))
    );

    const categories = Array.from(new Set(keys.map(k => k.split('.')[0])));

    return (
        <div className="p-4 max-w-7xl mx-auto pb-20">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">Dil ve Çeviri Ayarları</h1>
                    <p className="text-gray-600">Site üzerindeki tüm sabit metinleri buradan düzenleyebilirsiniz.</p>
                </div>
                <div className="flex gap-3">
                    <button
                        onClick={() => {
                            if (confirm('Yerel tarayıcı önbelleğini temizleyip sunucudan gelen en güncel çevirileri yüklemek istiyor musunuz? Bu işlem, henüz "Kaydet" butonuna basmadığınız düzenlemeleri silebilir.')) {
                                localStorage.removeItem('translations_v2');
                                window.location.reload();
                            }
                        }}
                        className="bg-gray-100 text-gray-700 hover:bg-gray-200 px-6 py-2 rounded-lg font-semibold transition-colors shadow-sm flex items-center gap-2 border border-gray-300"
                        title="Önbelleği Temizle ve Sunucudan Yenile"
                    >
                        <i className="fa-solid fa-sync"></i>
                        <span className="d-none d-md-inline">Sıfırla / Yenile</span>
                    </button>
                    <button
                        onClick={handleAutoTranslate}
                        disabled={isTranslating}
                        className={`px-6 py-2 rounded-lg font-semibold transition-all shadow-sm flex items-center gap-2 ${isTranslating ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-purple-50 text-purple-700 hover:bg-purple-100 border border-purple-200'}`}
                    >
                        <i className={`fa-solid ${isTranslating ? 'fa-spinner fa-spin' : 'fa-language'}`}></i>
                        {isTranslating ? `Çeviriliyor %${translationProgress}` : 'Oto Çevir (TR → Hepsi)'}
                    </button>
                    <button
                        onClick={handleSave}
                        disabled={isTranslating}
                        className={`bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold transition-colors shadow-sm flex items-center gap-2 ${isTranslating ? 'opacity-50 cursor-not-allowed' : ''}`}
                    >
                        <i className="fa-solid fa-floppy-disk"></i>
                        Değişiklikleri Kaydet
                    </button>
                </div>
            </div>

            {isTranslating && (
                <div className="mb-6 h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                    <div
                        className="h-full bg-purple-500 transition-all duration-300 ease-out"
                        style={{ width: `${translationProgress}%` }}
                    ></div>
                </div>
            )}

            {message && (
                <div className={`p-4 rounded-lg mb-6 flex items-center gap-3 animate-in fade-in slide-in-from-top-2 duration-300 ${message.type === 'success' ? 'bg-green-100 text-green-700 border border-green-200' :
                    message.type === 'info' ? 'bg-blue-100 text-blue-700 border border-blue-200' :
                        'bg-red-100 text-red-700 border border-red-200'
                    }`}>
                    <i className={`fa-solid ${message.type === 'success' ? 'fa-check-circle' :
                        message.type === 'info' ? 'fa-circle-info fa-spin' :
                            'fa-exclamation-triangle'
                        }`}></i>
                    {message.text}
                </div>
            )}

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="flex border-bottom bg-gray-50 p-1">
                    {(['tr', 'en', 'ru', 'de', 'ar'] as Language[]).map(lang => (
                        <button
                            key={lang}
                            onClick={() => setActiveLang(lang)}
                            className={`px-6 py-3 font-semibold transition-all rounded-lg ${activeLang === lang ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                        >
                            {lang.toUpperCase()} Metinleri
                        </button>
                    ))}
                </div>

                <div className="p-6">
                    <div className="mb-6 relative">
                        <input
                            type="text"
                            placeholder="Anahtar kelime veya metin ile ara..."
                            className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                        <i className="fa-solid fa-search absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"></i>
                    </div>

                    <div className="flex gap-4 mb-6 flex-wrap">
                        <button
                            onClick={async () => {
                                const count = Object.keys(editedTranslations.tr).filter(k => k.match(/^services\.card\.\d+\.title$/)).length;
                                const newIndex = count + 1;
                                const targetLangs: Language[] = ['en', 'ru', 'de', 'ar'];

                                setMessage({ type: 'info', text: 'Yeni Hizmet ekleniyor ve çevriliyor...' });

                                const newTrans = JSON.parse(JSON.stringify(editedTranslations));

                                // Set TR default
                                const trTitle = 'Yeni Hizmet';
                                const trDesc = 'Hizmet açıklaması...';

                                newTrans['tr'][`services.card.${newIndex}.title`] = trTitle;
                                newTrans['tr'][`services.card.${newIndex}.desc`] = trDesc;
                                newTrans['tr'][`services.card.${newIndex}.slug`] = `service-${newIndex}`;
                                newTrans['tr'][`services.card.${newIndex}.icon`] = 'fa-star';

                                // Auto translate for others
                                for (const lang of targetLangs) {
                                    try {
                                        const translatedTitle = await translateText(trTitle, lang);
                                        const translatedDesc = await translateText(trDesc, lang);

                                        newTrans[lang][`services.card.${newIndex}.title`] = translatedTitle;
                                        newTrans[lang][`services.card.${newIndex}.desc`] = translatedDesc;
                                        newTrans[lang][`services.card.${newIndex}.slug`] = `service-${newIndex}`; // Slug usually stays English-like or same
                                        newTrans[lang][`services.card.${newIndex}.icon`] = 'fa-star';
                                    } catch (e) {
                                        // Fallback
                                        newTrans[lang][`services.card.${newIndex}.title`] = trTitle;
                                        newTrans[lang][`services.card.${newIndex}.desc`] = trDesc;
                                        newTrans[lang][`services.card.${newIndex}.slug`] = `service-${newIndex}`;
                                        newTrans[lang][`services.card.${newIndex}.icon`] = 'fa-star';
                                    }
                                }

                                setEditedTranslations(newTrans);
                                setMessage({ type: 'success', text: 'Yeni Hizmet eklendi ve otomatik çevrildi. Listeden düzenleyebilirsiniz.' });
                            }}
                            className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors flex items-center gap-2"
                        >
                            <i className="fa-solid fa-plus"></i> Hizmet Ekle & Çevir
                        </button>
                        <button
                            onClick={() => {
                                const newIndex = Object.keys(editedTranslations.tr).filter(k => k.startsWith('faq.q')).length + 1;
                                const newKeyQ = `faq.q${newIndex}`;
                                const newKeyA = `faq.a${newIndex}`;
                                const targetLangs: Language[] = ['tr', 'en', 'ru', 'de', 'ar'];

                                const newTrans = JSON.parse(JSON.stringify(editedTranslations));
                                targetLangs.forEach(lang => {
                                    newTrans[lang][newKeyQ] = lang === 'tr' ? 'Yeni Soru' : 'New Question';
                                    newTrans[lang][newKeyA] = lang === 'tr' ? 'Yeni Cevap' : 'New Answer';
                                });
                                setEditedTranslations(newTrans);
                                setMessage({ type: 'success', text: 'Yeni SSS eklendi. Listeden düzenleyebilirsiniz.' });
                            }}
                            className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors flex items-center gap-2"
                        >
                            <i className="fa-solid fa-plus"></i> SSS Ekle
                        </button>
                        <button
                            onClick={() => {
                                const count = Object.keys(editedTranslations.tr).filter(k => k.match(/^testimonial\.\d+\.text$/)).length;
                                const newIndex = count + 1;
                                const targetLangs: Language[] = ['tr', 'en', 'ru', 'de', 'ar'];

                                const newTrans = JSON.parse(JSON.stringify(editedTranslations));
                                targetLangs.forEach(lang => {
                                    newTrans[lang][`testimonial.${newIndex}.text`] = lang === 'tr' ? 'Yorum metni...' : 'Testimonial text...';
                                    newTrans[lang][`testimonial.${newIndex}.name`] = 'İsim Soyisim';
                                    newTrans[lang][`testimonial.${newIndex}.city`] = 'Şehir';
                                });
                                setEditedTranslations(newTrans);
                                setMessage({ type: 'success', text: 'Yeni Yorum eklendi. Listeden düzenleyebilirsiniz.' });
                            }}
                            className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors flex items-center gap-2"
                        >
                            <i className="fa-solid fa-plus"></i> Yorum Ekle
                        </button>
                    </div>

                    <div className="space-y-8">
                        {categories.map(cat => {
                            const catKeys = filteredKeys.filter(k => k.startsWith(cat + '.'));
                            if (catKeys.length === 0) return null;

                            return (
                                <div key={cat} className="space-y-4">
                                    <h3 className="text-lg font-bold text-gray-700 border-b pb-2 capitalize">{cat}</h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        {catKeys.map(key => (
                                            <div key={key} className="space-y-1">
                                                <label className="text-xs font-semibold text-gray-500 uppercase flex justify-between">
                                                    <span>
                                                        {key.split('.').slice(0, -1).join('.')}
                                                        <span className="text-black font-bold">.{key.split('.').pop()}</span>
                                                    </span>
                                                    {(activeLang !== 'tr' && translations?.tr?.[key]) && (
                                                        <span className="text-blue-500 lowercase cursor-help" title={`Orijinal: ${translations.tr[key]}`}>TR: {translations.tr[key].substring(0, 30)}...</span>
                                                    )}
                                                </label>
                                                <div className="relative">
                                                    {key.endsWith('.icon') && (
                                                        <div className="absolute right-3 top-1/2 -translate-y-1/2 text-blue-500 text-xl pointer-events-none">
                                                            <i className={`fa-solid ${(editedTranslations[activeLang] && editedTranslations[activeLang][key]) || 'fa-question'}`}></i>
                                                        </div>
                                                    )}
                                                    <input
                                                        type="text"
                                                        className={`w-full p-2 border rounded focus:border-blue-500 outline-none transition-colors ${key.endsWith('.icon') ? 'pr-10 font-mono text-sm' : ''}`}
                                                        value={(editedTranslations[activeLang] && editedTranslations[activeLang][key]) || ""}
                                                        onChange={(e) => handleInputChange(activeLang, key, e.target.value)}
                                                        placeholder={key.endsWith('.icon') ? "örnek: fa-user-doctor" : ""}
                                                    />
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>

            <div className="mt-8 bg-blue-50 p-6 rounded-xl border border-blue-100 flex items-start gap-4">
                <i className="fa-solid fa-magic text-blue-500 text-xl mt-1"></i>
                <div>
                    <h4 className="font-bold text-blue-900 mb-1">Akıllı Çeviri İpucu</h4>
                    <p className="text-blue-800 text-sm leading-relaxed">
                        "Oto Çevir" butonuna bastığınızda, Türkçe (TR) sekmesindeki tüm metinler baz alınarak EN, RU, DE ve AR dillerine saniyeler içinde çevrilir.
                        Çeviri tamamlandıktan sonra değişiklikleri kalıcı hale getirmek için <strong>Kaydet</strong> butonuna basmayı unutmayın.
                    </p>
                </div>
            </div>
        </div>
    );
}
