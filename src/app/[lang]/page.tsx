"use client";

import Hero from "../../components/Hero";
import HomeAppointmentSection from "../../components/HomeAppointmentSection";
import Link from "next/link";
import { useLanguage } from "../../contexts/LanguageContext";
import { useServices } from "../../contexts/ServiceContext";
import { useBlog } from "../../contexts/BlogContext";
import SEOManager from "../../components/SEOManager";

export default function Home() {
  const { t, language, translations } = useLanguage();
  const { services } = useServices();
  const lp = (path: string) => `/${language}${path.startsWith('/') ? path : '/' + path}`;

  // Get first 3 services or use defaults if empty
  const homeServices = services.length > 0 ? services.slice(0, 3) : [
    { title: t('services.exam'), slug: 'goz-muayenesi', description: t('services.examDesc'), icon: 'fa-stethoscope' },
    { title: t('services.retina'), slug: 'retina-hastaliklari', description: t('services.retinaDesc'), icon: 'fa-eye' },
    { title: t('services.dryEye'), slug: 'goz-kurulugu', description: t('services.dryEyeDesc'), icon: 'fa-droplet' },
  ];
  return (
    <main>
      <SEOManager page="home" />
      {/* Hero Section */}
      <Hero />


      {/* About Section */}
      <section className="cs_about cs_style_1 cs_type_1 cs_hide_before_after position-relative">
        <div className="cs_height_120 cs_height_lg_80"></div>
        <div className="container">
          <div className="row align-items-center cs_gap_y_40">
            <div className="col-lg-6">
              <div className="cs_about_thumbnail">
                <div className="cs_about_thumbnail_1 cs_hide_before_after">
                  <img src={t('settings.home.about.img1')} alt="About" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  <a href="https://www.youtube.com/embed/rRid6GCJtgc" className="cs_player_btn cs_style_2 cs_center cs_video_open">
                    <span></span>
                  </a>
                  <div className="cs_about_thumbnailnail_shape_1"></div>
                  <div className="cs_about_shape_8 position-absolute">
                    <img src="/assets/img/about_shape_5.png" alt="Shape Image" />
                  </div>
                </div>
                <div className="cs_about_thumbnail_2">
                  <img src={t('settings.home.about.img2')} alt="About Image" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
              </div>
            </div>
            <div className="col-lg-6 wow fadeInRight" data-wow-duration="0.9s" data-wow-delay="0.25s">
              <div className="cs_about_content">
                <div className="cs_section_heading cs_style_1">
                  <p className="cs_section_subtitle cs_fs_18 cs_semibold cs_accent_color cs_heading_font">{t('about.subtitle')}</p>
                  <h2 className="cs_section_title cs_fs_48 mb-0">
                    {t('about.title')} <span className="cs_accent_color">{t('about.titleHighlight')}</span>
                  </h2>
                </div>
                <p className="cs_about_text">
                  {t('about.description')}
                </p>
                <ul className="cs_list cs_style_3 cs_fs_18 cs_semibold cs_heading_color cs_mp0">
                  <li><i className="fa-solid fa-check"></i><span>{t('about.certified')}</span></li>
                  <li><i className="fa-solid fa-check"></i><span>{t('about.support')}</span></li>
                  <li><i className="fa-solid fa-check"></i><span>{t('about.technology')}</span></li>
                  <li><i className="fa-solid fa-check"></i><span>{t('about.quality')}</span></li>
                  <li><i className="fa-solid fa-check"></i><span>{t('about.guarantee')}</span></li>
                  <li><i className="fa-solid fa-check"></i><span>{t('about.team')}</span></li>
                </ul>
                <Link href={`/${language}/hakkimizda`} className="cs_btn cs_style_1 cs_fs_18 cs_semibold cs_accent_bg cs_radius_100">
                  <span className="cs_btn_text">{t('about.learnMore')}</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
        <div className="cs_height_120 cs_height_lg_80"></div>
      </section>

      {/* Service Section */}
      <section className="cs_service_area cs_type_1">
        <div className="cs_height_120 cs_height_lg_80"></div>
        <div className="container">
          <div className="cs_section_heading cs_style_1 cs_type_1 wow fadeInUp" data-wow-duration="0.9s" data-wow-delay="0.25s">
            <div className="cs_section_heading_left">
              <p className="cs_section_subtitle cs_fs_18 cs_semibold cs_accent_color cs_heading_font">{t('services.subtitle')}</p>
              <h2 className="cs_section_title cs_fs_48 mb-0">{t('services.title')}</h2>
            </div>
            <div className="cs_section_heading_right cs_heading_color text-end">
              {t('services.description')}
            </div>
          </div>
          <div className="cs_height_50 cs_height_lg_40"></div>
          <div className="row cs_row_gap_30 cs_gap_y_30">
            {(() => {
              const dict = (translations[language] && typeof translations[language] === 'object') ? translations[language] : translations;
              // Identify dynamic service cards
              const serviceKeys = Object.keys(dict || {}).filter(k => /^services\.card\.\d+\.title$/.test(k));
              const serviceIds = serviceKeys.map(k => {
                const match = k.match(/\d+/);
                return match ? parseInt(match[0]) : 0;
              }).filter(id => id > 0).sort((a, b) => a - b);

              // If dynamic keys exist, use them. Otherwise fallback to default 3 services since we know they exist in the file.
              const itemsToRender = serviceIds.length > 0 ? serviceIds : [1, 2, 3];

              return itemsToRender.map(id => {
                const title = t(`services.card.${id}.title`);
                const desc = t(`services.card.${id}.desc`);
                const slug = t(`services.card.${id}.slug`);
                const icon = t(`services.card.${id}.icon`);

                return (
                  <div key={id} className="col-lg-4">
                    <div className="cs_iconbox cs_style_center text-center p-5 h-100 transition-all hover-translate-y"
                      style={{
                        background: '#fff',
                        borderRadius: '40px',
                        boxShadow: '0 20px 50px rgba(0,0,0,0.04)',
                        border: '1px solid #f0f3f5'
                      }}>
                      <div className="cs_iconbox_icon mb-4 cs_center mx-auto"
                        style={{
                          width: '140px',
                          height: '140px',
                          background: 'linear-gradient(135deg, #f0f7ff 0%, #e6f0ff 100%)',
                          borderRadius: '35px',
                          transform: 'rotate(-5deg)'
                        }}>
                        <i className={`fa-solid ${icon || 'fa-stethoscope'} cs_fs_64 cs_accent_color`} style={{ transform: 'rotate(5deg)' }}></i>
                      </div>
                      <h3 className="cs_iconbox_title cs_fs_28 cs_semibold mb-3">
                        <Link href={lp(`/hizmetler/${slug}`)} className="text-dark hover-accent">{title}</Link>
                      </h3>
                      <p className="cs_iconbox_subtitle cs_fs_17 cs_heading_color mb-4 opacity-75 leading-relaxed">
                        {desc}
                      </p>
                      <Link href={lp(`/hizmetler/${slug}`)} className="cs_iconbox_btn cs_fs_18 cs_semibold cs_accent_color d-inline-flex align-items-center gap-2 transition-all group">
                        <span>{t('blog.readMore')}</span>
                        <i className="fa-solid fa-chevron-right transition-transform group-hover-translate-x-1"></i>
                      </Link>
                    </div>
                  </div>
                );
              });
            })()}
          </div>
          <div className="cs_height_50 cs_height_lg_40"></div>
          <div className="cs_center">
            <a href="#" className="cs_btn cs_style_1 cs_fs_18 cs_semibold cs_accent_bg cs_radius_100">
              <span className="cs_btn_text">{t('services.moreServices')}</span>
            </a>
          </div>
        </div>
        <div className="cs_height_120 cs_height_lg_80"></div>
      </section>

      {/* Work Process Section */}
      <section className="position-relative">
        <div className="cs_height_120 cs_height_lg_80"></div>
        <div className="container">
          <div className="cs_section_heading cs_style_1 cs_text_center wow fadeInUp" data-wow-duration="0.9s" data-wow-delay="0.25s">
            <p className="cs_section_subtitle cs_fs_18 cs_semibold cs_accent_color cs_heading_font">{t('process.subtitle')}</p>
            <h2 className="cs_section_title cs_fs_48 mb-0">{t('process.title')}</h2>
          </div>
          <div className="cs_height_50 cs_height_lg_40"></div>
          <div className="row cs_row_gap_30 cs_gap_y_30">
            <div className="col-lg-4">
              <div className="cs_card cs_style_5">
                <div className="cs_card_thumbnail cs_center cs_radius_50">
                  <img src="/assets/img/card_img_1.png" alt="Image" />
                </div>
                <div className="cs_card_info">
                  <h3 className="cs_card_title cs_fs_32">{t('process.step1')}</h3>
                  <p className="cs_card_subtitle cs_heading_color mb-0">
                    {t('process.step1Desc')}
                  </p>
                </div>
              </div>
            </div>
            <div className="col-lg-4">
              <div className="cs_card cs_style_5">
                <div className="cs_card_thumbnail cs_center cs_radius_50">
                  <img src="/assets/img/card_img_2.png" alt="Image" />
                </div>
                <div className="cs_card_info">
                  <h3 className="cs_card_title cs_fs_32">{t('process.step2')}</h3>
                  <p className="cs_card_subtitle cs_heading_color mb-0">
                    {t('process.step2Desc')}
                  </p>
                </div>
              </div>
            </div>
            <div className="col-lg-4">
              <div className="cs_card cs_style_5">
                <div className="cs_card_thumbnail cs_center cs_radius_50">
                  <img src="/assets/img/card_img_3.png" alt="Image" />
                </div>
                <div className="cs_card_info">
                  <h3 className="cs_card_title cs_fs_32">{t('process.step3')}</h3>
                  <p className="cs_card_subtitle cs_heading_color mb-0">
                    {t('process.step3Desc')}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="cs_height_120 cs_height_lg_80"></div>
      </section>

      {/* Video Section */}
      <div
        className="cs_video_section cs_style_3 cs_bg_filed"
        style={{
          backgroundImage: `url(${t('settings.home.video.bg')})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <a href="https://www.youtube.com/embed/rRid6GCJtgc" className="cs_player_btn cs_style_2 cs_center cs_video_open">
          <span></span>
        </a>
      </div>

      {/* Appointment Section */}
      <HomeAppointmentSection />

      {/* FAQ Section */}
      <section className="position-relative">
        <div className="cs_height_120 cs_height_lg_80"></div>
        <div className="container">
          <div className="cs_section_heading cs_style_1 cs_text_center wow fadeInUp" data-wow-duration="0.9s" data-wow-delay="0.25s">
            <p className="cs_section_subtitle cs_fs_18 cs_semibold cs_accent_color cs_heading_font">{t('faq.subtitle')}</p>
            <h2 className="cs_section_title cs_fs_48 mb-0">{t('faq.title')}</h2>
          </div>
          <div className="cs_height_50 cs_height_lg_40"></div>
          <div className="row cs_row_gap_40">
            {/* Dynamic FAQ Rendering */}
            {(() => {
              // Safe dictionary access
              const dict = (translations[language] && typeof translations[language] === 'object')
                ? translations[language]
                : translations;

              const faqKeys = Object.keys(dict || {}).filter(k => /^faq\.q\d+$/.test(k));
              const faqIds = faqKeys.map(k => parseInt(k.replace('faq.q', ''))).sort((a, b) => a - b);
              const midPoint = Math.ceil(faqIds.length / 2);
              const leftFaqs = faqIds.slice(0, midPoint);
              const rightFaqs = faqIds.slice(midPoint);

              // Simple Accordion State Integration (Client-side)
              // Using a persistent functional approach for the toggle
              const toggleAccordion = (e: any) => {
                const item = e.currentTarget.closest('.cs_accordian');
                const body = item.querySelector('.cs_accordian_body');
                const wasActive = item.classList.contains('active');

                // Close all
                document.querySelectorAll('.cs_accordian').forEach(el => {
                  el.classList.remove('active');
                  (el.querySelector('.cs_accordian_body') as HTMLElement).style.display = 'none';
                });

                if (!wasActive) {
                  item.classList.add('active');
                  (body as HTMLElement).style.display = 'block';
                }
              };

              const renderFaqItem = (id: number, isActive: boolean = false) => (
                <div key={id} className={`cs_accordian cs_type_1 ${isActive ? 'active' : ''}`}>
                  <div className="cs_accordian_head" onClick={toggleAccordion} style={{ cursor: 'pointer' }}>
                    <h2 className="cs_accordian_title cs_fs_20 cs_semibold">{t(`faq.q${id}`)}</h2>
                    <span className="cs_accordian_toggle cs_center cs_radius_50"><i className="fa-solid fa-plus"></i></span>
                  </div>
                  <div className="cs_accordian_body cs_fs_18 cs_heading_color" style={{ display: isActive ? 'block' : 'none' }}>
                    <p>{t(`faq.a${id}`)}</p>
                  </div>
                </div>
              );

              return (
                <>
                  <div className="col-lg-6">
                    {leftFaqs.map((id, idx) => renderFaqItem(id, idx === 0))}
                  </div>
                  <div className="col-lg-6">
                    {rightFaqs.map(id => renderFaqItem(id, false))}
                  </div>
                </>
              );
            })()}
          </div>
        </div>
        <div className="cs_faq_shape_1 position-absolute">
          <img src="/assets/img/faq_shape_1.svg" alt="Shape" />
        </div>
        <div className="cs_height_120 cs_height_lg_80"></div>
      </section>


      {/* Testimonial Section */}
      <section className="cs_testimonial cs_style_1">
        <div className="cs_height_120 cs_height_lg_80"></div>
        <div className="container">
          <div className="cs_section_heading cs_style_1 cs_text_center wow fadeInUp" data-wow-duration="0.9s" data-wow-delay="0.25s">
            <p className="cs_section_subtitle cs_fs_18 cs_semibold cs_accent_color cs_heading_font">{t('testimonial.subtitle')}</p>
            <h2 className="cs_section_title cs_fs_48 mb-0">{t('testimonial.title')}</h2>
          </div>
          <div className="cs_height_50 cs_height_lg_40"></div>
          <div className="row cs_gap_y_30 align-items-center">
            <div className="col-lg-6">
              <div className="cs_testimonial_left">
                <div className="cs_testimonial_thumbnail cs_type_1">
                  <img src={t('settings.home.testimonial.img')} alt="Testimonial Image" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="cs_testimonial_content">
                <div className="cs_slider cs_style_1 cs_slider_gap_30 position-relative">
                  <div className="cs_slider_container" data-autoplay="0" data-loop="1" data-speed="600" data-center="0"
                    data-variable-width="0" data-slides-per-view="responsive" data-xs-slides="1" data-sm-slides="1"
                    data-md-slides="1" data-lg-slides="1" data-add-slides="1">
                    <div className="cs_slider_wrapper">
                      {(() => {
                        const dict = (translations[language] && typeof translations[language] === 'object')
                          ? translations[language]
                          : translations;
                        const testimonialKeys = Object.keys(dict || {}).filter(k => /^testimonial\.\d+\.text$/.test(k));
                        const testimonialIds = testimonialKeys.map(k => {
                          const match = k.match(/\d+/);
                          return match ? parseInt(match[0]) : 0;
                        }).filter(id => id > 0).sort((a, b) => a - b);

                        return testimonialIds.map(id => (
                          <div key={id} className="cs_slide">
                            <div className="cs_testimonial cs_style_1">
                              <div className="cs_quote_icon">
                                <img src="/assets/img/icons/quote_icon.svg" alt="Quote Icon" />
                              </div>
                              <p className="cs_testimonial_subtitle cs_fs_32">
                                {t(`testimonial.${id}.text`)}
                              </p>
                              <div className="cs_avatar cs_style_1">
                                <div className="cs_rating_container">
                                  <div className="cs_rating" data-rating="5">
                                    <div className="cs_rating_percentage"></div>
                                  </div>
                                </div>
                                <div className="cs_avatar_info">
                                  <h3 className="cs_avatar_title cs_fs_24">{t(`testimonial.${id}.name`)}</h3>
                                  <p className="cs_avatar_subtitle cs_fs_18 mb-0">{t(`testimonial.${id}.city`)}</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        ));
                      })()}
                    </div>
                  </div>
                  <div className="cs_height_50 cs_height_lg_40"></div>
                  <div className="cs_slider_arrows cs_style_1">
                    <div className="cs_left_arrow cs_center cs_radius_6"><i className="fa-solid fa-chevron-left"></i></div>
                    <div className="cs_right_arrow cs_center cs_radius_6"><i className="fa-solid fa-chevron-right"></i></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="cs_height_120 cs_height_lg_80"></div>
      </section>


      {/* Blog Section */}
      <section>
        <div className="cs_height_120 cs_height_lg_80"></div>
        <div className="container">
          <div className="cs_section_heading cs_style_1 cs_type_1 wow fadeInUp" data-wow-duration="0.9s" data-wow-delay="0.25s">
            <div className="cs_section_heading_left">
              <p className="cs_section_subtitle cs_fs_18 cs_semibold cs_accent_color cs_heading_font">{t('blog.subtitle')}</p>
              <h2 className="cs_section_title cs_fs_48 mb-0">{t('blog.title')}</h2>
            </div>
            <div className="cs_section_heading_right">
              <a href="#" className="cs_btn cs_style_1 cs_fs_18 cs_semibold cs_accent_bg cs_radius_100">
                <span className="cs_btn_text">{t('blog.viewAll')}</span>
              </a>
            </div>
          </div>
          <div className="cs_height_50 cs_height_lg_40"></div>
          <div className="row cs_row_gap_30 cs_gap_y_40">
            {(() => {
              const { posts } = useBlog();
              const publishedPosts = posts.filter(post => post.status === 'Yayımlandı').slice(0, 3);

              const demoPosts = [
                {
                  id: 'demo-1',
                  title: t('blog.post1.title'),
                  date: '2024-08-04',
                  image: '/assets/img/post_1.jpeg',
                  slug: '#',
                  excerpt: ''
                },
                {
                  id: 'demo-2',
                  title: t('blog.post2.title'),
                  date: '2024-08-15',
                  image: '/assets/img/post_2.jpeg',
                  slug: '#',
                  excerpt: ''
                },
                {
                  id: 'demo-3',
                  title: t('blog.post3.title'),
                  date: '2024-09-01',
                  image: '/assets/img/post_3.jpeg',
                  slug: '#',
                  excerpt: ''
                }
              ];

              const displayPosts = publishedPosts.length > 0 ? publishedPosts : demoPosts;

              return displayPosts.map((post) => {
                const isDemo = post.id.toString().startsWith('demo');
                const postDate = isDemo ? post.date : new Date(post.date).toLocaleDateString(language === 'tr' ? 'tr-TR' : 'en-US', { day: 'numeric', month: 'long', year: 'numeric' });
                const postLink = isDemo ? '#' : lp(`/blog/${post.slug}`);
                // Dynamic translation for real posts
                const postTitle = (language !== 'tr' && (post as any).translations?.[language]?.title) || post.title;

                return (
                  <div key={post.id} className="col-lg-4">
                    <article className="cs_post cs_style_1">
                      <Link href={postLink} className="cs_post_thumbnail cs_radius_8">
                        <img src={post.image || '/assets/img/post_1.jpeg'} alt={postTitle} className="w-100 object-fit-cover" style={{ height: '250px' }} />
                      </Link>
                      <div className="cs_post_info">
                        <div className="cs_post_meta">{postDate}</div>
                        <h3 className="cs_post_title cs_fs_32">
                          <Link href={postLink}>{postTitle}</Link>
                        </h3>
                        <Link href={postLink} className="cs_text_btn cs_fs_18 cs_heading_color">
                          <span className="cs_has_underline">{t('blog.readMore')}</span>
                          <div className="cs_text_btn_icon cs_center">
                            <span><i className="fa-solid fa-arrow-right-long"></i></span>
                            <span><i className="fa-solid fa-arrow-right-long"></i></span>
                          </div>
                        </Link>
                      </div>
                    </article>
                  </div>
                );
              });
            })()}
          </div>
        </div>
        <div className="cs_height_120 cs_height_lg_80"></div>
      </section>
    </main>
  );
}
