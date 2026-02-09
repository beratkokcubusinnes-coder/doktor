"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface AdminProfile {
    name: string;
    username: string;
    avatar: string;
}

interface AdminProfileContextType {
    profile: AdminProfile | null;
    refreshProfile: () => Promise<void>;
}

const AdminProfileContext = createContext<AdminProfileContextType | undefined>(undefined);

export function AdminProfileProvider({ children }: { children: ReactNode }) {
    const [profile, setProfile] = useState<AdminProfile | null>(null);

    const fetchProfile = async () => {
        try {
            const response = await fetch('/api/admin/profile');
            if (response.ok) {
                const data = await response.json();
                setProfile(data);
            }
        } catch (error) {
            console.error('Error fetching admin profile:', error);
        }
    };

    useEffect(() => {
        fetchProfile();
    }, []);

    return (
        <AdminProfileContext.Provider value={{ profile, refreshProfile: fetchProfile }}>
            {children}
        </AdminProfileContext.Provider>
    );
}

export function useAdminProfile() {
    const context = useContext(AdminProfileContext);
    if (context === undefined) {
        throw new Error('useAdminProfile must be used within an AdminProfileProvider');
    }
    return context;
}
