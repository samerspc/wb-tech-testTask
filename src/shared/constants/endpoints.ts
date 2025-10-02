export const ENDPOINTS = {
    USERS: '/users',
    USER_BY_ID: (id: string | number) => `/users/${id}`,
};

export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? '';