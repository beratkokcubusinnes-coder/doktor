import { NextResponse } from 'next/server';

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { username, password } = body;

        const ADMIN_USERNAME = process.env.ADMIN_USERNAME || 'admin';
        const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'admin123';
        const ADMIN_TOKEN = process.env.ADMIN_TOKEN || 'true';

        if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
            const response = NextResponse.json({ success: true });

            // Set a secure, HTTP-only cookie
            response.cookies.set('admin_auth', ADMIN_TOKEN, {
                httpOnly: false, // Set to false for now so client-side redirect works, but middleware will use it
                secure: process.env.NODE_ENV === 'production',
                sameSite: 'lax',
                path: '/',
                maxAge: 60 * 60 * 24 * 7, // 7 days
            });

            return response;
        }

        return NextResponse.json({ success: false, message: 'Hatalı kullanıcı adı veya şifre' }, { status: 401 });
    } catch (error) {
        return NextResponse.json({ success: false, message: 'Sunucu hatası' }, { status: 500 });
    }
}
