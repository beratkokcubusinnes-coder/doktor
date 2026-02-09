"use client";

import { useComments } from "../../../contexts/CommentContext";
import { useServices } from "../../../contexts/ServiceContext";
import { useState } from "react";
import { Comment } from "../../../types/comment";

export default function AdminCommentsPage() {
    const { comments, deleteComment, updateComment } = useComments();
    const { services } = useServices();
    const [editingComment, setEditingComment] = useState<Comment | null>(null);

    const getServiceName = (slug: string) => {
        const service = services.find(s => s.slug === slug);
        return service ? service.title : slug;
    };

    const handleEdit = (comment: Comment) => {
        setEditingComment({ ...comment });
    };

    const handleSave = () => {
        if (editingComment) {
            updateComment(editingComment.id, editingComment);
            setEditingComment(null);
        }
    };

    const handleToggleAdminReply = (id: string, current: boolean) => {
        updateComment(id, { isAdminReply: !current });
    };

    return (
        <div className="cs_admin_comments">
            <div className="cs_admin_card p-4" style={{ background: 'white', borderRadius: '20px', border: '1px solid rgba(0,0,0,0.05)' }}>
                <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
                    <h2 className="cs_fs_24 cs_bold mb-0">Yorum Yönetimi</h2>
                    <div className="text-muted cs_fs_14">Toplam {comments.length} yorum</div>
                </div>

                <div className="table-responsive">
                    <table className="table table-hover align-middle mb-0">
                        <thead>
                            <tr className="border-bottom" style={{ borderColor: 'rgba(0,0,0,0.05)' }}>
                                <th className="p-3 cs_fs_14 text-muted">Kullanıcı</th>
                                <th className="p-3 cs_fs_14 text-muted">Hizmet / Sayfa</th>
                                <th className="p-3 cs_fs_14 text-muted">Yorum</th>
                                <th className="p-3 cs_fs_14 text-muted">Durum</th>
                                <th className="p-3 cs_fs_14 text-muted">Yönetici Yanıtı</th>
                                <th className="p-3 cs_fs_14 text-muted">İşlemler</th>
                            </tr>
                        </thead>
                        <tbody>
                            {comments.length > 0 ? (
                                comments.map((comment) => (
                                    <tr key={comment.id} className={comment.status === 'pending' ? 'bg-light-subtle' : ''}>
                                        <td className="p-3">
                                            <div className="d-flex align-items-center gap-2">
                                                <div className="cs_avatar_small cs_center cs_radius_50 cs_accent_bg text-white cs_fs_12 cs_bold" style={{ width: '30px', height: '30px', flexShrink: 0 }}>
                                                    {comment.name.charAt(0).toUpperCase()}
                                                </div>
                                                <div>
                                                    <div className="cs_fs_14 cs_semibold text-dark">{comment.name}</div>
                                                    <div className="cs_fs_12 text-muted">{comment.email}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="p-3">
                                            <span className="badge bg-light text-dark cs_fs_12 px-2 py-1">
                                                {getServiceName(comment.serviceSlug)}
                                            </span>
                                        </td>
                                        <td className="p-3">
                                            <div className="cs_fs_14 text-dark text-truncate" style={{ maxWidth: '250px' }} title={comment.message}>
                                                {comment.message}
                                            </div>
                                        </td>
                                        <td className="p-3">
                                            <div className="d-flex flex-column gap-1">
                                                <span className={`badge cs_fs_10 px-2 py-1 ${comment.status === 'approved' ? 'bg-success-subtle text-success' :
                                                        comment.status === 'pending' ? 'bg-warning-subtle text-warning' :
                                                            'bg-danger-subtle text-danger'
                                                    }`}>
                                                    {comment.status === 'approved' ? 'Onaylandı' :
                                                        comment.status === 'pending' ? 'Beklemede' : 'Reddedildi'}
                                                </span>
                                                <span className="cs_fs_11 text-muted">
                                                    {new Date(comment.date).toLocaleDateString('tr-TR')}
                                                </span>
                                            </div>
                                        </td>
                                        <td className="p-3">
                                            <div className="form-check form-switch">
                                                <input
                                                    className="form-check-input"
                                                    type="checkbox"
                                                    checked={comment.isAdminReply || false}
                                                    onChange={() => handleToggleAdminReply(comment.id, comment.isAdminReply || false)}
                                                    id={`reply-${comment.id}`}
                                                />
                                                <label className="form-check-label cs_fs_12 text-muted" htmlFor={`reply-${comment.id}`}>
                                                    {comment.isAdminReply ? 'Yanıtlandı' : 'Yanıt Yok'}
                                                </label>
                                            </div>
                                        </td>
                                        <td className="p-3">
                                            <div className="d-flex gap-2">
                                                {comment.status === 'pending' && (
                                                    <button
                                                        onClick={() => updateComment(comment.id, { status: 'approved' })}
                                                        className="btn btn-sm btn-success cs_center cs_radius_8"
                                                        style={{ width: '30px', height: '30px' }}
                                                        title="Onayla"
                                                    >
                                                        <i className="fa-solid fa-check cs_fs_12"></i>
                                                    </button>
                                                )}
                                                <button onClick={() => handleEdit(comment)} className="btn btn-sm btn-light cs_center cs_radius_8" style={{ width: '30px', height: '30px' }} title="Düzenle">
                                                    <i className="fa-solid fa-pen-to-square cs_fs_12 text-primary"></i>
                                                </button>
                                                <button onClick={() => { if (confirm('Bu yorumu silmek istediğinize emin misiniz?')) deleteComment(comment.id) }} className="btn btn-sm btn-light cs_center cs_radius_8" style={{ width: '30px', height: '30px' }} title="Sil">
                                                    <i className="fa-solid fa-trash cs_fs_12 text-danger"></i>
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={6} className="text-center p-5 text-muted">Henüz yorum yapılmamış.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Edit Modal / Area */}
            {editingComment && (
                <div className="cs_admin_modal_overlay" style={{
                    position: 'fixed',
                    top: 0, left: 0, right: 0, bottom: 0,
                    background: 'rgba(0,0,0,0.5)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: 2000
                }}>
                    <div className="cs_admin_modal_content p-4" style={{
                        background: 'white',
                        borderRadius: '20px',
                        width: '500px',
                        maxWidth: '90%'
                    }}>
                        <h3 className="cs_fs_20 cs_bold mb-4">Yorumu Düzenle</h3>
                        <div className="mb-3">
                            <label className="form-label cs_fs_14 cs_medium">Kullanıcı Adı</label>
                            <input
                                type="text"
                                className="form-control cs_fs_14"
                                value={editingComment.name}
                                onChange={(e) => setEditingComment({ ...editingComment, name: e.target.value })}
                            />
                        </div>
                        <div className="mb-3">
                            <label className="form-label cs_fs_14 cs_medium">Yorum Metni</label>
                            <textarea
                                className="form-control cs_fs_14"
                                rows={4}
                                value={editingComment.message}
                                onChange={(e) => setEditingComment({ ...editingComment, message: e.target.value })}
                            ></textarea>
                        </div>
                        <div className="d-flex justify-content-end gap-2 mt-4">
                            <button className="btn btn-light cs_radius_50 px-4" onClick={() => setEditingComment(null)}>İptal</button>
                            <button className="btn btn-primary cs_radius_50 px-4" onClick={handleSave}>Kaydet</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
