export interface Service {
    id: string;
    title: string;
    slug: string;
    description: string;
    content: string;
    image?: string;
    icon?: string;
    category?: string;
    author?: string;
    readingTime?: string;
    tags?: string[];
    metaTitle?: string;
    metaDescription?: string;
    updatedAt: string;
    createdAt: string;
    translations?: {
        [key in 'en' | 'ru' | 'de' | 'ar']?: {
            title?: string;
            description?: string;
            content?: string;
            metaTitle?: string;
            metaDescription?: string;
        }
    }
}
