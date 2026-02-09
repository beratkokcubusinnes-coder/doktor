"use client";

import Link from "next/link";
import { useLanguage } from "../contexts/LanguageContext";

export default function Footer() {
    const { t, language } = useLanguage();
    const lp = (path: string) => `/${language}${path.startsWith('/') ? path : '/' + path}`;

    return (
        <footer className="cs_footer cs_style_1 cs_heading_bg">
            <div className="cs_height_120 cs_height_lg_80"></div>
            <div className="container cs_white_color">
                <div className="cs_footer_top">
                    <div className="cs_newsletter cs_style_1">
                        <div className="cs_newsletter_left">
                            <div className="cs_newsletter_icon wow fadeInLeft" data-wow-duration="0.9s" data-wow-delay="0.25s">
                                <img src="/assets/img/icons/email.svg" alt="Icon" />
                            </div>
                            <h2 className="cs_newsletter_title cs_fs_36 cs_normal mb-0 cs_white_color">
                                {t('footer.newsletter')}
                            </h2>
                        </div>
                        <form className="cs_newsletter_form">
                            <input type="email" name="email" className="cs_newsletter_form_field" placeholder={t('footer.email')} />
                            <button type="submit" className="cs_btn cs_style_1">
                                <span className="cs_btn_text">{t('footer.subscribe')}</span>
                            </button>
                        </form>
                    </div>
                </div>
                <div className="cs_height_100 cs_height_lg_80"></div>
                <div className="cs_footer_row pt-0">
                    <div className="cs_footer_col">
                        <div className="cs_footer_widget">
                            <div className="cs_footer_text_widget">
                                <img src="/assets/img/footer_logo.svg" alt="Logo" />
                                <p>{t('hero.subtitle')}</p>
                            </div>
                            <div className="cs_social_btns cs_style_1">
                                <a href="#" className="cs_center">
                                    <i className="fa-brands fa-facebook-f"></i>
                                </a>
                                <a href="#" className="cs_center">
                                    <i className="fa-brands fa-x-twitter"></i>
                                </a>
                                <a href="#" className="cs_center">
                                    <i className="fa-brands fa-instagram"></i>
                                </a>
                                <a href="#" className="cs_center">
                                    <i className="fa-brands fa-pinterest-p"></i>
                                </a>
                            </div>
                        </div>
                    </div>
                    <div className="cs_footer_col">
                        <div className="cs_footer_widget">
                            <h2 className="cs_footer_widget_title cs_fs_32 cs_white_color cs_bold">{t('footer.quickLinks')}</h2>
                            <ul className="cs_footer_widget_menu">
                                <li><Link href={lp('/')}>{t('nav.home')}</Link></li>
                                <li><Link href={lp('/hakkimizda')}>{t('nav.about')}</Link></li>
                                <li><Link href={lp('/blog')}>Blog</Link></li>
                                <li><Link href={lp('/iletisim')}>{t('nav.contact')}</Link></li>
                                <li><Link href={lp('/randevu')}>{t('nav.appointment')}</Link></li>
                            </ul>
                        </div>
                    </div>
                    <div className="cs_footer_col">
                        <div className="cs_footer_widget">
                            <h2 className="cs_footer_widget_title cs_fs_32 cs_white_color cs_bold">{t('footer.services')}</h2>
                            <ul className="cs_footer_widget_menu">
                                <li><a href="#">{t('services.exam')}</a></li>
                                <li><a href="#">{t('services.retina')}</a></li>
                                <li><a href="#">{t('services.dryEye')}</a></li>
                                <li><a href="#">{t('features.cataract')}</a></li>
                            </ul>
                        </div>
                    </div>
                    <div className="cs_footer_col">
                        <div className="cs_footer_widget">
                            <h2 className="cs_footer_widget_title cs_fs_32 cs_white_color cs_bold">{t('footer.contactInfo')}</h2>
                            <ul className="cs_footer_widget_menu cs_address">
                                <li>{t('common.address')}</li>
                                <li className="cs_fs_32 cs_bold cs_phone_number">
                                    <div className="cs_height_20 cs_height_lg_20"></div>
                                    <a href={`tel:${t('common.phone').replace(/\D/g, '')}`}>{t('common.phone')}</a>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
            <div className="cs_footer_bottom cs_white_color">
                <div className="container">
                    <div className="cs_footer_bottom_in">
                        <p className="cs_copyright mb-0">Medixal© 2024. {t('footer.rights')}</p>
                        <ul className="cs_footer_widget_menu">
                            <li><a href="#">{t('footer.privacy')}</a></li>
                        </ul>
                    </div>
                </div>
            </div>
        </footer>
    );
}
