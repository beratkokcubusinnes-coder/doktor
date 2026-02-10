"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useNotifications } from "@/contexts/NotificationContext";

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const pathname = usePathname();
    const router = useRouter();
    const { t } = useLanguage();
    const { notifications, unreadCount, markAsRead } = useNotifications();
    const [profile, setProfile] = useState({ name: 'Dr. Ayşe Yılmaz', avatar: '' });
    const [showNotifications, setShowNotifications] = useState(false);

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const res = await fetch('/api/admin/profile');
                if (res.ok) {
                    const data = await res.ok ? await res.json() : null;
                    if (data) setProfile(data);
                }
            } catch (error) {
                console.error('Failed to fetch profile:', error);
            }
        };
        fetchProfile();
    }, []);

    // Close notifications on click outside
    useEffect(() => {
        const handleOutsideClick = () => setShowNotifications(false);
        if (showNotifications) {
            window.addEventListener('click', handleOutsideClick);
        }
        return () => window.removeEventListener('click', handleOutsideClick);
    }, [showNotifications]);

    const handleLogout = () => {
        document.cookie = "admin_auth=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC; SameSite=Lax";
        router.push('/admin/login');
        router.refresh();
    };

    // Login sayfasında sidebar gösterilmesin
    if (pathname === '/admin/login') {
        return <>{children}</>;
    }

    const navigation = [
        { name: 'Dashboard', href: '/admin', icon: 'fa-gauge' },
        { name: 'Randevular', href: '/admin/randevular', icon: 'fa-calendar-check' },
        { name: 'Hizmetler', href: '/admin/hizmetler', icon: 'fa-stethoscope' },
        {
            name: 'Blog Yönetimi',
            href: '/admin/blog',
            icon: 'fa-newspaper',
            submenu: [
                { name: 'Yazılar', href: '/admin/blog' },
                { name: 'Kategoriler', href: '/admin/blog/kategoriler' },
            ]
        },
        { name: 'Yorumlar', href: '/admin/yorumlar', icon: 'fa-comments' },
        { name: 'İletişim', href: '/admin/iletisim', icon: 'fa-envelope' },
        { name: 'Menü Yönetimi', href: '/admin/menuler', icon: 'fa-list' },
        { name: 'Dil Ayarları', href: '/admin/dil', icon: 'fa-language' },
        { name: 'SEO Ayarları', href: '/admin/ayarlar', icon: 'fa-globe' },
        { name: 'Genel Ayarlar', href: '/admin/genel-ayarlar', icon: 'fa-sliders' },
    ];

    return (
        <div className="cs_admin_layout d-flex" style={{ minHeight: '100vh', background: '#f4f7fa' }}>
            {/* Sidebar */}
            <aside className="cs_admin_sidebar" style={{
                width: '280px',
                background: 'white',
                borderRight: '1px solid rgba(0,0,0,0.05)',
                display: 'flex',
                flexDirection: 'column',
                position: 'fixed',
                height: '100vh',
                zIndex: 1000
            }}>
                <div className="cs_admin_logo p-4" style={{ borderBottom: '1px solid rgba(0,0,0,0.05)' }}>
                    <Link href="/">
                        <img src={t('settings.logo') || "/assets/img/logo_black.svg"} alt="Logo" style={{ height: '40px' }} />
                    </Link>
                    <div className="cs_fs_12 cs_medium cs_accent_color mt-2" style={{ letterSpacing: '2px', textTransform: 'uppercase' }}>Admin Panel</div>
                </div>

                <nav className="cs_admin_nav p-3 flex-grow-1" style={{ overflowY: 'auto', scrollbarWidth: 'thin' }}>
                    <ul className="list-unstyled">
                        {navigation.map((item) => {
                            const isActive = pathname === item.href || (item.submenu?.some(sub => pathname === sub.href));
                            return (
                                <li key={item.name} className="mb-1">
                                    <Link
                                        href={item.href}
                                        className={`d-flex align-items-center gap-3 p-3 cs_radius_8 cs_fs_16 cs_medium transition-all ${isActive ? 'cs_accent_bg text-white shadow-sm' : 'cs_heading_color hover_bg_light'}`}
                                        style={{
                                            textDecoration: 'none',
                                            backgroundColor: isActive ? '#0077D4' : 'transparent',
                                        }}
                                    >
                                        <i className={`fa-solid ${item.icon} ${isActive ? 'text-white' : 'cs_accent_color'}`} style={{ width: '24px' }}></i>
                                        {item.name}
                                    </Link>

                                    {item.submenu && isActive && (
                                        <ul className="list-unstyled ms-5 mt-2">
                                            {item.submenu.map((sub) => (
                                                <li key={sub.name} className="mb-1">
                                                    <Link
                                                        href={sub.href}
                                                        className={`d-block py-2 cs_fs_14 cs_medium transition-all ${pathname === sub.href ? 'cs_accent_color' : 'text-muted hover_accent'}`}
                                                        style={{ textDecoration: 'none' }}
                                                    >
                                                        • {sub.name}
                                                    </Link>
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                </li>
                            );
                        })}
                    </ul>
                </nav>



                <div className="cs_admin_footer p-3" style={{ borderTop: '1px solid rgba(0,0,0,0.05)' }}>
                    <button
                        onClick={handleLogout}
                        className="d-flex align-items-center gap-2 cs_fs_14 cs_medium text-danger border-0 bg-transparent w-100 p-2 hover_bg_light cs_radius_8 transition-all"
                    >
                        <i className="fa-solid fa-right-from-bracket"></i>
                        Çıkış Yap
                    </button>
                    <Link href="/" className="d-flex align-items-center gap-2 cs_fs_14 cs_medium text-muted mt-2 p-2" style={{ textDecoration: 'none' }}>
                        <i className="fa-solid fa-arrow-left"></i>
                        Siteye Dön
                    </Link>
                </div>
            </aside>

            {/* Main Content */}
            <main className="cs_admin_main flex-grow-1" style={{ marginLeft: '280px', padding: '40px' }}>
                <header className="cs_admin_header d-flex justify-content-between align-items-center mb-5">
                    <div>
                        <h1 className="cs_fs_32 cs_bold mb-1">
                            {navigation.find(n => n.href === pathname)?.name || 'Admin'}
                        </h1>
                        <p className="cs_fs_16 text-muted mb-0">Hoş geldiniz, bugün harika bir gün!</p>
                    </div>
                    <div className="cs_admin_top_actions d-flex align-items-center gap-3">
                        <div className="position-relative" onClick={(e) => e.stopPropagation()}>
                            <button
                                className="cs_admin_notif_btn cs_center"
                                onClick={() => setShowNotifications(!showNotifications)}
                                style={{
                                    width: '45px',
                                    height: '45px',
                                    borderRadius: '12px',
                                    background: 'white',
                                    border: '1px solid rgba(0,0,0,0.05)',
                                    position: 'relative'
                                }}
                            >
                                <i className="fa-regular fa-bell cs_accent_color cs_fs_20"></i>
                                {unreadCount > 0 && (
                                    <span className="position-absolute d-flex align-items-center justify-content-center cs_fs_10 cs_bold" style={{
                                        top: '-5px',
                                        right: '-5px',
                                        minWidth: '22px',
                                        height: '22px',
                                        padding: '0 5px',
                                        background: '#ff4b4b',
                                        color: 'white',
                                        borderRadius: '10px',
                                        border: '2px solid white'
                                    }}>
                                        +{unreadCount}
                                    </span>
                                )}
                            </button>

                            {showNotifications && (
                                <div className="cs_notif_dropdown position-absolute bg-white shadow-lg cs_radius_12 overflow-hidden" style={{
                                    top: '60px',
                                    right: 0,
                                    width: '340px',
                                    zIndex: 1100,
                                    border: '1px solid rgba(0,0,0,0.05)'
                                }}>
                                    <div className="p-3 border-bottom d-flex justify-content-between align-items-center bg-light">
                                        <h3 className="cs_fs_16 cs_bold mb-0">Bildirimler</h3>
                                        <span className="badge cs_accent_bg text-white">+{unreadCount} Yeni</span>
                                    </div>
                                    <div className="cs_notif_list" style={{ maxHeight: '400px', overflowY: 'auto' }}>
                                        {notifications.length > 0 ? (
                                            notifications.map(notif => (
                                                <div key={notif.id} className="position-relative border-bottom hover_bg_light transition-all">
                                                    <Link
                                                        href={notif.href}
                                                        onClick={() => setShowNotifications(false)}
                                                        className="d-flex gap-3 p-3 text-decoration-none"
                                                        style={{ paddingRight: '50px' }}
                                                    >
                                                        <div className="cs_notif_icon cs_center flex-shrink-0" style={{
                                                            width: '40px',
                                                            height: '40px',
                                                            borderRadius: '10px',
                                                            background: notif.type === 'appointment' ? 'rgba(0,119,212,0.1)' :
                                                                notif.type === 'comment' ? 'rgba(40,167,69,0.1)' : 'rgba(255,193,7,0.1)'
                                                        }}>
                                                            <i className={`fa-solid cs_fs_16 ${notif.type === 'appointment' ? 'fa-calendar-check text-primary' :
                                                                notif.type === 'comment' ? 'fa-comments text-success' : 'fa-envelope text-warning'
                                                                }`}></i>
                                                        </div>
                                                        <div className="flex-grow-1">
                                                            <h4 className="cs_fs_14 cs_bold mb-1 text-dark">{notif.title}</h4>
                                                            <p className="cs_fs_12 text-muted mb-1 line_clamp_2" style={{ maxWidth: '200px' }}>{notif.description}</p>
                                                            <span className="cs_fs_10 text-muted opacity-50">
                                                                {new Date(notif.date).toLocaleDateString('tr-TR')} {new Date(notif.date).toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' })}
                                                            </span>
                                                        </div>
                                                    </Link>
                                                    <button
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            markAsRead(notif.id);
                                                        }}
                                                        className="position-absolute border-0 bg-transparent cs_center text-muted hover_accent"
                                                        style={{
                                                            right: '10px',
                                                            top: '50%',
                                                            transform: 'translateY(-50%)',
                                                            width: '35px',
                                                            height: '35px',
                                                            borderRadius: '50%',
                                                            zIndex: 2
                                                        }}
                                                        title="Okundu olarak işaretle"
                                                    >
                                                        <i className="fa-solid fa-arrow-right-long"></i>
                                                    </button>
                                                </div>
                                            ))
                                        ) : (
                                            <div className="p-5 text-center text-muted">
                                                <i className="fa-solid fa-bell-slash cs_fs_32 mb-3 opacity-20"></i>
                                                <p className="mb-0 cs_fs_14">Bildirim bulunmuyor.</p>
                                            </div>
                                        )}
                                    </div>
                                    {notifications.length > 0 && (
                                        <div className="p-2 bg-light text-center border-top">
                                            <span className="cs_fs_12 text-muted uppercase cs_bold" style={{ letterSpacing: '1px' }}>Tüm bildirimler gösteriliyor</span>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                        <Link
                            href="/admin/profil"
                            className="cs_admin_user_profile d-flex align-items-center gap-2 p-1 ps-3 cs_radius_50 transition-all hover_profile"
                            style={{
                                background: 'white',
                                border: '1px solid rgba(0,0,0,0.05)',
                                textDecoration: 'none'
                            }}
                        >
                            <span className="cs_fs_14 cs_medium cs_heading_color">{profile.name}</span>
                            {profile.avatar ? (
                                <img src={profile.avatar} alt="Avatar" style={{ width: '38px', height: '38px', borderRadius: '50%', objectFit: 'cover' }} />
                            ) : (
                                <div className="cs_admin_avatar cs_center cs_accent_bg text-white cs_fs_14 cs_bold" style={{ width: '38px', height: '38px', borderRadius: '50%' }}>
                                    {profile.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase()}
                                </div>
                            )}
                        </Link>
                    </div>
                </header>

                <div className="cs_admin_content">
                    {children}
                </div>
            </main>

            <style jsx global>{`
                .hover_bg_light:hover {
                    background-color: rgba(0, 119, 212, 0.05) !important;
                    color: #0077D4 !important;
                }
                .hover_accent:hover {
                    color: #0077D4 !important;
                    padding-left: 5px;
                }
                .cs_radius_50 { border-radius: 50px; }
                .cs_radius_12 { border-radius: 12px; }
                .transition-all { transition: all 0.3s ease; }

                /* Sidebar Scrollbar */
                .cs_admin_nav::-webkit-scrollbar {
                    width: 5px;
                }
                .cs_admin_nav::-webkit-scrollbar-track {
                    background: transparent;
                }
                .cs_admin_nav::-webkit-scrollbar-thumb {
                    background: rgba(0,0,0,0.05);
                    border-radius: 10px;
                }
                .cs_admin_nav:hover::-webkit-scrollbar-thumb {
                    background: rgba(0,0,0,0.1);
                }
            `}</style>
        </div>
    );
}
