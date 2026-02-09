"use client";

import Header from "../components/Header";
import Footer from "../components/Footer";
import { usePathname } from "next/navigation";
import HeaderInner from "../components/HeaderInner";

export default function LayoutWrapper({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const isAdminPage = pathname.startsWith('/admin');
    const isHomePage = pathname === '/' || /^\/[a-z]{2}$/.test(pathname);

    return (
        <>
            {!isAdminPage && isHomePage && <Header />}
            {!isAdminPage && !isHomePage && <HeaderInner />}
            {children}
            {!isAdminPage && <Footer />}
        </>
    );
}
