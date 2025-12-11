import axios from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://185.171.82.155:8000/api';

export interface Author {
    id: number;
    username: string;
    first_name: string;
    last_name: string;
}

export interface Category {
    id: number;
    name: string;
    slug: string;
    description: string;
    post_count: number;
    created_at: string;
}

export interface Tag {
    id: number;
    name: string;
    slug: string;
    post_count: number;
    created_at: string;
}

export interface Post {
    id: number;
    title: string;
    slug: string;
    excerpt: string;
    content?: string;
    image: string | null;
    author: Author;
    category: Category;
    tags: Tag[];
    published_at: string;
    read_time: string;
    created_at?: string;
    updated_at?: string;
}

export interface PaginatedResponse<T> {
    count: number;
    next: string | null;
    previous: string | null;
    results: T[];
}

// Fetch all posts with optional filters
export const fetchPosts = async (params?: {
    category?: string;
    tag?: string;
    search?: string;
    page?: number;
}): Promise<PaginatedResponse<Post>> => {
    const queryParams = new URLSearchParams();

    if (params?.category) queryParams.append('category', params.category);
    if (params?.tag) queryParams.append('tag', params.tag);
    if (params?.search) queryParams.append('search', params.search);
    if (params?.page) queryParams.append('page', params.page.toString());

    const response = await axios.get(`${API_BASE_URL}/posts/?${queryParams.toString()}`);
    return response.data;
};

// Fetch a single post by slug
export const fetchPost = async (slug: string): Promise<Post> => {
    const response = await axios.get(`${API_BASE_URL}/posts/${slug}/`);
    return response.data;
};

// Fetch all categories
export const fetchCategories = async (): Promise<Category[]> => {
    const response = await axios.get<PaginatedResponse<Category>>(`${API_BASE_URL}/categories/`);
    return response.data.results;
};

// Fetch all tags
export const fetchTags = async (): Promise<Tag[]> => {
    const response = await axios.get<PaginatedResponse<Tag>>(`${API_BASE_URL}/tags/`);
    return response.data.results;
};

// Authentication interfaces
export interface User {
    id: number;
    username: string;
    email: string;
    first_name: string;
    last_name: string;
    is_staff: boolean;
}

export interface AuthResponse {
    user: User;
    access: string;
    refresh: string;
}

export interface LoginData {
    username: string;
    password: string;
}

export interface RegisterData {
    username: string;
    email: string;
    password: string;
    password2: string;
    first_name?: string;
    last_name?: string;
}

// Authentication functions
export const login = async (data: LoginData): Promise<AuthResponse> => {
    const response = await axios.post(`${API_BASE_URL}/auth/login/`, data);
    return response.data;
};

export const register = async (data: RegisterData): Promise<AuthResponse> => {
    const response = await axios.post(`${API_BASE_URL}/auth/register/`, data);
    return response.data;
};

export const getProfile = async (token: string): Promise<User> => {
    const response = await axios.get(`${API_BASE_URL}/auth/profile/`, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });
    return response.data;
};

export const refreshToken = async (refresh: string): Promise<{ access: string }> => {
    const response = await axios.post(`${API_BASE_URL}/auth/token/refresh/`, {
        refresh,
    });
    return response.data;
};

// Post creation (admin only)
export const createPost = async (
    token: string,
    postData: {
        title: string;
        excerpt: string;
        content: string;
        category: number;
        tags?: number[];
        image?: File;
    }
): Promise<Post> => {
    const formData = new FormData();
    formData.append('title', postData.title);
    formData.append('excerpt', postData.excerpt);
    formData.append('content', postData.content);
    formData.append('category', postData.category.toString());
    formData.append('status', 'published');

    if (postData.tags) {
        postData.tags.forEach(tag => formData.append('tags', tag.toString()));
    }

    if (postData.image) {
        formData.append('image', postData.image);
    }

    const response = await axios.post(`${API_BASE_URL}/posts/`, formData, {
        headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'multipart/form-data',
        },
    });
    return response.data;
};
