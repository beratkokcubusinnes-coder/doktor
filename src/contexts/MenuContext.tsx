"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { MenuItem } from '../types/menu';

interface MenuContextType {
    menuItems: MenuItem[];
    addMenuItem: (item: Omit<MenuItem, 'id'>) => void;
    updateMenuItem: (id: string, item: Partial<MenuItem>) => void;
    deleteMenuItem: (id: string) => void;
    reorderMenuItems: (items: MenuItem[]) => void;
    resetMenu: () => void;
}

const MenuContext = createContext<MenuContextType | undefined>(undefined);

const defaultMenu: MenuItem[] = [
    {
        id: '1', label: 'Ana Sayfa', href: '/', order: 1,
        translations: {
            en: { label: 'Home' },
            ru: { label: 'Главная' },
            de: { label: 'Startseite' },
            ar: { label: 'الرئيسية' }
        }
    },
    {
        id: '2', label: 'Hakkımızda', href: '/hakkimizda', order: 2,
        translations: {
            en: { label: 'About Us' },
            ru: { label: 'О нас' },
            de: { label: 'Über uns' },
            ar: { label: 'من نحن' }
        }
    },
    {
        id: '3', label: 'Hizmetler', href: '/hizmetler', order: 3,
        translations: {
            en: { label: 'Services' },
            ru: { label: 'Услуги' },
            de: { label: 'Dienstleistungen' },
            ar: { label: 'خدماتنا' }
        }
    },
    {
        id: '4', label: 'Blog', href: '/blog', order: 4,
        translations: {
            en: { label: 'Blog' },
            ru: { label: 'Блог' },
            de: { label: 'Blog' },
            ar: { label: 'المدونة' }
        }
    },
    {
        id: '5', label: 'Randevu', href: '/randevu', order: 5,
        translations: {
            en: { label: 'Appointment' },
            ru: { label: 'Запись' },
            de: { label: 'Termin' },
            ar: { label: 'موعد' }
        }
    },
    {
        id: '6', label: 'İletişim', href: '/iletisim', order: 6,
        translations: {
            en: { label: 'Contact' },
            ru: { label: 'Контакты' },
            de: { label: 'Kontakt' },
            ar: { label: 'اتصل بنا' }
        }
    },
];

export function MenuProvider({ children }: { children: ReactNode }) {
    const [menuItems, setMenuItems] = useState<MenuItem[]>([]);

    useEffect(() => {
        const saved = localStorage.getItem('site_menu');
        if (saved) {
            try {
                setMenuItems(JSON.parse(saved));
            } catch (e) {
                console.error("Failed to parse menu items", e);
                setMenuItems(defaultMenu);
            }
        } else {
            setMenuItems(defaultMenu);
        }
    }, []);

    useEffect(() => {
        if (menuItems.length > 0) {
            localStorage.setItem('site_menu', JSON.stringify(menuItems));
        }
    }, [menuItems]);

    const addMenuItem = (item: Omit<MenuItem, 'id'>) => {
        const newItem: MenuItem = {
            ...item,
            id: Date.now().toString()
        };
        setMenuItems(prev => [...prev, newItem].sort((a, b) => a.order - b.order));
    };

    const updateMenuItem = (id: string, updatedItem: Partial<MenuItem>) => {
        setMenuItems(prev => prev.map(item => item.id === id ? { ...item, ...updatedItem } : item));
    };

    const deleteMenuItem = (id: string) => {
        setMenuItems(prev => prev.filter(item => item.id !== id && item.parentId !== id));
    };

    const reorderMenuItems = (newItems: MenuItem[]) => {
        setMenuItems(newItems);
    };

    const resetMenu = () => {
        if (confirm('Bütün menü düzenini varsayılana döndürmek istediğinize emin misiniz? Mevcut değişiklikleriniz silinecektir.')) {
            localStorage.removeItem('site_menu');
            setMenuItems(defaultMenu);
        }
    };

    return (
        <MenuContext.Provider value={{ menuItems, addMenuItem, updateMenuItem, deleteMenuItem, reorderMenuItems, resetMenu }}>
            {children}
        </MenuContext.Provider>
    );
}

export function useMenu() {
    const context = useContext(MenuContext);
    if (context === undefined) {
        throw new Error('useMenu must be used within a MenuProvider');
    }
    return context;
}
