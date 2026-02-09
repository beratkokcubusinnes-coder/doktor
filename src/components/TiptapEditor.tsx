"use client";

import { useEditor, EditorContent, NodeViewWrapper, ReactNodeViewRenderer } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Link from '@tiptap/extension-link';
import Heading from '@tiptap/extension-heading';
import Placeholder from '@tiptap/extension-placeholder';
import Underline from '@tiptap/extension-underline';
import TextAlign from '@tiptap/extension-text-align';
import Image from '@tiptap/extension-image';
import { Node, mergeAttributes } from '@tiptap/core';

// --- Custom Dynamic Extensions ---

// 1. FAQ Block Extension
const FAQBlock = Node.create({
    name: 'faqBlock',
    group: 'block',
    atom: true,
    addAttributes() {
        return {
            title: { default: 'Sıkça Sorulan Sorular' },
            items: { default: [{ question: 'Örnek Soru 1?', answer: 'Cevabınız buraya...' }] },
        };
    },
    parseHTML() { return [{ tag: 'div[data-type="faq-block"]' }]; },
    renderHTML({ HTMLAttributes, node }) {
        const { title, items } = node.attrs;
        let itemsHtml = items.map((item: any) => `
            <div class="cs_faq_item mb-3 p-3 bg-white cs_radius_12 border" itemprop="mainEntity" itemscope itemtype="https://schema.org/Question">
                <h4 class="cs_fs_18 cs_bold mb-2" itemprop="name">${item.question}</h4>
                <div itemprop="acceptedAnswer" itemscope itemtype="https://schema.org/Answer">
                    <p class="text-muted mb-0" itemprop="text">${item.answer}</p>
                </div>
            </div>
        `).join('');

        return [
            'div',
            mergeAttributes(HTMLAttributes, {
                'data-type': 'faq-block',
                'class': 'cs_article_faq cs_radius_20 p-4 my-5 bg-light border border-primary-subtle',
                'itemscope': '',
                'itemtype': 'https://schema.org/FAQPage'
            }),
            ['h3', { class: 'cs_fs_24 cs_bold mb-4' }, title],
            ['div', { class: 'cs_faq_list' }, ['template', {}, itemsHtml]] // Note: This is a bit tricky for plain HTML output
        ];
    },
    // We overwrite renderHTML to produce a clean Schema-friendly string
    addNodeView() { return ReactNodeViewRenderer(FAQComponent); },
});

// To ensure clean HTML on save, we use a custom serializer approach or keep data in attributes
FAQBlock.extend({
    renderHTML({ node }) {
        const { title, items } = node.attrs;
        const itemsHtml = items.map((item: any) => `
            <div class="cs_faq_item mb-3 p-3 bg-white cs_radius_12 border" itemprop="mainEntity" itemscope itemtype="https://schema.org/Question">
                <h4 class="cs_fs_18 cs_bold mb-2" itemprop="name">${item.question}</h4>
                <div itemprop="acceptedAnswer" itemscope itemtype="https://schema.org/Answer">
                    <div class="text-muted mb-0" itemprop="text">${item.answer}</div>
                </div>
            </div>
        `).join('');

        return [
            'div',
            {
                'data-type': 'faq-block',
                'class': 'cs_article_faq cs_radius_20 p-4 my-5 bg-light border border-primary-subtle',
                'itemscope': '',
                'itemtype': 'https://schema.org/FAQPage'
            },
            ['h3', { class: 'cs_fs_24 cs_bold mb-4' }, title],
            ['div', { class: 'cs_faq_list' }, (itemsHtml as any)] // Tiptap will treat string as content if handled carefully
        ];
    }
});

