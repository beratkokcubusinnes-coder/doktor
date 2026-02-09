import { getDictionary } from "@/dictionaries";
import ClientProviders from "@/components/ClientProviders";
import { Language } from "@/contexts/LanguageContext";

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
