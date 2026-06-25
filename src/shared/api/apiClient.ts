const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

export const apiClient = {
    get: async <T>(endpoint: string): Promise<T> => {
        const response = await fetch(`${BASE_URL}${endpoint}`);
        if (!response.ok) throw new Error(`Error GET ${endpoint}`);
        return response.json();
    },
    post: async <T>(endpoint: string, body: any): Promise<T> => {
        const response = await fetch(`${BASE_URL}${endpoint}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body)
        });
        if (!response.ok) throw new Error(`Error POST ${endpoint}`);
        return response.json();
    },
    patch: async <T>(endpoint: string, body: any): Promise<T> => {
        const response = await fetch(`${BASE_URL}${endpoint}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body)
        });
        if (!response.ok) throw new Error(`Error PATCH ${endpoint}`);
        return response.json();
    }
}