const FAQComponent = ({ node, updateAttributes }: any) => {
    const { title, items } = node.attrs;
    const addItem = () => updateAttributes({ items: [...items, { question: '', answer: '' }] });
    const removeItem = (index: number) => updateAttributes({ items: items.filter((_: any, i: number) => i !== index) });
    const updateItem = (index: number, key: string, val: string) => {
        const newItems = [...items];
        newItems[index][key] = val;
        updateAttributes({ items: newItems });
    };

    return (
        <NodeViewWrapper className="cs_faq_block_editor my-4">
            <div className="p-4 cs_radius_20 border border-primary-subtle shadow-sm" style={{ background: '#f8fafc' }}>
                <div className="d-flex justify-content-between align-items-center mb-4 pb-2 border-bottom">
                    <div className="d-flex align-items-center gap-2">
                        <div className="bg-primary text-white cs_center rounded-circle" style={{ width: '32px', height: '32px' }}><i className="fa-solid fa-clipboard-question"></i></div>
                        <input
                            className="cs_fs_20 cs_bold border-0 bg-transparent"
                            style={{ outline: 'none', color: '#0f172a' }}
                            value={title}
                            onChange={e => updateAttributes({ title: e.target.value })}
                            placeholder="SSS Başlığı"
                        />
                    </div>
                    <span className="badge bg-primary-subtle text-primary cs_fs_12 px-3 py-2 cs_radius_100">SCHEMA.ORG FAQ</span>
                </div>

                <div className="cs_editor_faq_list">
                    {items.map((item: any, index: number) => (
                        <div key={index} className="bg-white p-3 cs_radius_12 mb-3 shadow-sm border border-light-subtle position-relative transition-all hover-shadow">
                            <button
                                type="button"
                                onClick={() => removeItem(index)}
                                className="btn btn-link text-danger position-absolute top-0 end-0 p-2"
                                title="Soruyu Sil"
                            >
                                <i className="fa-solid fa-trash-can cs_fs_14"></i>
                            </button>
                            <div className="mb-2">
                                <label className="cs_fs_12 text-muted cs_bold text-uppercase mb-1">Soru {index + 1}</label>
                                <input
                                    className="w-100 border-0 cs_bold cs_fs_16 p-0"
                                    style={{ outline: 'none', color: '#1e293b' }}
                                    value={item.question}
                                    onChange={e => updateItem(index, 'question', e.target.value)}
                                    placeholder="Soru metnini girin..."
                                />
                            </div>
                            <div>
                                <label className="cs_fs_12 text-muted cs_bold text-uppercase mb-1">Cevap</label>
                                <textarea
                                    className="w-100 border-0 text-muted cs_fs_14 p-0"
                                    style={{ outline: 'none', resize: 'none', minHeight: '60px' }}
                                    value={item.answer}
                                    onChange={e => updateItem(index, 'answer', e.target.value)}
                                    placeholder="Uzman cevabını buraya yazın..."
                                />
                            </div>
                        </div>
                    ))}
                </div>

                <button
                    type="button"
                    onClick={addItem}
                    className="btn btn-primary bg-opacity-10 text-primary border-primary border-dashed w-100 py-3 cs_radius_12 cs_bold transition-all hover-bg-primary"
                    style={{ borderStyle: 'dashed' }}
                >
                    <i className="fa-solid fa-plus-circle me-2"></i> Yeni Soru & Cevap Ekle
                </button>
            </div>

            <style jsx>{`
                .hover-shadow:hover { box-shadow: 0 10px 20px rgba(0,0,0,0.05) !important; }
                .hover-bg-primary:hover { background-color: #0077D4 !important; color: white !important; }
            `}</style>
        </NodeViewWrapper>
    );
};

// 2. CTA Block Extension
const CTABlock = Node.create({
    name: 'ctaBlock',
    group: 'block',
    atom: true,
    addAttributes() {
        return {
            title: { default: 'Sağlığınız İçin İlk Adımı Atın' },
            description: { default: 'Alanında uzman kadromuzdan randevu almak için hemen bize ulaşın.' },
            btnText: { default: 'Hemen Randevu Al' },
            btnLink: { default: '/randevu' }
        };
    },
    parseHTML() { return [{ tag: 'div[data-type="cta-block"]' }]; },
    renderHTML({ node }) {
        const { title, description, btnText, btnLink } = node.attrs;
        return [
            'div',
            {
                'data-type': 'cta-block',
                'class': 'cs_article_cta cs_radius_25 p-5 my-5 text-center shadow-lg',
                'style': 'background: linear-gradient(135deg, #0077D4 0%, #00a8ff 100%); color: white;'
            },
            ['h3', { class: 'cs_fs_32 cs_bold mb-3 text-white' }, title],
            ['p', { class: 'cs_fs_18 mb-4 opacity-75 text-white' }, description],
            ['a', { href: btnLink, class: 'cs_btn cs_style_1 bg-white cs_accent_color cs_bold px-5 py-3 cs_radius_100 d-inline-block text-decoration-none' }, btnText]
        ];
    },
    addNodeView() { return ReactNodeViewRenderer(CTAComponent); },
});

