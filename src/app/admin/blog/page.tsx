"use client";

import { useBlog } from "../../../contexts/BlogContext";
import Link from "next/link";

export default function AdminBlogPage() {
    const { posts, deletePost } = useBlog();

    return (
        <div className="cs_admin_blog">
            <div className="cs_admin_card p-4" style={{ background: 'white', borderRadius: '20px', border: '1px solid rgba(0,0,0,0.05)' }}>
                <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
                    <h2 className="cs_fs_24 cs_bold mb-0">Blog Yazıları</h2>
                    <div className="d-flex gap-2">
                        <Link href="/admin/blog/kategoriler" className="cs_btn cs_style_1 cs_radius_50 px-4 py-2 cs_fs_14 cs_semibold" style={{ border: '1px solid #0077D4', color: '#0077D4', background: 'transparent' }}>
                            <i className="fa-solid fa-tags me-2"></i> Kategoriler
                        </Link>
                        <Link href="/admin/blog/yeni" className="cs_btn cs_style_1 cs_accent_bg cs_white_color cs_radius_50 px-4 py-2 cs_fs_14 cs_semibold">
                            <i className="fa-solid fa-plus me-2"></i> Yeni Yazı Ekle
                        </Link>
                    </div>
                </div>

                <div className="table-responsive">
                    <table className="table table-hover align-middle mb-0">
                        <thead>
                            <tr className="border-bottom" style={{ borderColor: 'rgba(0,0,0,0.05)' }}>
                                <th className="p-3 cs_fs_14 text-muted">Görsel</th>
                                <th className="p-3 cs_fs_14 text-muted">Başlık</th>
                                <th className="p-3 cs_fs_14 text-muted">Kategori</th>
                                <th className="p-3 cs_fs_14 text-muted">Yazar</th>
                                <th className="p-3 cs_fs_14 text-muted">Tarih</th>
                                <th className="p-3 cs_fs_14 text-muted">Durum</th>
                                <th className="p-3 cs_fs_14 text-muted">İşlemler</th>
                            </tr>
                        </thead>
                        <tbody>
                            {posts.length > 0 ? (
                                posts.map((post) => (
                                    <tr key={post.id} style={{ cursor: 'pointer' }}>
                                        <td className="p-3">
                                            <img src={post.image} alt="" style={{ width: '50px', height: '50px', objectFit: 'cover', borderRadius: '8px' }} />
                                        </td>
                                        <td className="p-3">
                                            <div className="cs_fs_15 cs_semibold">{post.title}</div>
                                            <div className="cs_fs_12 text-muted text-truncate" style={{ maxWidth: '200px' }}>{post.slug}</div>
                                        </td>
                                        <td className="p-3">
                                            <span className="badge bg-light text-dark cs_fs_12 px-2 py-1">{post.category}</span>
                                        </td>
                                        <td className="p-3 cs_fs_14">{post.author}</td>
                                        <td className="p-3 cs_fs_12 text-muted">
                                            {new Date(post.date).toLocaleDateString('tr-TR')}
                                        </td>
                                        <td className="p-3">
                                            <span className={`badge cs_fs_12 px-2 py-1 ${post.status === 'Yayımlandı' ? 'bg-success-subtle text-success' : 'bg-warning-subtle text-warning'}`}>
                                                {post.status}
                                            </span>
                                        </td>
                                        <td className="p-3">
                                            <div className="d-flex gap-2">
                                                <Link href={`/admin/blog/${post.id}`} className="btn btn-sm btn-light cs_center cs_radius_8" style={{ width: '30px', height: '30px' }}>
                                                    <i className="fa-solid fa-pen-to-square cs_fs_12 text-primary"></i>
                                                </Link>
                                                <button onClick={() => deletePost(post.id)} className="btn btn-sm btn-light cs_center cs_radius_8" style={{ width: '30px', height: '30px' }}>
                                                    <i className="fa-solid fa-trash cs_fs_12 text-danger"></i>
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={7} className="text-center p-5 text-muted">Yazı bulunamadı.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
