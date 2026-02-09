import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const locales = ['tr', 'en', 'ru', 'de', 'ar'];
const defaultLocale = 'tr';

export function middleware(request: NextRequest) {
    const pathname = request.nextUrl.pathname;

    // Check if the pathname is missing a locale
    const pathnameIsMissingLocale = locales.every(
        (locale) => !pathname.startsWith(`/${locale}/`) && pathname !== `/${locale}`
    );

    // Skip certain paths like assets, api (non-admin), etc.
    if (
        (pathname.startsWith('/api') && !pathname.startsWith('/api/admin')) ||
        pathname.startsWith('/assets') ||
        pathname.includes('.')
    ) {
        return;
    }

    // Admin Auth Check
    if (pathname.startsWith('/admin')) {
        const isLoginPage = pathname === '/admin/login';
        const authCookie = request.cookies.get('admin_auth')?.value;
        const ADMIN_TOKEN = process.env.ADMIN_TOKEN || 'true';

        if (!isLoginPage && authCookie !== ADMIN_TOKEN) {
            return NextResponse.redirect(new URL('/admin/login', request.url));
        }

        // If logged in and trying to access login page, redirect to dashboard
        if (isLoginPage && authCookie === ADMIN_TOKEN) {
            return NextResponse.redirect(new URL('/admin', request.url));
        }

        return; // Allow admin subpaths if auth is okay
    }

    // Redirect if there is no locale
    if (pathnameIsMissingLocale) {
        return NextResponse.redirect(
            new URL(`/${defaultLocale}${pathname}`, request.url)
        );
    }
}

export const config = {
    // Matcher ignoring `/_next/` and `/api/`
    matcher: ['/((?!api|_next/static|_next/image|assets|favicon.ico).*)'],
};