const CTAComponent = ({ node, updateAttributes }: any) => {
    const { title, description, btnText, btnLink } = node.attrs;
    return (
        <NodeViewWrapper className="cs_cta_block_editor my-4 text-center">
            <div className="p-5 cs_radius_25 shadow-lg text-white transition-all hover-scale" style={{ background: 'linear-gradient(135deg, #0077D4 0%, #00a8ff 100%)' }}>
                <div className="mb-2 text-white-50 cs_fs_12 cs_bold text-uppercase tracking-wider">PREMIUM CTA BLOĞU</div>
                <input
                    className="cs_fs_32 cs_bold border-0 bg-transparent text-white text-center w-100 mb-3"
                    style={{ outline: 'none' }}
                    value={title}
                    onChange={e => updateAttributes({ title: e.target.value })}
                />
                <textarea
                    className="cs_fs_18 border-0 bg-transparent text-white text-center w-100 mb-4 opacity-75"
                    style={{ outline: 'none', resize: 'none' }}
                    rows={2}
                    value={description}
                    onChange={e => updateAttributes({ description: e.target.value })}
                />
                <div className="d-flex flex-column align-items-center gap-3">
                    <div className="d-flex gap-2 align-items-center bg-white cs_radius_100 px-4 py-2 shadow-sm">
                        <i className="fa-solid fa-mouse-pointer text-primary"></i>
                        <input
                            className="border-0 cs_bold cs_accent_color text-center bg-transparent"
                            style={{ outline: 'none', width: '160px' }}
                            value={btnText}
                            onChange={e => updateAttributes({ btnText: e.target.value })}
                        />
                    </div>
                    <div className="bg-dark bg-opacity-20 px-3 py-2 cs_radius_12 d-flex align-items-center gap-2" style={{ maxWidth: '300px' }}>
                        <i className="fa-solid fa-link cs_fs_12 text-white-50"></i>
                        <input
                            className="bg-transparent border-0 text-white cs_fs_12 w-100 text-center"
                            style={{ outline: 'none' }}
                            value={btnLink}
                            onChange={e => updateAttributes({ btnLink: e.target.value })}
                            placeholder="Buton Linki (Örn: /iletisim)"
                        />
                    </div>
                </div>
            </div>
            <style jsx>{`
                .hover-scale:hover { transform: scale(1.01); }
                .tracking-wider { letter-spacing: 2px; }
            `}</style>
        </NodeViewWrapper>
    );
};

// 3. WhatsApp Block Extension
const WhatsAppBlock = Node.create({
    name: 'whatsappBlock',
    group: 'block',
    atom: true,
    addAttributes() {
        return {
            text: { default: 'Hızlı Bilgi Alın' },
            phone: { default: '905000000000' }
        };
    },
    parseHTML() { return [{ tag: 'div[data-type="whatsapp-block"]' }]; },
    renderHTML({ node }) {
        const { text, phone } = node.attrs;
        return [
            'div',
            {
                'data-type': 'whatsapp-block',
                'class': 'cs_article_whatsapp cs_radius_20 p-4 my-4 d-flex align-items-center justify-content-between',
                'style': 'background: #e8f5e9; border: 1px solid #25d366;'
            },
            ['div', { class: 'd-flex align-items-center gap-3' },
                ['div', { class: 'cs_center rounded-circle', style: 'width:50px; height:50px; background: #25d366; color: white; font-size: 24px;' }, ['i', { class: 'fa-brands fa-whatsapp' }]],
                ['div', {},
                    ['h4', { class: 'cs_fs_18 cs_bold mb-0 text-dark' }, text],
                    ['p', { class: 'text-success mb-0 cs_fs_14' }, 'WhatsApp hattımız üzerinden bize ulaşın.']
                ]
            ],
            ['a', { href: `https://wa.me/${phone}`, target: '_blank', class: 'btn btn-success cs_radius_10 px-4 fw-bold' }, 'Mesaj Gönder']
        ];
    },
    addNodeView() { return ReactNodeViewRenderer(WhatsAppItem); },
});

