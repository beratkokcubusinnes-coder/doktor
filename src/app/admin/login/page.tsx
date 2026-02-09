"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const router = useRouter();

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");

        try {
            const res = await fetch('/api/admin/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, password })
            });

            const data = await res.json();

            if (data.success) {
                router.push("/admin");
                router.refresh();
            } else {
                setError(data.message || "Giriş başarısız.");
            }
        } catch (err) {
            setError("Bir hata oluştu, lütfen tekrar deneyin.");
        }
    };

    return (
        <div className="cs_login_wrapper cs_center cs_heading_font" style={{
            minHeight: '100vh',
            background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
        }}>
            <div className="cs_login_card" style={{
                background: 'white',
                padding: '40px',
                borderRadius: '20px',
                boxShadow: '0 15px 35px rgba(0,0,0,0.1)',
                width: '100%',
                maxWidth: '400px'
            }}>
                <div className="text-center mb-4">
                    <img src="/assets/img/logo_black.svg" alt="Logo" style={{ height: '50px', marginBottom: '20px' }} />
                    <h2 className="cs_fs_24 cs_bold mb-1">Admin Girişi</h2>
                    <p className="text-muted cs_fs_14">Lütfen bilgilerinizi giriniz</p>
                </div>

                <form onSubmit={handleLogin} className="space-y-4">
                    <div className="mb-3">
                        <label className="cs_fs_14 cs_medium mb-2 d-block">Kullanıcı Adı</label>
                        <input
                            type="text"
                            className="form-control"
                            style={{ padding: '12px', borderRadius: '10px' }}
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            required
                        />
                    </div>
                    <div className="mb-4">
                        <label className="cs_fs_14 cs_medium mb-2 d-block">Şifre</label>
                        <input
                            type="password"
                            className="form-control"
                            style={{ padding: '12px', borderRadius: '10px' }}
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>

                    {error && (
                        <div className="alert alert-danger cs_fs_14 p-2 text-center mb-4" style={{ borderRadius: '8px' }}>
                            {error}
                        </div>
                    )}

                    <button
                        type="submit"
                        className="cs_btn cs_style_1 cs_accent_bg w-100 cs_radius_10 cs_fs_16 cs_semibold"
                        style={{ padding: '12px', border: 'none', color: 'white' }}
                    >
                        Giriş Yap
                    </button>
                </form>
            </div>
        </div>
    );
}
