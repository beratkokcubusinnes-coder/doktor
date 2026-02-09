"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Service } from '../types/service';

interface ServiceContextType {
    services: Service[];
    addService: (service: Omit<Service, 'id' | 'createdAt' | 'updatedAt'>) => void;
    updateService: (id: string, service: Partial<Service>) => void;
    deleteService: (id: string) => void;
    getServiceBySlug: (slug: string) => Service | undefined;
}

const ServiceContext = createContext<ServiceContextType | undefined>(undefined);

export function ServiceProvider({ children }: { children: ReactNode }) {
    const [services, setServices] = useState<Service[]>([]);

    // Sample initial data if empty
    const initialServices: Service[] = [
        {
            id: '1',
            title: 'Katarakt Cerrahisi',
            slug: 'katarakt-cerrahisi',
            description: 'Modern tekniklerle ağrısız ve hızlı katarakt ameliyatı.',
            content: 'Katarakt, göz merceğinin şeffaflığını kaybederek matlaşmasıdır. Merkezimizde en son teknoloji olan FAKO yöntemi ile katarakt ameliyatları dikişsiz olarak gerçekleştirilmektedir.',
            icon: 'fa-eye',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        },
        {
            id: '2',
            title: 'Lazer Göz Ameliyatı',
            slug: 'lazer-goz-ameliyati',
            description: 'Gözlüklerinden kurtulmak isteyenler için güvenilir çözüm.',
            content: 'Miyop, hipermetrop ve astigmat gibi kırma kusurlarının tedavisinde Excimer Lazer yöntemini kullanıyoruz.',
            icon: 'fa-bolt',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        }
    ];

    useEffect(() => {
        const saved = localStorage.getItem('services');
        if (saved) {
            try {
                setServices(JSON.parse(saved));
            } catch (e) {
                setServices(initialServices);
            }
        } else {
            setServices(initialServices);
        }
    }, []);

    useEffect(() => {
        if (services.length > 0) {
            localStorage.setItem('services', JSON.stringify(services));
        }
    }, [services]);

    const addService = (newService: Omit<Service, 'id' | 'createdAt' | 'updatedAt'>) => {
        const service: Service = {
            ...newService,
            id: Date.now().toString(),
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        };
        setServices(prev => [service, ...prev]);
    };

    const updateService = (id: string, updatedFields: Partial<Service>) => {
        setServices(prev => prev.map(s =>
            s.id === id ? { ...s, ...updatedFields, updatedAt: new Date().toISOString() } : s
        ));
    };

    const deleteService = (id: string) => {
        setServices(prev => prev.filter(s => s.id !== id));
    };

    const getServiceBySlug = (slug: string) => {
        return services.find(s => s.slug === slug);
    };

    return (
        <ServiceContext.Provider value={{ services, addService, updateService, deleteService, getServiceBySlug }}>
            {children}
        </ServiceContext.Provider>
    );
}

export function useServices() {
    const context = useContext(ServiceContext);
    if (context === undefined) {
        throw new Error('useServices must be used within a ServiceProvider');
    }
    return context;
}
