"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Appointment } from '../types/appointment';

interface AppointmentWithId extends Appointment {
    id: string;
    status: 'Beklemede' | 'Onaylandı' | 'Tamamlandı' | 'İptal Edildi';
    createdAt: string;
}

interface AppointmentContextType {
    appointments: AppointmentWithId[];
    addAppointment: (appointment: Appointment) => void;
    updateStatus: (id: string, status: AppointmentWithId['status']) => void;
    deleteAppointment: (id: string) => void;
}

const AppointmentContext = createContext<AppointmentContextType | undefined>(undefined);

export function AppointmentProvider({ children }: { children: ReactNode }) {
    const [appointments, setAppointments] = useState<AppointmentWithId[]>([]);

    // Load from API on mount
    useEffect(() => {
        const fetchAppointments = async () => {
            try {
                const response = await fetch('/api/appointments');
                if (response.ok) {
                    const data = await response.json();
                    setAppointments(data);
                }
            } catch (e) {
                console.error("Failed to fetch appointments", e);
            }
        };
        fetchAppointments();
    }, []);

    const addAppointment = async (newApp: Appointment) => {
        try {
            const response = await fetch('/api/appointments', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(newApp)
            });
            if (response.ok) {
                const savedApp = await response.json();
                setAppointments(prev => [savedApp, ...prev]);
            }
        } catch (e) {
            console.error("Failed to add appointment", e);
        }
    };

    const updateStatus = async (id: string, status: AppointmentWithId['status']) => {
        try {
            const response = await fetch('/api/appointments', {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ id, status })
            });
            if (response.ok) {
                setAppointments(prev => prev.map(app =>
                    app.id === id ? { ...app, status } : app
                ));
            }
        } catch (e) {
            console.error("Failed to update status", e);
        }
    };

    const deleteAppointment = async (id: string) => {
        try {
            const response = await fetch(`/api/appointments?id=${id}`, {
                method: 'DELETE'
            });
            if (response.ok) {
                setAppointments(prev => prev.filter(app => app.id !== id));
            }
        } catch (e) {
            console.error("Failed to delete appointment", e);
        }
    };

    return (
        <AppointmentContext.Provider value={{ appointments, addAppointment, updateStatus, deleteAppointment }}>
            {children}
        </AppointmentContext.Provider>
    );
}

export function useAppointments() {
    const context = useContext(AppointmentContext);
    if (context === undefined) {
        throw new Error('useAppointments must be used within an AppointmentProvider');
    }
    return context;
}
