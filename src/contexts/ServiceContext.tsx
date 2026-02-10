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
    const [isLoading, setIsLoading] = useState(true);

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
        const fetchServices = async () => {
            try {
                const response = await fetch('/api/services');
                if (response.ok) {
                    const data = await response.json();
                    if (data && data.length > 0) {
                        setServices(data);
                    } else {
                        setServices(initialServices);
                    }
                }
            } catch (e) {
                console.error("Failed to fetch services", e);
                setServices(initialServices);
            } finally {
                setIsLoading(false);
            }
        };
        fetchServices();
    }, []);

    const saveToServer = async (updatedServices: Service[]) => {
        try {
            await fetch('/api/services', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(updatedServices)
            });
        } catch (e) {
            console.error("Failed to sync services with server", e);
        }
    };

    const addService = (newService: Omit<Service, 'id' | 'createdAt' | 'updatedAt'>) => {
        const service: Service = {
            ...newService,
            id: Date.now().toString(),
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        };
        const updated = [service, ...services];
        setServices(updated);
        saveToServer(updated);
    };

    const updateService = (id: string, updatedFields: Partial<Service>) => {
        const updated = services.map(s =>
            s.id === id ? { ...s, ...updatedFields, updatedAt: new Date().toISOString() } : s
        );
        setServices(updated);
        saveToServer(updated);
    };

    const deleteService = (id: string) => {
        const updated = services.filter(s => s.id !== id);
        setServices(updated);
        saveToServer(updated);
    };

    const getServiceBySlug = (slug: string) => {
        return services.find(s => s.slug === slug);
    };

    return (
        <ServiceContext.Provider value={{ services, addService, updateService, deleteService, getServiceBySlug }}>
            {!isLoading && children}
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
