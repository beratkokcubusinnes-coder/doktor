"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Comment } from '../types/comment';

interface CommentContextType {
    comments: Comment[];
    addComment: (comment: Omit<Comment, 'id' | 'date' | 'status'>) => void;
    deleteComment: (id: string) => void;
    updateComment: (id: string, updatedComment: Partial<Comment>) => void;
    getCommentsBySlug: (slug: string) => Comment[];
}

const CommentContext = createContext<CommentContextType | undefined>(undefined);

export function CommentProvider({ children }: { children: ReactNode }) {
    const [comments, setComments] = useState<Comment[]>([]);

    useEffect(() => {
        const saved = localStorage.getItem('service_comments');
        if (saved) {
            try {
                const parsed = JSON.parse(saved);
                // Migration: Ensure all comments have a status
                const migrated = parsed.map((c: any) => ({
                    ...c,
                    status: c.status || 'approved'
                }));
                setComments(migrated);
            } catch (e) {
                console.error("Failed to parse comments", e);
            }
        }
    }, []);

    useEffect(() => {
        localStorage.setItem('service_comments', JSON.stringify(comments));
    }, [comments]);

    const addComment = (newComment: Omit<Comment, 'id' | 'date' | 'status'>) => {
        const comment: Comment = {
            ...newComment,
            id: Date.now().toString(),
            date: new Date().toISOString(),
            status: 'pending' // Users start as pending
        };
        setComments(prev => [comment, ...prev]);
    };

    const deleteComment = (id: string) => {
        setComments(prev => prev.filter(c => c.id !== id));
    };

    const updateComment = (id: string, updatedComment: Partial<Comment>) => {
        setComments(prev => prev.map(c => c.id === id ? { ...c, ...updatedComment } : c));
    };

    const getCommentsBySlug = (slug: string) => {
        return comments.filter(c => c.serviceSlug === slug && c.status === 'approved');
    };

    return (
        <CommentContext.Provider value={{ comments, addComment, deleteComment, updateComment, getCommentsBySlug }}>
            {children}
        </CommentContext.Provider>
    );
}

export function useComments() {
    const context = useContext(CommentContext);
    if (context === undefined) {
        throw new Error('useComments must be used within a CommentProvider');
    }
    return context;
}