const WhatsAppItem = ({ node, updateAttributes }: any) => {
    return (
        <NodeViewWrapper className="cs_whatsapp_block_editor my-4">
            <div className="p-4 cs_radius_20 d-flex align-items-center justify-content-between shadow-sm border" style={{ background: '#f0fff4', borderColor: '#25d366' }}>
                <div className="d-flex align-items-center gap-3">
                    <div className="bg-success text-white cs_center rounded-circle shadow-sm" style={{ width: '50px', height: '50px', fontSize: '24px' }}><i className="fa-brands fa-whatsapp"></i></div>
                    <div>
                        <input
                            className="bg-transparent border-0 cs_bold cs_fs_18 d-block"
                            style={{ outline: 'none', color: '#065f46' }}
                            value={node.attrs.text}
                            onChange={e => updateAttributes({ text: e.target.value })}
                        />
                        <div className="d-flex align-items-center gap-2 mt-1">
                            <span className="text-success cs_fs_12 cs_bold">TEL:</span>
                            <input
                                className="bg-transparent border-0 text-success cs_fs_12 fw-bold"
                                style={{ width: '120px', outline: 'none' }}
                                value={node.attrs.phone}
                                onChange={e => updateAttributes({ phone: e.target.value })}
                            />
                        </div>
                    </div>
                </div>
                <div className="btn btn-success cs_radius_10 px-4 py-2 cs_bold shadow-sm" style={{ pointerEvents: 'none', background: '#25d366' }}>YÖNLENDİR</div>
            </div>
        </NodeViewWrapper>
    );
};


// --- Menu Bar Component ---

const MenuBar = ({ editor }: { editor: any }) => {
    if (!editor) return null;

    const addLink = () => {
        const url = window.prompt('URL Girin:');
        if (url) editor.chain().focus().extendMarkRange('link').setLink({ href: url }).run();
    };

    return (
        <div className="tiptap-toolbar d-flex flex-wrap gap-2 p-3 border-bottom bg-white cs_radius_top_12 sticky-top shadow-sm" style={{ zIndex: 10 }}>
            {/* Typography Group */}
            <div className="d-flex gap-1 pe-3 border-end">
                <button type="button" onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()} className={`btn btn-sm ${editor.isActive('heading', { level: 2 }) ? 'btn-primary' : 'btn-light'}`} title="H2 Başlık">H2</button>
                <button type="button" onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()} className={`btn btn-sm ${editor.isActive('heading', { level: 3 }) ? 'btn-primary' : 'btn-light'}`} title="H3 Başlık">H3</button>
                <button type="button" onClick={() => editor.chain().focus().toggleBold().run()} className={`btn btn-sm ${editor.isActive('bold') ? 'btn-primary' : 'btn-light'}`} title="Kalın"><i className="fa-solid fa-bold"></i></button>
                <button type="button" onClick={addLink} className={`btn btn-sm ${editor.isActive('link') ? 'btn-primary' : 'btn-light'}`} title="Link Ekle"><i className="fa-solid fa-link"></i></button>
                <button type="button" onClick={() => editor.chain().focus().toggleBulletList().run()} className={`btn btn-sm ${editor.isActive('bulletList') ? 'btn-primary' : 'btn-light'}`} title="Liste"><i className="fa-solid fa-list-ul"></i></button>
            </div>

            {/* Premium Blocks Group */}
            <div className="d-flex gap-2 ps-1">
                <button
                    type="button"
                    onClick={() => editor.chain().focus().insertContent({ type: 'faqBlock' }).run()}
                    className="btn btn-sm btn-info text-white cs_bold px-3 cs_radius_8 d-flex align-items-center gap-2 shadow-sm border-0"
                    style={{ background: '#0ea5e9' }}
                >
                    <i className="fa-solid fa-circle-question"></i> SSS Bloğu
                </button>
                <button
                    type="button"
                    onClick={() => editor.chain().focus().insertContent({ type: 'ctaBlock' }).run()}
                    className="btn btn-sm btn-warning text-dark cs_bold px-3 cs_radius_8 d-flex align-items-center gap-2 shadow-sm border-0"
                    style={{ background: '#f59e0b' }}
                >
                    <i className="fa-solid fa-star"></i> CTA Kartı
                </button>
                <button
                    type="button"
                    onClick={() => editor.chain().focus().insertContent({ type: 'whatsappBlock' }).run()}
                    className="btn btn-sm btn-success text-white cs_bold px-3 cs_radius_8 d-flex align-items-center gap-2 shadow-sm border-0"
                    style={{ background: '#22c55e' }}
                >
                    <i className="fa-brands fa-whatsapp"></i> WhatsApp
                </button>
            </div>

            <div className="ms-auto">
                <button type="button" onClick={() => editor.chain().focus().undo().run()} className="btn btn-sm btn-light" title="Geri Al"><i className="fa-solid fa-rotate-left"></i></button>
                <button type="button" onClick={() => editor.chain().focus().redo().run()} className="btn btn-sm btn-light" title="İleri Al"><i className="fa-solid fa-rotate-right"></i></button>
            </div>
        </div>
    );
};

