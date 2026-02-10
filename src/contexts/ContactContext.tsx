"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface ContactMessage {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    subject: string;
    message: string;
    date: string;
    status: 'Yeni' | 'Okundu' | 'Yanıtlandı';
}

interface ContactContextType {
    messages: ContactMessage[];
    addMessage: (message: Omit<ContactMessage, 'id' | 'date' | 'status'>) => void;
    updateMessageStatus: (id: string, status: ContactMessage['status']) => void;
    deleteMessage: (id: string) => void;
}

const ContactContext = createContext<ContactContextType | undefined>(undefined);

export function ContactProvider({ children }: { children: ReactNode }) {
    const [messages, setMessages] = useState<ContactMessage[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchMessages = async () => {
            try {
                const response = await fetch('/api/contact');
                if (response.ok) {
                    const data = await response.json();
                    setMessages(data || []);
                }
            } catch (e) {
                console.error("Failed to fetch contact messages", e);
            } finally {
                setIsLoading(false);
            }
        };
        fetchMessages();
    }, []);

    const saveToServer = async (updatedMessages: ContactMessage[]) => {
        try {
            await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(updatedMessages)
            });
        } catch (e) {
            console.error("Failed to sync contact messages with server", e);
        }
    };

    const addMessage = (msg: Omit<ContactMessage, 'id' | 'date' | 'status'>) => {
        const newMessage: ContactMessage = {
            ...msg,
            id: Date.now().toString(),
            date: new Date().toLocaleString('tr-TR'),
            status: 'Yeni'
        };
        const updated = [newMessage, ...messages];
        setMessages(updated);
        saveToServer(updated);
    };

    const updateMessageStatus = (id: string, status: ContactMessage['status']) => {
        const updated = messages.map(msg =>
            msg.id === id ? { ...msg, status } : msg
        );
        setMessages(updated);
        saveToServer(updated);
    };

    const deleteMessage = (id: string) => {
        const updated = messages.filter(msg => msg.id !== id);
        setMessages(updated);
        saveToServer(updated);
    };

    return (
        <ContactContext.Provider value={{ messages, addMessage, updateMessageStatus, deleteMessage }}>
            {!isLoading && children}
        </ContactContext.Provider>
    );
}

export function useContact() {
    const context = useContext(ContactContext);
    if (context === undefined) {
        throw new Error('useContact must be used within a ContactProvider');
    }
    return context;
}
