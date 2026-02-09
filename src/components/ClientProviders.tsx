"use client";

import { LanguageProvider, Language } from "@/contexts/LanguageContext";
import { AppointmentProvider } from "@/contexts/AppointmentContext";
import { ServiceProvider } from "@/contexts/ServiceContext";
import { CommentProvider } from "@/contexts/CommentContext";
import { BlogProvider } from "@/contexts/BlogContext";
import { ContactProvider } from "@/contexts/ContactContext";
import LayoutWrapper from "@/components/LayoutWrapper";
import Preloader from "@/components/Preloader";
import ScriptLoader from "@/components/ScriptLoader";

import { AdminProfileProvider } from "@/contexts/AdminProfileContext";

import { MenuProvider } from "@/contexts/MenuContext";
import { NotificationProvider } from "@/contexts/NotificationContext";

export default function ClientProviders({
    children,
    lang = 'tr',
    dictionary
}: {
    children: React.ReactNode,
    lang?: Language,
    dictionary: Record<string, any>
}) {
    return (
        <LanguageProvider initialLang={lang} dictionary={dictionary}>
            <MenuProvider>
                <AdminProfileProvider>
                    <AppointmentProvider>
                        <ServiceProvider>
                            <CommentProvider>
                                <BlogProvider>
                                    <ContactProvider>
                                        <NotificationProvider>
                                            <Preloader />
                                            <LayoutWrapper>
                                                {children}
                                            </LayoutWrapper>
                                            <ScriptLoader />
                                        </NotificationProvider>
                                    </ContactProvider>
                                </BlogProvider>
                            </CommentProvider>
                        </ServiceProvider>
                    </AppointmentProvider>
                </AdminProfileProvider>
            </MenuProvider>
        </LanguageProvider>
    );
}
