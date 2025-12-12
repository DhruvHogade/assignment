const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

interface ApiOptions {
    method?: string;
    body?: unknown;
    token?: string | null;
}

async function apiCall<T>(endpoint: string, options: ApiOptions = {}): Promise<T> {
    const { method = 'GET', body, token } = options;

    const headers: Record<string, string> = {
        'Content-Type': 'application/json',
    };

    if (token) {
        headers['Authorization'] = `Bearer ${token}`;
    }

    const config: RequestInit = {
        method,
        headers,
    };

    if (body) {
        config.body = JSON.stringify(body);
    }

    const res = await fetch(`${API_URL}${endpoint}`, config);
    const data = await res.json();

    if (!res.ok) {
        throw new Error(data.message || 'API request failed');
    }

    return data;
}

export const tasksApi = {
    getAll: (token: string, params?: Record<string, string>) => {
        const queryString = params ? `?${new URLSearchParams(params).toString()}` : '';
        return apiCall<{ success: boolean; data: Task[]; pagination: Pagination }>(`/tasks${queryString}`, { token });
    },

    getById: (token: string, id: string) =>
        apiCall<{ success: boolean; data: Task }>(`/tasks/${id}`, { token }),

    create: (token: string, task: CreateTaskInput) =>
        apiCall<{ success: boolean; data: Task }>('/tasks', { method: 'POST', body: task, token }),

    update: (token: string, id: string, task: Partial<Task>) =>
        apiCall<{ success: boolean; data: Task }>(`/tasks/${id}`, { method: 'PUT', body: task, token }),

    delete: (token: string, id: string) =>
        apiCall<{ success: boolean; message: string }>(`/tasks/${id}`, { method: 'DELETE', token }),

    getStats: (token: string) =>
        apiCall<{ success: boolean; data: TaskStats }>('/tasks/stats/summary', { token }),
};

export const usersApi = {
    getProfile: (token: string) =>
        apiCall<{ success: boolean; user: User }>('/users/profile', { token }),

    updateProfile: (token: string, data: Partial<User>) =>
        apiCall<{ success: boolean; user: User }>('/users/profile', { method: 'PUT', body: data, token }),

    updatePassword: (token: string, currentPassword: string, newPassword: string) =>
        apiCall<{ success: boolean; message: string }>('/users/password', {
            method: 'PUT',
            body: { currentPassword, newPassword },
            token
        }),
};

export interface User {
    id: string;
    name: string;
    email: string;
    avatar?: string;
    createdAt?: string;
}

export interface Task {
    _id: string;
    title: string;
    description?: string;
    status: 'pending' | 'in-progress' | 'completed';
    priority: 'low' | 'medium' | 'high';
    dueDate?: string;
    createdAt: string;
    updatedAt: string;
}

export interface CreateTaskInput {
    title: string;
    description?: string;
    status?: 'pending' | 'in-progress' | 'completed';
    priority?: 'low' | 'medium' | 'high';
    dueDate?: string;
}

export interface Pagination {
    page: number;
    limit: number;
    total: number;
    pages: number;
}

export interface TaskStats {
    total: number;
    pending: number;
    'in-progress': number;
    completed: number;
}
