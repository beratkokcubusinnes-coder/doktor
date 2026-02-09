"use client";

import { useComments } from "../contexts/CommentContext";

interface CommentListProps {
    serviceSlug: string;
}

export default function CommentList({ serviceSlug }: CommentListProps) {
    const { getCommentsBySlug } = useComments();
    const serviceComments = getCommentsBySlug(serviceSlug);

    if (serviceComments.length === 0) return null;

    // Get initial for avatar
    const getInitial = (name: string) => {
        return name ? name.charAt(0).toUpperCase() : '?';
    };

    return (
        <div className="cs_comments_area mt-5">
            <h3 className="cs_fs_28 cs_bold mb-4">{serviceComments.length} Yorum Yapıldı</h3>
            <ul className="cs_comment_list list-unstyled p-0">
                {serviceComments.map((comment) => (
                    <li key={comment.id} className="cs_comment_item mb-4 d-flex gap-3 p-4 cs_radius_20 bg-white border border-light-subtle shadow-sm transition-all hover-shadow">
                        {/* Avatar Section */}
                        <div className="cs_comment_avatar_wrapper flex-shrink-0">
                            <div className="cs_avatar_circle cs_center cs_radius_50 cs_accent_bg text-white cs_fs_20 cs_bold" style={{ width: '60px', height: '60px' }}>
                                {getInitial(comment.name)}
                            </div>
                        </div>

                        {/* Content Section */}
                        <div className="cs_comment_content flex-grow-1">
                            <div className="cs_comment_info d-flex justify-content-between align-items-center mb-2">
                                <h4 className="cs_fs_18 cs_bold mb-0 cs_heading_color">{comment.name}</h4>
                                <span className="cs_fs_13 text-muted bg-light px-2 py-1 cs_radius_5">
                                    <i className="fa-regular fa-clock me-1"></i>
                                    {new Date(comment.date).toLocaleDateString('tr-TR', {
                                        day: 'numeric',
                                        month: 'long',
                                        year: 'numeric'
                                    })}
                                </span>
                            </div>
                            <p className="cs_comment_text mb-0 cs_fs_16 lh-base text-secondary">
                                {comment.message}
                            </p>

                            {comment.isAdminReply && (
                                <div className="cs_admin_reply mt-3 p-3 cs_radius_15 bg-light border-start border-primary border-4 position-relative">
                                    <div className="cs_admin_reply_badge position-absolute top-0 end-0 m-2">
                                        <span className="badge bg-primary text-white cs_fs_10">YÖNETİCİ</span>
                                    </div>
                                    <h5 className="cs_fs_15 cs_bold mb-1 cs_accent_color">Dr. Medixal Yanıtı</h5>
                                    <p className="mb-0 cs_fs_14 text-muted italic">Geri bildiriminiz ve değerli yorumunuz için teşekkür ederiz. Sağlıklı günler dileriz.</p>
                                </div>
                            )}
                        </div>
                    </li>
                ))}
            </ul>

            <style jsx>{`
                .hover-shadow:hover {
                    box-shadow: 0 10px 25px rgba(0, 119, 212, 0.08) !important;
                    transform: translateY(-2px);
                }
                .cs_avatar_circle {
                    background: linear-gradient(135deg, #0077D4 0%, #00a3ff 100%);
                    box-shadow: 0 4px 10px rgba(0, 119, 212, 0.2);
                }
                .italic { font-style: italic; }
            `}</style>
        </div>
    );
}
