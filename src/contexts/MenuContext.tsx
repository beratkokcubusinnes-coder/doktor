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
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchMenu = async () => {
            try {
                const response = await fetch('/api/menu');
                if (response.ok) {
                    const data = await response.json();
                    if (data && data.length > 0) {
                        setMenuItems(data);
                    } else {
                        setMenuItems(defaultMenu);
                    }
                }
            } catch (e) {
                console.error("Failed to fetch menu", e);
                setMenuItems(defaultMenu);
            } finally {
                setIsLoading(false);
            }
        };
        fetchMenu();
    }, []);

    const saveToServer = async (items: MenuItem[]) => {
        try {
            await fetch('/api/menu', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(items)
            });
        } catch (e) {
            console.error("Failed to sync menu with server", e);
        }
    };

    const addMenuItem = (item: Omit<MenuItem, 'id'>) => {
        const newItem: MenuItem = {
            ...item,
            id: Date.now().toString()
        };
        const updated = [...menuItems, newItem].sort((a, b) => a.order - b.order);
        setMenuItems(updated);
        saveToServer(updated);
    };

    const updateMenuItem = (id: string, updatedItem: Partial<MenuItem>) => {
        const updated = menuItems.map(item => item.id === id ? { ...item, ...updatedItem } : item);
        setMenuItems(updated);
        saveToServer(updated);
    };

    const deleteMenuItem = (id: string) => {
        const updated = menuItems.filter(item => item.id !== id && item.parentId !== id);
        setMenuItems(updated);
        saveToServer(updated);
    };

    const reorderMenuItems = (newItems: MenuItem[]) => {
        setMenuItems(newItems);
        saveToServer(newItems);
    };

    const resetMenu = () => {
        if (confirm('Bütün menü düzenini varsayılana döndürmek istediğinize emin misiniz? Mevcut değişiklikleriniz silinecektir.')) {
            setMenuItems(defaultMenu);
            saveToServer(defaultMenu);
        }
    };

    return (
        <MenuContext.Provider value={{ menuItems, addMenuItem, updateMenuItem, deleteMenuItem, reorderMenuItems, resetMenu }}>
            {!isLoading && children}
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
