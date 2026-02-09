export interface Category {
    id: string;
    name: string;
    slug: string;
    description: string;
}

export interface BlogPost {
    id: string;
    title: string;
    slug: string;
    content: string;
    excerpt: string;
    image: string;
    category: string;
    author: string;
    date: string;
    status: 'Yayımlandı' | 'Taslak';
    metaTitle?: string;
    metaDescription?: string;
    translations?: {
        [key in 'en' | 'ru' | 'de' | 'ar']?: {
            title?: string;
            excerpt?: string;
            content?: string;
            metaTitle?: string;
            metaDescription?: string;
        }
    }
}
