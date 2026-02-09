"use client";

import { useBlog } from "@/contexts/BlogContext";
import { useLanguage } from "@/contexts/LanguageContext";
import Link from "next/link";
import SEOManager from "@/components/SEOManager";

export default function BlogPage() {
    const { posts } = useBlog();
    const { t, language } = useLanguage();
    const lp = (path: string) => `/${language}${path.startsWith('/') ? path : '/' + path}`;

    const publishedPosts = posts.filter(post => post.status === 'Yayımlandı');

    return (
        <div className="cs_blog_page">
            <SEOManager page="blog" />
            {/* Page Header */}
            <section className="cs_page_heading cs_bg_filed" style={{ backgroundImage: 'url(/assets/img/page_heading_bg.jpg)' }}>
                <div className="container">
                    <div className="cs_page_heading_in">
                        <h1 className="cs_page_heading_title cs_fs_48 cs_white_color">{t('blog.pageTitle')}</h1>
                        <div className="cs_fs_20 cs_white_color cs_heading_font d-flex align-items-center gap-2">
                            <Link href={lp('/')}>{t('nav.home')}</Link>
                            <span>/</span>
                            <span>{t('nav.blog')}</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Blog Section */}
            <div className="cs_height_120 cs_height_lg_80"></div>
            <div className="container">
                <div className="row cs_row_gap_30 cs_gap_y_40">
                    {publishedPosts.map((post) => {
                        // Translate dynamic content
                        const title = (language !== 'tr' && post.translations?.[language as 'en' | 'ru' | 'de' | 'ar']?.title) || post.title;
                        const excerpt = (language !== 'tr' && post.translations?.[language as 'en' | 'ru' | 'de' | 'ar']?.excerpt) || post.excerpt;

                        return (
                            <div key={post.id} className="col-lg-4">
                                <article className="cs_post cs_style_1 h-100 shadow-sm transition-all hover-shadow" style={{ borderRadius: '20px', overflow: 'hidden', background: 'white' }}>
                                    <Link href={lp(`/blog/${post.slug}`)} className="cs_post_thumbnail d-block">
                                        <img src={post.image || '/assets/img/post_1.jpeg'} alt={title} style={{ height: '250px', objectFit: 'cover', width: '100%' }} />
                                    </Link>
                                    <div className="cs_post_info p-4">
                                        <div className="cs_post_meta cs_fs_14 cs_accent_color mb-2">
                                            {new Date(post.date).toLocaleDateString(language === 'tr' ? 'tr-TR' : 'en-US', { day: '2-digit', month: 'long', year: 'numeric' })}
                                        </div>
                                        <h3 className="cs_post_title cs_fs_28 cs_semibold mb-3">
                                            <Link href={lp(`/blog/${post.slug}`)}>{title}</Link>
                                        </h3>
                                        <p className="cs_post_excerpt text-muted mb-4 line-clamp-3">
                                            {excerpt}
                                        </p>
                                        <Link href={lp(`/blog/${post.slug}`)} className="cs_text_btn cs_fs_18 cs_heading_color cs_semibold cs_accent_color_hover">
                                            <span>{t('blog.readMore')}</span>
                                            <div className="cs_text_btn_icon cs_center">
                                                <span><i className="fa-solid fa-arrow-right-long"></i></span>
                                                <span><i className="fa-solid fa-arrow-right-long"></i></span>
                                            </div>
                                        </Link>
                                    </div>
                                </article>
                            </div>
                        );
                    })}
                </div>

                {publishedPosts.length === 0 && (
                    <div className="text-center py-5">
                        <h3 className="text-muted">{t('blog.noPostFound')}</h3>
                    </div>
                )}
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
                
                .hover-shadow:hover {
                    transform: translateY(-10px);
                    box-shadow: 0 20px 40px rgba(0,0,0,0.1) !important;
                }
                
                .cs_post_title a {
                    color: inherit;
                    text-decoration: none;
                    transition: color 0.3s ease;
                }
                
                .cs_post_title a:hover {
                    color: #0077D4;
                }
                
                .line-clamp-3 {
                    display: -webkit-box;
                    -webkit-line-clamp: 3;
                    -webkit-box-orient: vertical;
                    overflow: hidden;
                }

                .cs_accent_color_hover:hover {
                    color: #0077D4 !important;
                }
            `}</style>
        </div>
    );
}
