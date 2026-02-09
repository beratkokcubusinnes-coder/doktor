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

    useEffect(() => {
        const savedMessages = localStorage.getItem('contact_messages');
        if (savedMessages) {
            setMessages(JSON.parse(savedMessages));
        }
    }, []);

    const addMessage = (msg: Omit<ContactMessage, 'id' | 'date' | 'status'>) => {
        const newMessage: ContactMessage = {
            ...msg,
            id: Date.now().toString(),
            date: new Date().toLocaleString('tr-TR'),
            status: 'Yeni'
        };
        const updatedMessages = [newMessage, ...messages];
        setMessages(updatedMessages);
        localStorage.setItem('contact_messages', JSON.stringify(updatedMessages));
    };

    const updateMessageStatus = (id: string, status: ContactMessage['status']) => {
        const updatedMessages = messages.map(msg =>
            msg.id === id ? { ...msg, status } : msg
        );
        setMessages(updatedMessages);
        localStorage.setItem('contact_messages', JSON.stringify(updatedMessages));
    };

    const deleteMessage = (id: string) => {
        const updatedMessages = messages.filter(msg => msg.id !== id);
        setMessages(updatedMessages);
        localStorage.setItem('contact_messages', JSON.stringify(updatedMessages));
    };

    return (
        <ContactContext.Provider value={{ messages, addMessage, updateMessageStatus, deleteMessage }}>
            {children}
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
