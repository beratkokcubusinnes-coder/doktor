"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function ProfilePage() {
    const [name, setName] = useState("");
    const [username, setUsername] = useState("");
    const [avatar, setAvatar] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [isSaving, setIsSaving] = useState(false);
    const [message, setMessage] = useState({ type: "", text: "" });
    const router = useRouter();

    useEffect(() => {
        const fetchProfile = async () => {
            const res = await fetch('/api/admin/profile');
            if (res.ok) {
                const data = await res.json();
                setName(data.name);
                setUsername(data.username);
                setAvatar(data.avatar);
            }
        };
        fetchProfile();
    }, []);

    const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        const formData = new FormData();
        formData.append('file', file);

        try {
            const res = await fetch('/api/upload', {
                method: 'POST',
                body: formData
            });
            const data = await res.json();
            if (data.url) {
                setAvatar(data.url);
            }
        } catch (error) {
            setMessage({ type: "error", text: "Resim yüklenirken bir hata oluştu." });
        }
    };

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault();

        if (newPassword && newPassword !== confirmPassword) {
            setMessage({ type: "error", text: "Şifreler eşleşmiyor!" });
            return;
        }

        setIsSaving(true);
        setMessage({ type: "", text: "" });

        try {
            const res = await fetch('/api/admin/profile', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name,
                    username,
                    avatar,
                    password: newPassword || undefined
                })
            });

            const data = await res.json();
            if (data.success) {
                setMessage({ type: "success", text: "Profil başarıyla güncellendi!" });
                setNewPassword("");
                setConfirmPassword("");
                router.refresh(); // Menüdeki ismi güncellemek için
            } else {
                setMessage({ type: "error", text: data.message });
            }
        } catch (error) {
            setMessage({ type: "error", text: "Bir hata oluştu." });
        } finally {
            setIsSaving(false);
        }
    };

    const initials = name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();

    return (
        <div className="container py-4">
            <div className="row justify-content-center">
                <div className="col-lg-8">
                    <div className="bg-white p-5 rounded-4 shadow-sm">
                        <h2 className="cs_fs_32 cs_bold mb-4">Profil Ayarları</h2>

                        <form onSubmit={handleSave}>
                            {/* Avatar Section */}
                            <div className="d-flex align-items-center gap-4 mb-5 p-4 rounded-4 bg-light border border-dashed">
                                <div className="position-relative">
                                    {avatar ? (
                                        <img src={avatar} alt="Avatar" style={{ width: '100px', height: '100px', borderRadius: '50%', objectFit: 'cover' }} className="border border-4 border-white shadow-sm" />
                                    ) : (
                                        <div className="cs_center cs_accent_bg text-white cs_fs_32 cs_bold" style={{ width: '100px', height: '100px', borderRadius: '50%' }}>
                                            {initials}
                                        </div>
                                    )}
                                    <label
                                        htmlFor="avatar-upload"
                                        className="position-absolute bottom-0 end-0 bg-white shadow-sm cs_radius_50 cs_center transition-all hover_profile cursor-pointer"
                                        style={{ width: '32px', height: '32px', border: '1px solid #eee' }}
                                    >
                                        <i className="fa-solid fa-camera cs_fs_14"></i>
                                        <input type="file" id="avatar-upload" className="d-none" accept="image/*" onChange={handleFileUpload} />
                                    </label>
                                </div>
                                <div className="flex-grow-1">
                                    <h4 className="cs_fs_20 cs_bold mb-1">Profil Resmi</h4>
                                    <p className="text-muted cs_fs_14 mb-0">En iyi sonuç için 500x500 kare resim yükleyin.</p>
                                </div>
                            </div>

                            {/* Basic Info */}
                            <div className="row mb-4">
                                <div className="col-md-6 mb-3">
                                    <label className="cs_fs_16 cs_medium mb-2 d-block">Görünecek İsim</label>
                                    <input
                                        type="text"
                                        className="form-control cs_radius_10 p-3"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        required
                                    />
                                </div>
                                <div className="col-md-6 mb-3">
                                    <label className="cs_fs_16 cs_medium mb-2 d-block">Kullanıcı Adı</label>
                                    <input
                                        type="text"
                                        className="form-control cs_radius_10 p-3"
                                        value={username}
                                        onChange={(e) => setUsername(e.target.value)}
                                        required
                                    />
                                </div>
                            </div>

                            <hr className="my-5 opacity-50" />

                            {/* Password Change */}
                            <h4 className="cs_fs_20 cs_bold mb-4">Şifre Değiştir</h4>
                            <p className="text-muted cs_fs_14 mb-4">Şifrenizi değiştirmek istemiyorsanız bu alanları boş bırakabilirsiniz.</p>

                            <div className="row mb-5">
                                <div className="col-md-6 mb-3">
                                    <label className="cs_fs_16 cs_medium mb-2 d-block">Yeni Şifre</label>
                                    <input
                                        type="password"
                                        className="form-control cs_radius_10 p-3"
                                        value={newPassword}
                                        placeholder="••••••••"
                                        onChange={(e) => setNewPassword(e.target.value)}
                                    />
                                </div>
                                <div className="col-md-6 mb-3">
                                    <label className="cs_fs_16 cs_medium mb-2 d-block">Şifre Tekrar</label>
                                    <input
                                        type="password"
                                        className="form-control cs_radius_10 p-3"
                                        value={confirmPassword}
                                        placeholder="••••••••"
                                        onChange={(e) => setConfirmPassword(e.target.value)}
                                    />
                                </div>
                            </div>

                            {message.text && (
                                <div className={`alert ${message.type === 'success' ? 'alert-success' : 'alert-danger'} cs_radius_10 mb-4`} role="alert">
                                    <i className={`fa-solid ${message.type === 'success' ? 'fa-circle-check' : 'fa-triangle-exclamation'} me-2`}></i>
                                    {message.text}
                                </div>
                            )}

                            <div className="d-flex justify-content-end gap-3 mt-4">
                                <button
                                    type="button"
                                    className="cs_btn cs_style_1 cs_radius_100 cs_fs_16 cs_semibold bg-light text-muted border"
                                    onClick={() => router.push('/admin')}
                                >
                                    İptal
                                </button>
                                <button
                                    type="submit"
                                    className="cs_btn cs_style_1 cs_radius_100 cs_fs_16 cs_semibold cs_accent_bg text-white border-0"
                                    disabled={isSaving}
                                >
                                    {isSaving ? (
                                        <><i className="fa-solid fa-spinner fa-spin me-2"></i> Kaydediliyor...</>
                                    ) : (
                                        'Değişiklikleri Kaydet'
                                    )}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>

            <style jsx>{`
                .cursor-pointer { cursor: pointer; }
                .border-dashed { border-style: dashed !important; }
                .hover_profile:hover {
                    background-color: #f8f9fa !important;
                    transform: scale(1.1);
                }
            `}</style>
        </div>
    );
}
