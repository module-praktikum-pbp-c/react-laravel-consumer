import apiClient from './client';

// ===== AUTH =====
export const login = async (email, password) => {
    const response = await apiClient.post('/login', { email, password });
    return response.data;
};

export const logout = async () => {
    await apiClient.post('/logout');
};

export const getMe = async () => {
    const response = await apiClient.get('/me');
    return response.data;
};

// ===== CRUD USERS =====
export const fetchUsers = async () => {
    const response = await apiClient.get('/users');
    return response.data.data;
};

export const createUser = async (userData) => {
    const response = await apiClient.post('/users', userData);
    return response.data.data;
};

export const updateUser = async (id, userData) => {
    const response = await apiClient.put(`/users/${id}`, userData);
    return response.data.data;
};

export const deleteUser = async (id) => {
    await apiClient.delete(`/users/${id}`);
};