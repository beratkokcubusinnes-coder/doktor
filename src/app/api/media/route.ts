import { NextResponse } from 'next/server';
import path from 'path';
import fs from 'fs';

export async function GET() {
    try {
        const uploadDir = path.join(process.cwd(), 'public', 'assets', 'img', 'uploads');

        // Ensure directory exists
        if (!fs.existsSync(uploadDir)) {
            fs.mkdirSync(uploadDir, { recursive: true });
        }

        // Static media (initial ones)
        const staticMedia = [
            { id: 1, url: '/assets/img/service_4.jpeg', name: 'Göz Muayenesi' },
            { id: 2, url: '/assets/img/about_4.jpeg', name: 'Klinik Ekibi' },
            { id: 3, url: '/assets/img/about_5.jpeg', name: 'Modern Cihazlar' },
            { id: 4, url: '/assets/img/post_1.jpeg', name: 'Göz Sağlığı Blog' },
            { id: 5, url: '/assets/img/post_2.jpeg', name: 'Lazer Tedavisi' },
            { id: 6, url: '/assets/img/post_3.jpeg', name: 'Katarakt Ameliyatı' },
        ];

        // Read uploaded files
        const files = fs.readdirSync(uploadDir);
        const uploadedMedia = files.map((file, index) => ({
            id: `upload-${index}`,
            url: `/assets/img/uploads/${file}`,
            name: file.split('-').slice(2).join('-') || file // Try to recover original name from filename
        }));

        // Combine and return
        return NextResponse.json([...uploadedMedia, ...staticMedia]);
    } catch (error: any) {
        console.error('Error listing media:', error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
