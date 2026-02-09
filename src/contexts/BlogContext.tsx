"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { BlogPost, Category } from '../types/blog';

interface BlogContextType {
    posts: BlogPost[];
    categories: Category[];
    addPost: (post: Omit<BlogPost, 'id' | 'date'>) => void;
    updatePost: (id: string, updatedPost: Partial<BlogPost>) => void;
    deletePost: (id: string) => void;
    getPostBySlug: (slug: string) => BlogPost | undefined;
    getPostById: (id: string) => BlogPost | undefined;
    // Category functions
    addCategory: (category: Omit<Category, 'id'>) => void;
    updateCategory: (id: string, updatedCategory: Partial<Category>) => void;
    deleteCategory: (id: string) => void;
}

const BlogContext = createContext<BlogContextType | undefined>(undefined);

const initialCategories: Category[] = [
    { id: '1', name: 'Göz Bakımı', slug: 'goz-bakimi', description: 'Genel göz sağlığı ve bakımı hakkında ipuçları.' },
    { id: '2', name: 'Cerrahi', slug: 'cerrahi', description: 'Göz cerrahisi süreçleri ve operasyonlar.' },
    { id: '3', name: 'Teknoloji', slug: 'teknoloji', description: 'Tıptaki son teknolojik gelişmeler.' }
];

const initialPosts: BlogPost[] = [];

export function BlogProvider({ children }: { children: ReactNode }) {
    const [posts, setPosts] = useState<BlogPost[]>([]);
    const [categories, setCategories] = useState<Category[]>([]);

    useEffect(() => {
        const savedPosts = localStorage.getItem('blog_posts');
        const savedCategories = localStorage.getItem('blog_categories');

        if (savedPosts) {
            try {
                setPosts(JSON.parse(savedPosts));
            } catch (e) {
                setPosts(initialPosts);
            }
        } else {
            setPosts(initialPosts);
        }

        if (savedCategories) {
            try {
                setCategories(JSON.parse(savedCategories));
            } catch (e) {
                setCategories(initialCategories);
            }
        } else {
            setCategories(initialCategories);
        }
    }, []);

    useEffect(() => {
        localStorage.setItem('blog_posts', JSON.stringify(posts));
        localStorage.setItem('blog_categories', JSON.stringify(categories));
    }, [posts, categories]);

    const addPost = (newPost: Omit<BlogPost, 'id' | 'date'>) => {
        const post: BlogPost = {
            ...newPost,
            id: Date.now().toString(),
            date: new Date().toISOString()
        };
        setPosts(prev => [post, ...prev]);
    };

    const updatePost = (id: string, updatedPost: Partial<BlogPost>) => {
        setPosts(prev => prev.map(p => p.id === id ? { ...p, ...updatedPost } : p));
    };

    const deletePost = (id: string) => {
        setPosts(prev => prev.filter(p => p.id !== id));
    };

    const getPostBySlug = (slug: string) => posts.find(p => p.slug === slug);
    const getPostById = (id: string) => posts.find(p => p.id === id);

    const addCategory = (newCat: Omit<Category, 'id'>) => {
        const cat: Category = { ...newCat, id: Date.now().toString() };
        setCategories(prev => [...prev, cat]);
    };

    const updateCategory = (id: string, updatedCat: Partial<Category>) => {
        setCategories(prev => prev.map(c => c.id === id ? { ...c, ...updatedCat } : c));
    };

    const deleteCategory = (id: string) => {
        setCategories(prev => prev.filter(c => c.id !== id));
    };

    return (
        <BlogContext.Provider value={{
            posts, categories, addPost, updatePost, deletePost, getPostBySlug, getPostById,
            addCategory, updateCategory, deleteCategory
        }}>
            {children}
        </BlogContext.Provider>
    );
}

export function useBlog() {
    const context = useContext(BlogContext);
    if (context === undefined) {
        throw new Error('useBlog must be used within a BlogProvider');
    }
    return context;
}
