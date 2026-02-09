export interface MenuItem {
    id: string;
    label: string;
    href: string;
    parentId?: string | null;
    order: number;
    translations?: {
        [key in 'en' | 'ru' | 'de' | 'ar']?: {
            label?: string;
        }
    };
    children?: MenuItem[];
}
