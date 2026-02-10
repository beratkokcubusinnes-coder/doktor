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
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchComments = async () => {
            try {
                const response = await fetch('/api/comments');
                if (response.ok) {
                    const data = await response.json();
                    // Migration: Ensure all comments have a status
                    const migrated = data.map((c: any) => ({
                        ...c,
                        status: c.status || 'approved'
                    }));
                    setComments(migrated);
                }
            } catch (e) {
                console.error("Failed to fetch comments", e);
            } finally {
                setIsLoading(false);
            }
        };
        fetchComments();
    }, []);

    const saveToServer = async (updatedComments: Comment[]) => {
        try {
            await fetch('/api/comments', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(updatedComments)
            });
        } catch (e) {
            console.error("Failed to sync comments with server", e);
        }
    };

    const addComment = (newComment: Omit<Comment, 'id' | 'date' | 'status'>) => {
        const comment: Comment = {
            ...newComment,
            id: Date.now().toString(),
            date: new Date().toISOString(),
            status: 'pending' // Users start as pending
        };
        const updated = [comment, ...comments];
        setComments(updated);
        saveToServer(updated);
    };

    const deleteComment = (id: string) => {
        const updated = comments.filter(c => c.id !== id);
        setComments(updated);
        saveToServer(updated);
    };

    const updateComment = (id: string, updatedComment: Partial<Comment>) => {
        const updated = comments.map(c => c.id === id ? { ...c, ...updatedComment } : c);
        setComments(updated);
        saveToServer(updated);
    };

    const getCommentsBySlug = (slug: string) => {
        return comments.filter(c => c.serviceSlug === slug && c.status === 'approved');
    };

    return (
        <CommentContext.Provider value={{ comments, addComment, deleteComment, updateComment, getCommentsBySlug }}>
            {!isLoading && children}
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
