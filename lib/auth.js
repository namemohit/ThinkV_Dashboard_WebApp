import axios from 'axios';
import Cookies from 'js-cookie';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api';

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Add a request interceptor to inject the token
api.interceptors.request.use(
    (config) => {
        const token = Cookies.get('accessToken');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

export const login = async (email, password) => {
    try {
        // MOCK AUTHENTICATION LOGIC
        if (email === 'test@example.com' && password === 'password123') {
            // Simulate API delay
            await new Promise(resolve => setTimeout(resolve, 800));
            const mockToken = 'mock-jwt-token-for-testing';
            Cookies.set('accessToken', mockToken, { expires: 1 }); // 1 day
            return { accessToken: mockToken, user: { name: 'Test User', email } };
        } else {
            // Fallback: try the real API just in case there's a backend
            const response = await api.post('/auth/login', { email, password }).catch(err => {
                throw new Error('Invalid email or password. Please use test@example.com / password123');
            });
            if (response?.data?.accessToken) {
                Cookies.set('accessToken', response.data.accessToken, { expires: 1 });
            }
            return response?.data;
        }
    } catch (error) {
        throw error.response?.data || error;
    }
};

export const logout = async () => {
    try {
        await api.post('/auth/logout');
    } catch (error) {
        console.error('Logout error', error);
    } finally {
        Cookies.remove('accessToken');
        // Let the backend clear the refreshToken
        window.location.href = '/login';
    }
};

export default api;