// --- Main Editor ---

interface TiptapEditorProps {
    content: string;
    onChange: (content: string) => void;
}

export default function TiptapEditor({ content, onChange }: TiptapEditorProps) {
    const editor = useEditor({
        extensions: [
            StarterKit.configure({ heading: false }),
            Heading.configure({ levels: [2, 3, 4] }),
            Link.configure({ openOnClick: false, HTMLAttributes: { class: 'text-primary fw-bold' } }),
            Underline,
            TextAlign.configure({ types: ['heading', 'paragraph'] }),
            Image.configure({ HTMLAttributes: { class: 'img-fluid cs_radius_20 my-4 shadow-sm' } }),
            Placeholder.configure({ placeholder: 'Tıbbi makalenizi veya hizmet detaylarını buraya yazın...' }),
            FAQBlock,
            CTABlock,
            WhatsAppBlock,
        ],
        content: content,
        immediatelyRender: false,
        onUpdate: ({ editor }) => {
            onChange(editor.getHTML());
        },
    });

    return (
        <div className="tiptap-editor-wrapper border cs_radius_15 overflow-hidden shadow-sm bg-white">
            <MenuBar editor={editor} />
            <div className="tiptap-content p-4 p-md-5" style={{ minHeight: '650px' }}>
                <EditorContent editor={editor} />
            </div>

            <style jsx global>{`
                .tiptap-content .ProseMirror { min-height: 600px; outline: none; font-size: 18px; line-height: 1.8; color: #334155; }
                .tiptap-content .ProseMirror h2 { font-size: 36px; font-weight: 800; margin-top: 40px; color: #0f172a; margin-bottom: 20px; }
                .tiptap-content .ProseMirror h3 { font-size: 28px; font-weight: 700; margin-top: 35px; color: #1e293b; margin-bottom: 15px; }
                .tiptap-content .ProseMirror p { margin-bottom: 20px; }
                
                /* Tiptap Placeholder */
                .tiptap-content .ProseMirror p.is-editor-empty:first-child::before { 
                    content: attr(data-placeholder); float: left; color: #adb5bd; pointer-events: none; height: 0; font-style: italic;
                }

                /* Block Selection Styles */
                .ProseMirror .NodeViewWrapper-faqBlock, 
                .ProseMirror .NodeViewWrapper-ctaBlock, 
                .ProseMirror .NodeViewWrapper-whatsappBlock {
                    transition: all 0.2s ease;
                }
                .ProseMirror-selectednode {
                    outline: 2px solid #0077D4 !important;
                    border-radius: 20px;
                }

                /* Custom Utilities */
                .cs_bold { font-weight: 700; }
                .cs_radius_25 { border-radius: 25px; }
                .cs_radius_20 { border-radius: 20px; }
                .cs_radius_15 { border-radius: 15px; }
                .cs_radius_12 { border-radius: 12px; }
                .cs_radius_100 { border-radius: 100px; }
                .cs_radius_8 { border-radius: 8px; }
                .cs_fs_32 { font-size: 32px; }
                .cs_fs_24 { font-size: 24px; }
                .cs_fs_20 { font-size: 20px; }
                .cs_fs_18 { font-size: 18px; }
                .cs_fs_16 { font-size: 16px; }
                .cs_fs_14 { font-size: 14px; }
                .cs_fs_12 { font-size: 12px; }
                .cs_accent_color { color: #0077D4; }
                .cs_center { display: flex; align-items: center; justify-content: center; }
            `}</style>
        </div>
    );
}
