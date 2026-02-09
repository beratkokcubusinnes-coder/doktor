"use client";

import { useState } from "react";
import { useBlog } from "@/contexts/BlogContext";
import Link from "next/link";

export default function AdminCategoriesPage() {
    const { categories, addCategory, deleteCategory } = useBlog();
    const [formData, setFormData] = useState({
        name: "",
        slug: "",
        description: ""
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        addCategory(formData);
        setFormData({ name: "", slug: "", description: "" });
    };

    const generateSlug = (name: string) => {
        return name
            .toLowerCase()
            .replace(/ /g, '-')
            .replace(/[^\w-]+/g, '')
            .replace(/-+/g, '-');
    };

    return (
        <div className="cs_admin_categories">
            <div className="row">
                {/* Left Side: Add Category */}
                <div className="col-lg-4">
                    <div className="cs_admin_card p-4 bg-white cs_radius_20 shadow-sm border-0 mb-4">
                        <h3 className="cs_fs_20 cs_bold mb-4">Yeni Kategori Ekle</h3>
                        <form onSubmit={handleSubmit}>
                            <div className="mb-3">
                                <label className="form-label cs_fs_14 cs_medium">Kategori Adı</label>
                                <input
                                    type="text"
                                    className="form-control cs_radius_10 p-3"
                                    placeholder="Örn: Göz Bakımı"
                                    value={formData.name}
                                    onChange={(e) => setFormData({
                                        ...formData,
                                        name: e.target.value,
                                        slug: generateSlug(e.target.value)
                                    })}
                                    required
                                />
                            </div>
                            <div className="mb-3">
                                <label className="form-label cs_fs_14 cs_medium">Slug</label>
                                <input
                                    type="text"
                                    className="form-control cs_radius_10 p-3"
                                    value={formData.slug}
                                    onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                                    required
                                />
                                <small className="text-muted cs_fs_12">URL'de görünecek isimdir.</small>
                            </div>
                            <div className="mb-4">
                                <label className="form-label cs_fs_14 cs_medium">Açıklama</label>
                                <textarea
                                    className="form-control cs_radius_10 p-3"
                                    rows={3}
                                    placeholder="Koleksiyon açıklaması..."
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                />
                            </div>
                            <button type="submit" className="cs_btn cs_style_1 cs_accent_bg cs_white_color w-100 cs_radius_100 py-3 cs_fs_16 cs_semibold">
                                Yeni Kategori Ekle
                            </button>
                        </form>
                    </div>
                </div>

                {/* Right Side: Categories List */}
                <div className="col-lg-8">
                    <div className="cs_admin_card p-4 bg-white cs_radius_20 shadow-sm border-0">
                        <h3 className="cs_fs_20 cs_bold mb-4">Kategoriler</h3>
                        <div className="table-responsive">
                            <table className="table table-hover align-middle">
                                <thead>
                                    <tr className="border-bottom" style={{ borderColor: 'rgba(0,0,0,0.05)' }}>
                                        <th className="p-3 cs_fs_14 text-muted">İsim</th>
                                        <th className="p-3 cs_fs_14 text-muted">Açıklama</th>
                                        <th className="p-3 cs_fs_14 text-muted">Slug</th>
                                        <th className="p-3 cs_fs_14 text-muted text-end">İşlemler</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {categories.map((cat) => (
                                        <tr key={cat.id}>
                                            <td className="p-3 cs_fs_15 cs_bold">{cat.name}</td>
                                            <td className="p-3 cs_fs_14 text-muted">{cat.description || "—"}</td>
                                            <td className="p-3 cs_fs_14 text-muted">{cat.slug}</td>
                                            <td className="p-3 text-end">
                                                <div className="d-flex justify-content-end gap-2">
                                                    <button onClick={() => deleteCategory(cat.id)} className="btn btn-sm btn-light cs_center cs_radius_8" style={{ width: '30px', height: '30px' }}>
                                                        <i className="fa-solid fa-trash cs_fs_12 text-danger"></i>
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                    {categories.length === 0 && (
                                        <tr>
                                            <td colSpan={4} className="text-center p-5 text-muted">Kategori bulunamadı.</td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
