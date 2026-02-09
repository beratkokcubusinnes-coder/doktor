"use client";

import { useParams } from "next/navigation";
import { useServices } from "@/contexts/ServiceContext";
import { useLanguage } from "@/contexts/LanguageContext";
import { useAdminProfile } from "@/contexts/AdminProfileContext";
import Link from "next/link";
import TableOfContents from "@/components/TableOfContents";
import { processContentWithTOC } from "@/utils/toc";

import ContactForm from "@/components/ContactForm";
import CommentList from "@/components/CommentList";
import SEOManager from "@/components/SEOManager";

export default function ServiceDetailPage() {
    const { slug } = useParams();
    const { getServiceBySlug, services } = useServices();
    const { t, language } = useLanguage();
    const { profile: adminProfile } = useAdminProfile();
    const lp = (path: string) => `/${language}${path.startsWith('/') ? path : '/' + path}`;

    const service = getServiceBySlug(slug as string);

    if (!service) {
        return (
            <div className="container text-center py-5 my-5">
                <h2 className="cs_fs_40 cs_bold mb-4 mt-5 pt-5">{t('blog.noPostFound')}</h2>
                <Link href="/" className="cs_btn cs_style_1 cs_accent_bg text-white px-5 py-3 cs_radius_100 cs_semibold">{t('nav.home')}</Link>
            </div>
        );
    }

    // Use admin profile name if available, otherwise fallback to service author
    const authorName = adminProfile?.name || service.author || 'Dr. Medixal';
    const authorAvatar = adminProfile?.avatar;
    const authorInitials = authorName.split(' ').map(n => n[0]).join('').toUpperCase();

    // Translate dynamic content
    const title = (language !== 'tr' && service.translations?.[language as 'en' | 'ru' | 'de' | 'ar']?.title) || service.title;
    const content = (language !== 'tr' && service.translations?.[language as 'en' | 'ru' | 'de' | 'ar']?.content) || service.content;

    const otherServices = services
        .filter(s => s.id !== service.id)
        .slice(0, 5)
        .map(s => ({
            ...s,
            title: (language !== 'tr' && s.translations?.[language as 'en' | 'ru' | 'de' | 'ar']?.title) || s.title
        }));

    return (
        <div className="cs_service_details_v2">
            <SEOManager
                customTitle={`${title} - Medixal Hizmetler`}
                customDescription={service.description}
                customImage={service.image}
            />


            {/* Page Header */}
            <section className="cs_page_heading cs_bg_filed" style={{ backgroundImage: 'url(/assets/img/page_heading_bg.jpg)' }}>
                <div className="container">
                    <div className="cs_page_heading_in">
                        <h1 className="cs_page_heading_title cs_fs_48 cs_white_color">{title}</h1>
                        <div className="cs_fs_18 cs_white_color cs_heading_font d-flex align-items-center gap-2">
                            <Link href={lp('/')}>{t('nav.home')}</Link>
                            <span>/</span>
                            <Link href={lp('/hizmetler')}>{t('nav.services')}</Link>
                            <span>/</span>
                            <span>{title}</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Service Details Section */}
            <div className="cs_height_120 cs_height_lg_80"></div>
            <div className="container">
                <div className="row cs_gap_y_40">
                    <div className="col-lg-8">
                        <article className="cs_service_details">
                            {service.image && (
                                <div className="cs_details_thumb mb-5 cs_radius_20 overflow-hidden shadow-sm">
                                    <img src={service.image} alt={title} className="w-100 object-fit-cover" style={{ maxHeight: '600px' }} />
                                </div>
                            )}

                            {/* Spaced Metadata: Author Left, Date Far Right */}
                            <div className="cs_metadata_wrapper mb-4" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', borderBottom: '1px solid #f1f5f9', paddingBottom: '15px' }}>
                                {/* Left Side Group */}
                                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                    {authorAvatar ? (
                                        <img src={authorAvatar} alt={authorName} style={{ width: '38px', height: '38px', borderRadius: '50%', objectFit: 'cover', display: 'block' }} />
                                    ) : (
                                        <div className="cs_author_avatar cs_center cs_accent_bg text-white cs_bold cs_fs_12" style={{ width: '38px', height: '38px', borderRadius: '50%' }}>
                                            {authorInitials}
                                        </div>
                                    )}
                                    <h4 className="cs_bold cs_heading_color cs_fs_18 mb-0" style={{ lineHeight: '1', display: 'flex', alignItems: 'center' }}>{authorName}</h4>
                                </div>

                                {/* Right Side Group - Pushed to the End */}
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#64748b' }}>
                                    <i className="fa-regular fa-calendar-check cs_accent_color" style={{ fontSize: '16px' }}></i>
                                    <span className="cs_fs_14 cs_medium">
                                        {new Date(service.updatedAt || service.createdAt || Date.now()).toLocaleDateString(language === 'tr' ? 'tr-TR' : 'en-US', { day: 'numeric', month: 'long', year: 'numeric' })}
                                    </span>
                                </div>
                            </div>

                            <h2 className="cs_fs_48 cs_bold mb-4">{title}</h2>

                            {/* Dynamic Content Rendering */}
                            <div className="cs_article_rich_content cs_fs_18 lh-lg text-dark">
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


                            {/* Interaction Area */}
                            <div className="cs_contact_box mt-5">
                                <CommentList serviceSlug={service.slug} />

                                <div className="cs_height_50"></div>

                                <h3 className="cs_fs_42 cs_bold mb-4 text-start">{t('nav.contact')}</h3>
                                <div className="p-4 cs_radius_20 border" style={{ background: '#fcfdfe' }}>
                                    <ContactForm serviceSlug={service.slug} />
                                </div>
                            </div>
                        </article>
                    </div>

                    {/* Sidebar */}
                    <aside className="col-lg-4">
                        <div className="cs_sidebar cs_style_2 position-sticky" style={{ top: '100px' }}>
                            <div className="cs_sidebar_widget cs_type_1 cs_heading_font">
                                <h3 className="cs_fs_24 cs_bold mb-4 border-bottom pb-2">{t('services.relatedServices').toUpperCase()}</h3>
                                <ul className="cs_btn_list cs_mp0 list-unstyled">
                                    {otherServices.map((s) => (
                                        <li key={s.id} className="mb-2">
                                            <Link href={lp(`/hizmetler/${s.slug}`)} className="d-flex justify-content-between align-items-center p-3 cs_radius_100 border text-decoration-none cs_heading_color hover-bg-primary transition-all">
                                                <span className="cs_semibold text-uppercase">{s.title}</span>
                                                <i className="fa-solid fa-arrow-right"></i>
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="cs_card cs_style_9 cs_accent_bg cs_radius_20 p-5 mt-5 shadow-lg text-white">
                                <h4 className="cs_fs_24 cs_bold text-white mb-2">{t('hero.appointment')}</h4>
                                <h3 className="cs_fs_30 cs_medium text-white-50 mb-4">{t('hero.subtitle')}</h3>
                                <p className="mb-4">{t('process.subtitle')}</p>
                                <Link href={lp('/randevu')} className="cs_center cs_radius_50 bg-white text-primary" style={{ width: '60px', height: '60px', fontSize: '24px' }}>
                                    <i className="fa-solid fa-arrow-right-long"></i>
                                </Link>
                            </div>
                        </div>
                    </aside>
                </div>
            </div>
            <div className="cs_height_120 cs_height_lg_80"></div>

            <style jsx global>{`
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
                    background: rgba(0,0,0,0.4);
                }
                .cs_page_heading_in { position: relative; z-index: 1; }
                
                .hover-bg-primary:hover {
                    background-color: #0077D4 !important;
                    color: white !important;
                    border-color: #0077D4 !important;
                }
                
                /* Tiptap Content Styling */
                .cs_article_rich_content h2 { font-size: 32px; font-weight: 700; margin: 40px 0 20px; color: #0f172a; }
                .cs_article_rich_content h3 { font-size: 26px; font-weight: 700; margin: 30px 0 15px; color: #1e293b; }
                .cs_article_rich_content p { margin-bottom: 25px; }

                .breadcrumb-item + .breadcrumb-item::before {
                    color: #fff;
                    content: "/";
                    padding: 0 10px;
                }
                .breadcrumb-item a::after { content: none !important; }
            `}</style>
        </div>
    );
}
