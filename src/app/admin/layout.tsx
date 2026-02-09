import { getAllDictionaries } from "@/dictionaries";
import ClientProviders from "@/components/ClientProviders";
import AdminLayoutClient from "./AdminLayoutClient";

export default async function AdminRootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    // Admin needs all translations for the management interface
    const allTranslations = await getAllDictionaries();

    return (
        <ClientProviders lang="tr" dictionary={allTranslations as any}>
            <AdminLayoutClient>
                {children}
            </AdminLayoutClient>
        </ClientProviders>
    );
}
