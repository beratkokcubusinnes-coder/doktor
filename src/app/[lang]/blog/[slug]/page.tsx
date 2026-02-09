"use client";

import { useBlog } from "@/contexts/BlogContext";
import { useParams } from "next/navigation";
import Link from "next/link";
import { useLanguage } from "@/contexts/LanguageContext";
import { useComments } from "@/contexts/CommentContext";
import { useState } from "react";
import SEOManager from "@/components/SEOManager";
import TableOfContents from "@/components/TableOfContents";
import { processContentWithTOC } from "@/utils/toc";

export default function BlogDetailPage() {
    const { slug } = useParams();
    const { getPostBySlug, posts } = useBlog();
    const { getCommentsBySlug, addComment } = useComments();
    const { t, language } = useLanguage();
    const lp = (path: string) => `/${language}${path.startsWith('/') ? path : '/' + path}`;
    const post = getPostBySlug(slug as string);

    const [commentData, setCommentData] = useState({
        name: "",
        email: "",
        message: ""
    });

    if (!post) {
        return (
            <div className="container py-5 text-center">
                <h2>{t('blog.noPostFound')}</h2>
                <Link href={lp('/blog')} className="cs_btn cs_style_1 cs_accent_bg text-white mt-4 cs_radius_100 px-4 py-2">
                    {t('blog.backToServices')}
                </Link>
            </div>
        );
    }

    // Translate dynamic content
    const title = (language !== 'tr' && post.translations?.[language as 'en' | 'ru' | 'de' | 'ar']?.title) || post.title;
    const content = (language !== 'tr' && post.translations?.[language as 'en' | 'ru' | 'de' | 'ar']?.content) || post.content;

    const postComments = getCommentsBySlug(slug as string);

    // Prev/Next Navigation
    const currentIndex = posts.findIndex(p => p.id === post.id);
    const prevPost = currentIndex < posts.length - 1 ? posts[currentIndex + 1] : null;
    const nextPost = currentIndex > 0 ? posts[currentIndex - 1] : null;

    const recentPosts = posts
        .filter(p => p.id !== post.id && p.status === 'Yayımlandı')
        .slice(0, 3)
        .map(p => ({
            ...p,
            title: (language !== 'tr' && p.translations?.[language as 'en' | 'ru' | 'de' | 'ar']?.title) || p.title
        }));

    const handleCommentSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        addComment({
            ...commentData,
            serviceSlug: slug as string
        });
        setCommentData({ name: "", email: "", message: "" });
        alert(t('blog.commentSuccess'));
    };

    return (
        <div className="cs_blog_details_page">
            <SEOManager
                customTitle={`${title} - Medixal Blog`}
                customDescription={post.excerpt}
                customImage={post.image}
            />
            {/* Page Header */}
            <section className="cs_page_heading cs_center cs_bg_filed" style={{ backgroundImage: 'url(/assets/img/page_heading_bg.jpg)' }}>
                <div className="container">
                    <div className="cs_page_heading_in">
                        <h1 className="cs_page_heading_title cs_fs_48 cs_white_color">{title}</h1>
                        <ol className="breadcrumb cs_fs_20 cs_white_color cs_heading_font">
                            <li className="breadcrumb-item"><Link href={lp('/')}>{t('nav.home')}</Link></li>
                            <li className="breadcrumb-item"><Link href={lp('/blog')}>{t('nav.blog')}</Link></li>
                            <li className="breadcrumb-item active text-truncate" style={{ maxWidth: '200px' }}>{title}</li>
                        </ol>
                    </div>
                </div>
            </section>

            <div className="cs_height_120 cs_height_lg_80"></div>
            <div className="container">
                <div className="row">
                    <div className="col-lg-8">
                        <article className="cs_post_details cs_style_1">
                            <div className="cs_post_thumbnail cs_radius_20 overflow-hidden mb-4">
                                <img src={post.image || '/assets/img/post_details_1.jpeg'} alt={title} className="w-100" style={{ maxHeight: '500px', objectFit: 'cover' }} />
                            </div>

                            <ul className="cs_post_meta cs_fs_14 cs_accent_color list-unstyled d-flex gap-4 mb-4">
                                <li><i className="fa-solid fa-calendar me-2"></i>{new Date(post.date).toLocaleDateString(language === 'tr' ? 'tr-TR' : 'en-US')}</li>
                                <li><i className="fa-solid fa-bookmark me-2"></i>{post.category}</li>
                                <li><i className="fa-solid fa-user me-2"></i>{post.author}</li>
                            </ul>

                            <hr className="opacity-10 mb-5" />

                            <div className="cs_post_content cs_fs_18 mb-5">
                                {(() => {
                                    const { firstPart, secondPart, hasTOC } = processContentWithTOC(content);
                                    return (
                                        <>
                                            <div dangerouslySetInnerHTML={{ __html: firstPart }} />
                                            {hasTOC && <TableOfContents content={content} />}
                                            <div dangerouslySetInnerHTML={{ __html: secondPart }} />
                                        </>
                                    );
                                })()}
                            </div>

                            <div className="cs_tag_list cs_type_1 cs_fs_14 cs_heading_font cs_accent_color mb-5">
                                <a href="#" className="cs_tag_link cs_gray_bg cs_radius_6">{post.category}</a>
                                <a href="#" className="cs_tag_link cs_gray_bg cs_radius_6">{t('footer.contact')}</a>
                                <a href="#" className="cs_tag_link cs_gray_bg cs_radius_6">Medixal</a>
                            </div>

                            <div className="cs_btn_group cs_style_1 cs_semibold cs_heading_color">
                                {prevPost ? (
                                    <Link href={lp(`/blog/${prevPost.slug}`)}><i className="fa-solid fa-arrow-left-long"></i>{t('blog.prevPost')}</Link>
                                ) : <div />}
                                {nextPost ? (
                                    <Link href={lp(`/blog/${nextPost.slug}`)}>{t('blog.nextPost')}<i className="fa-solid fa-arrow-right-long"></i></Link>
                                ) : <div />}
                            </div>

                            <div className="cs_height_80 cs_height_lg_60"></div>

                            <h2 className="cs_reply_title cs_fs_24 cs_semibold cs_accent_color">{postComments.length} {t('blog.commentsCount')}</h2>
                            <ul className="cs_comment_list cs_heading_font cs_mp0 list-unstyled">
                                {postComments.map((comment) => {
                                    const initials = comment.name.split(' ').map(n => n[0]).join('').toUpperCase();
                                    return (
                                        <li key={comment.id} className="cs_comment_body mb-4">
                                            <div className="cs_comment_thumbnail cs_radius_5 bg-light cs_center cs_fs_18 cs_bold text-primary" style={{ width: '60px', height: '60px', flexShrink: 0 }}>
                                                {initials}
                                            </div>
                                            <div className="cs_comment_info ms-3">
                                                <h3 className="cs_fs_18 cs_bold mb-1">{comment.name}</h3>
                                                <p className="mb-2">{comment.message}</p>
                                                <div className="cs_comment_meta_wrapper d-flex align-items-center gap-3">
                                                    <div className="cs_comment_date cs_fs_14 text-muted">
                                                        {new Date(comment.date).toLocaleDateString(language === 'tr' ? 'tr-TR' : 'en-US', { day: '2-digit', month: 'long', year: 'numeric' })}
                                                    </div>
                                                </div>
                                            </div>
                                        </li>
                                    )
                                })}
                            </ul>

                            <div className="cs_height_50 cs_height_lg_40"></div>
                            <h2 className="cs_reply_heading cs_fs_24 cs_semibold cs_accent_color" id="reply-form">{t('blog.leaveComment')}</h2>
                            <form className="cs_reply_form row cs_gap_y_24 cs_heading_font" onSubmit={handleCommentSubmit}>
                                <div className="col-md-6 mb-3">
                                    <input
                                        type="text"
                                        placeholder={t('contact.name')}
                                        className="form-control cs_form_field p-3"
                                        value={commentData.name}
                                        onChange={(e) => setCommentData({ ...commentData, name: e.target.value })}
                                        required
                                    />
                                </div>
                                <div className="col-md-6 mb-3">
                                    <input
                                        type="email"
                                        placeholder={t('contact.email')}
                                        className="form-control cs_form_field p-3"
                                        value={commentData.email}
                                        onChange={(e) => setCommentData({ ...commentData, email: e.target.value })}
                                        required
                                    />
                                </div>
                                <div className="col-md-12 mb-3">
                                    <textarea
                                        rows={6}
                                        placeholder={t('contact.message')}
                                        className="form-control cs_form_field p-3"
                                        value={commentData.message}
                                        onChange={(e) => setCommentData({ ...commentData, message: e.target.value })}
                                        required
                                    ></textarea>
                                </div>
                                <div className="col-md-12">
                                    <button type="submit" className="cs_btn cs_style_1 cs_accent_bg cs_fs_18 cs_semibold cs_radius_6 py-3 px-5 text-white border-0">
                                        <span className="cs_btn_text">{t('blog.submitComment')}</span>
                                    </button>
                                </div>
                            </form>

                            <div className="cs_height_100"></div>

                            <div className="cs_author_box p-4 cs_radius_20 bg-light d-flex gap-4 align-items-center mb-5">
                                <div className="cs_author_avatar cs_radius_50 bg-white cs_center cs_fs_24 cs_bold text-primary shadow-sm" style={{ width: '80px', height: '80px', flexShrink: 0 }}>
                                    {post.author.split(' ').map(n => n[0]).join('')}
                                </div>
                                <div className="cs_author_info">
                                    <h4 className="cs_fs_20 cs_bold mb-1">{post.author}</h4>
                                    <p className="text-muted mb-0 cs_fs_14">Medixal Göz Sağlığı Merkezi Uzman Doktoru. Alanında uzun yıllara dayanan deneyime sahiptir.</p>
                                </div>
                            </div>
                        </article>
                    </div>

                    <aside className="col-lg-4 ps-lg-5">
                        <div className="cs_sidebar cs_style_1">
                            {/* Search Widget */}
                            <div className="cs_sidebar_widget p-4 cs_radius_20 bg-light mb-4">
                                <h3 className="cs_sidebar_title cs_fs_20 cs_bold mb-3">{t('nav.search') || 'Arama'}</h3>
                                <div className="position-relative">
                                    <input type="text" placeholder={t('blog.searchPlaceholder')} className="form-control cs_radius_10 ps-4 py-2 border-0" />
                                    <i className="fa-solid fa-magnifying-glass position-absolute text-muted" style={{ right: '15px', top: '50%', transform: 'translateY(-50%)' }}></i>
                                </div>
                            </div>

                            {/* Recent Posts Widget */}
                            <div className="cs_sidebar_widget p-4 cs_radius_20 bg-light mb-4">
                                <h3 className="cs_sidebar_title cs_fs_20 cs_bold mb-3">{t('blog.recentPosts')}</h3>
                                <div className="cs_recent_posts">
                                    {recentPosts.map(p => (
                                        <div key={p.id} className="d-flex gap-3 mb-3 pb-3 border-bottom border-white border-opacity-50 last-child-border-0">
                                            <Link href={lp(`/blog/${p.slug}`)} className="flex-shrink-0">
                                                <img src={p.image} alt="" style={{ width: '80px', height: '60px', objectFit: 'cover', borderRadius: '10px' }} />
                                            </Link>
                                            <div className="cs_recent_post_info">
                                                <h4 className="cs_fs_15 cs_semibold mb-1 line-clamp-2">
                                                    <Link href={lp(`/blog/${p.slug}`)} className="text-dark text-decoration-none hover-primary">{p.title}</Link>
                                                </h4>
                                                <span className="cs_fs_12 text-muted">{new Date(p.date).toLocaleDateString(language === 'tr' ? 'tr-TR' : 'en-US')}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Category Widget */}
                            <div className="cs_sidebar_widget p-4 cs_radius_20 bg-light">
                                <h3 className="cs_sidebar_title cs_fs_20 cs_bold mb-3">{t('blog.categories')}</h3>
                                <ul className="list-unstyled p-0 m-0">
                                    {['Göz Bakımı', 'Cerrahi', 'Teknoloji', 'Genel'].map(cat => (
                                        <li key={cat} className="mb-2">
                                            <a href="#" className="d-flex justify-content-between text-decoration-none text-muted hover-primary">
                                                <span>{cat}</span>
                                                <span className="badge bg-white text-dark cs_radius_50">12</span>
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </aside>
                </div>
            </div>
            <div className="cs_height_120 cs_height_lg_80"></div>

            <style jsx>{`
                .cs_page_heading {
                    padding: 120px 0;
                    background-size: cover;
                    background-position: center;
                    position: relative;
                }
                .cs_page_heading::before {
                    content: '';
                    position: absolute;
                    top:0; left:0; right:0; bottom:0;
                    background: rgba(0,0,0,0.5);
                }
                .cs_page_heading_in { position: relative; z-index: 1; }
                
                .cs_post_content :global(h2) { font-weight: 700; margin: 30px 0 20px; color: #132573; }
                .cs_post_content :global(p) { line-height: 1.8; margin-bottom: 20px; color: #64748b; }
                
                .hover-primary:hover { color: #0077D4 !important; }
                
                .line-clamp-2 {
                    display: -webkit-box;
                    -webkit-line-clamp: 2;
                    -webkit-box-orient: vertical;
                    overflow: hidden;
                }
                
                .last-child-border-0:last-child { border-bottom: 0 !important; margin-bottom: 0 !important; padding-bottom: 0 !important; }
            `}</style>
        </div>
    );
}
