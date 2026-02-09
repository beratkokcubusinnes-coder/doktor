"use client";

import { useState, useEffect } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';

interface TOCItem {
    id: string;
    text: string;
    level: number;
}

interface TableOfContentsProps {
    content: string;
}

export default function TableOfContents({ content }: TableOfContentsProps) {
    const { t } = useLanguage();
    const [headings, setHeadings] = useState<TOCItem[]>([]);
    const [isOpen, setIsOpen] = useState(true);

    useEffect(() => {
        // Use a DOM parser to find headings in the HTML content
        const parser = new DOMParser();
        const doc = parser.parseFromString(content, 'text/html');
        // Select h2 and h3 tags
        const headingElements = Array.from(doc.querySelectorAll('h2, h3'));

        const extractedHeadings = headingElements.map((el, index) => {
            // Ensure each heading has an ID for linking
            const id = el.id || `toc-heading-${index}`;
            return {
                id,
                text: el.textContent || '',
                level: parseInt(el.tagName.replace('H', ''), 10)
            };
        });

        setHeadings(extractedHeadings);
    }, [content]);

    if (headings.length === 0) return null;

    return (
        <div className="cs_toc_wrap cs_radius_15 bg-white mb-5 transition-all">
            <div className="cs_toc_header d-flex justify-content-between align-items-center p-3 border-bottom border-light">
                <h4 className="cs_fs_20 cs_bold mb-0 text-primary d-flex align-items-center gap-2">
                    <i className="fa-solid fa-list-ul"></i>
                    {t('common.toc')}
                </h4>
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="cs_toc_toggle btn btn-sm cs_accent_color cs_semibold border-0 shadow-none bg-transparent"
                >
                    {isOpen ? `[${t('common.hide')}]` : `[${t('common.show')}]`}
                </button>
            </div>
            {isOpen && (
                <div className="cs_toc_body p-3">
                    <ul className="list-unstyled mb-0">
                        {headings.map((heading) => (
                            <li
                                key={heading.id}
                                className={`mb-2`}
                                style={{ marginLeft: heading.level === 3 ? '20px' : '0' }}
                            >
                                <a
                                    href={`#${heading.id}`}
                                    className="cs_toc_link cs_fs_16 text-muted hover-primary transition-all d-flex align-items-baseline gap-2 text-decoration-none"
                                    onClick={(e) => {
                                        e.preventDefault();
                                        const element = document.getElementById(heading.id);
                                        if (element) {
                                            const offset = 120; // sticky header height
                                            const bodyRect = document.body.getBoundingClientRect().top;
                                            const elementRect = element.getBoundingClientRect().top;
                                            const elementPosition = elementRect - bodyRect;
                                            const offsetPosition = elementPosition - offset;

                                            window.scrollTo({
                                                top: offsetPosition,
                                                behavior: 'smooth'
                                            });
                                        }
                                    }}
                                >
                                    <span className="cs_toc_bullet cs_accent_bg mt-1" style={{ width: '6px', height: '6px', borderRadius: '50%', flexShrink: 0 }}></span>
                                    <span>{heading.text}</span>
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
            <style jsx>{`
                .cs_toc_wrap {
                    border: 1px solid rgba(0, 0, 0, 0.05);
                    box-shadow: 0 5px 25px rgba(0, 0, 0, 0.03);
                    overflow: hidden;
                    max-width: 600px;
                }
                .hover-primary:hover {
                    color: var(--accent-color, #0077D4) !important;
                    padding-left: 5px;
                }
                .cs_toc_link:hover .cs_toc_bullet {
                    transform: scale(1.5);
                }
                .cs_toc_bullet {
                    transition: all 0.3s ease;
                }
            `}</style>
        </div>
    );
}
