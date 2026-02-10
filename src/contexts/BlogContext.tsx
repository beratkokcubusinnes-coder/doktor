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
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchBlogData = async () => {
            try {
                const response = await fetch('/api/blog');
                if (response.ok) {
                    const data = await response.json();
                    setPosts(data.posts || []);
                    setCategories(data.categories && data.categories.length > 0 ? data.categories : initialCategories);
                }
            } catch (e) {
                console.error("Failed to fetch blog data", e);
                setCategories(initialCategories);
            } finally {
                setIsLoading(false);
            }
        };
        fetchBlogData();
    }, []);

    const saveToServer = async (p: BlogPost[], c: Category[]) => {
        try {
            await fetch('/api/blog', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ posts: p, categories: c })
            });
        } catch (e) {
            console.error("Failed to sync blog data with server", e);
        }
    };

    const addPost = (newPost: Omit<BlogPost, 'id' | 'date'>) => {
        const post: BlogPost = {
            ...newPost,
            id: Date.now().toString(),
            date: new Date().toISOString()
        };
        const updatedPosts = [post, ...posts];
        setPosts(updatedPosts);
        saveToServer(updatedPosts, categories);
    };

    const updatePost = (id: string, updatedPost: Partial<BlogPost>) => {
        const updatedPosts = posts.map(p => p.id === id ? { ...p, ...updatedPost } : p);
        setPosts(updatedPosts);
        saveToServer(updatedPosts, categories);
    };

    const deletePost = (id: string) => {
        const updatedPosts = posts.filter(p => p.id !== id);
        setPosts(updatedPosts);
        saveToServer(updatedPosts, categories);
    };

    const getPostBySlug = (slug: string) => posts.find(p => p.slug === slug);
    const getPostById = (id: string) => posts.find(p => p.id === id);

    const addCategory = (newCat: Omit<Category, 'id'>) => {
        const cat: Category = { ...newCat, id: Date.now().toString() };
        const updatedCats = [...categories, cat];
        setCategories(updatedCats);
        saveToServer(posts, updatedCats);
    };

    const updateCategory = (id: string, updatedCat: Partial<Category>) => {
        const updatedCats = categories.map(c => c.id === id ? { ...c, ...updatedCat } : c);
        setCategories(updatedCats);
        saveToServer(posts, updatedCats);
    };

    const deleteCategory = (id: string) => {
        const updatedCats = categories.filter(c => c.id !== id);
        setCategories(updatedCats);
        saveToServer(posts, updatedCats);
    };

    return (
        <BlogContext.Provider value={{
            posts, categories, addPost, updatePost, deletePost, getPostBySlug, getPostById,
            addCategory, updateCategory, deleteCategory
        }}>
            {!isLoading && children}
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
