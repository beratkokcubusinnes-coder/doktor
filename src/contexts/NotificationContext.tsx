"use client";

import { createContext, useContext, useMemo, ReactNode } from 'react';
import { useAppointments } from './AppointmentContext';
import { useComments } from './CommentContext';
import { useContact } from './ContactContext';

export interface Notification {
    id: string;
    type: 'appointment' | 'comment' | 'contact';
    title: string;
    description: string;
    date: string;
    href: string;
}

interface NotificationContextType {
    notifications: Notification[];
    unreadCount: number;
    markAsRead: (id: string) => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export function NotificationProvider({ children }: { children: ReactNode }) {
    const { appointments, updateStatus } = useAppointments();
    const { comments, updateComment } = useComments();
    const { messages, updateMessageStatus } = useContact();

    const notifications = useMemo(() => {
        const list: Notification[] = [];

        // Pending Appointments
        appointments.filter(app => app.status === 'Beklemede').forEach(app => {
            list.push({
                id: `app-${app.id}`,
                type: 'appointment',
                title: 'Yeni Randevu',
                description: `${app.name} tarafından yeni bir randevu talebi var.`,
                date: app.createdAt || new Date().toISOString(),
                href: '/admin/randevular'
            });
        });

        // Pending Comments
        comments.filter(c => c.status === 'pending').forEach(c => {
            list.push({
                id: `com-${c.id}`,
                type: 'comment',
                title: 'Yeni Yorum',
                description: `${c.name} bir yorum bıraktı.`,
                date: c.date,
                href: '/admin/yorumlar'
            });
        });

        // New Contact Messages
        messages.filter(m => m.status === 'Yeni').forEach(m => {
            list.push({
                id: `con-${m.id}`,
                type: 'contact',
                title: 'Yeni Mesaj',
                description: `${m.firstName} ${m.lastName} bir mesaj gönderdi.`,
                date: m.date,
                href: '/admin/iletisim'
            });
        });

        // Sort by date descending
        return list.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    }, [appointments, comments, messages]);

    const markAsRead = (id: string) => {
        const [type, actualId] = id.split('-');

        switch (type) {
            case 'app':
                updateStatus(actualId, 'Onaylandı');
                break;
            case 'com':
                updateComment(actualId, { status: 'approved' });
                break;
            case 'con':
                updateMessageStatus(actualId, 'Okundu');
                break;
        }
    };

    return (
        <NotificationContext.Provider value={{ notifications, unreadCount: notifications.length, markAsRead }}>
            {children}
        </NotificationContext.Provider>
    );
}

export function useNotifications() {
    const context = useContext(NotificationContext);
    if (context === undefined) {
        throw new Error('useNotifications must be used within a NotificationProvider');
    }
    return context;
}
