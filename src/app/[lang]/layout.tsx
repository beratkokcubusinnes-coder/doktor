import { getDictionary } from "@/dictionaries";
import ClientProviders from "@/components/ClientProviders";
import { Language } from "@/contexts/LanguageContext";
import { Metadata } from 'next';

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> | { lang: string } }): Promise<Metadata> {
    const resolvedParams = await params;
    const lang = resolvedParams.lang;
    const dictionary = await getDictionary(lang as any);
    const favicon = (dictionary as any)['settings.favicon'] || '/assets/img/favicon.png';

    return {
        icons: {
            icon: favicon,
        },
    };
}

export default async function LocaleLayout({
    children,
    params,
}: {
    children: React.ReactNode;
    params: Promise<{ lang: string }> | { lang: string };
}) {
    const resolvedParams = await params;
    const lang = resolvedParams.lang;
    const dictionary = await getDictionary(lang as any);

    return (
        <ClientProviders lang={lang as Language} dictionary={dictionary}>
            {children}
        </ClientProviders>
    );
}
