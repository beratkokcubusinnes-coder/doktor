"use client";

import { useState } from "react";
import { useComments } from "../contexts/CommentContext";

interface ContactFormProps {
    serviceSlug: string;
}

export default function ContactForm({ serviceSlug }: ContactFormProps) {
    const { addComment } = useComments();
    const [status, setStatus] = useState<'idle' | 'sending' | 'success'>('idle');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const formData = new FormData(e.target as HTMLFormElement);

        setStatus('sending');

        addComment({
            serviceSlug,
            name: formData.get('name') as string,
            email: formData.get('email') as string,
            message: formData.get('message') as string
        });

        setTimeout(() => {
            setStatus('success');
            (e.target as HTMLFormElement).reset();
            setTimeout(() => setStatus('idle'), 3000);
        }, 800);
    };

    return (
        <form className="cs_reply_form cs_type_1 row cs_gap_y_24 cs_heading_font" onSubmit={handleSubmit}>
            <div className="col-md-6">
                <input type="text" name="name" placeholder="Adınız ve Soyadınız" className="cs_form_field" required />
            </div>
            <div className="col-md-6">
                <input type="email" name="email" placeholder="E-posta Adresiniz" className="cs_form_field" required />
            </div>
            <div className="col-md-12">
                <textarea name="message" rows={4} placeholder="Yorumunuz veya Mesajınız..." className="cs_form_field" required></textarea>
            </div>
            <div className="col-md-12">
                <button type="submit" className="cs_btn cs_style_1 cs_accent_bg cs_fs_18 cs_semibold cs_radius_100 w-100" disabled={status === 'sending'}>
                    <span className="cs_btn_text">
                        {status === 'sending' ? 'Gönderiliyor...' : status === 'success' ? 'Yorumunuz Başarıyla Eklendi!' : 'Yorum Gönder / Mesaj At'}
                    </span>
                </button>
            </div>

            <style jsx>{`
                .cs_reply_form .cs_form_field {
                    width: 100%;
                    border: 1px solid #e2e8f0;
                    padding: 15px 25px;
                    border-radius: 50px;
                    outline: none;
                    transition: all 0.3s ease;
                    background: #f8fafc;
                }
                .cs_reply_form textarea.cs_form_field {
                    border-radius: 20px;
                }
                .cs_reply_form .cs_form_field:focus {
                    border-color: #0077D4;
                    background: white;
                    box-shadow: 0 0 10px rgba(0, 119, 212, 0.1);
                }
                .cs_gap_y_24 { row-gap: 24px; }
            `}</style>
        </form>
    );
}
