import { useCallback, useEffect, useState } from 'react';
import { createUser, deleteUser, fetchUsers, getMe, login, logout, updateUser } from '../api/userApi';

export function useUserService() {
    const [user, setUser] = useState(null);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    // ===== AUTH =====
    const loginUser = useCallback(async (email, password) => {
        try {
            const data = await login(email, password);
            if (data.token) {
                localStorage.setItem('authToken', data.token);
                setUser(data.user);
                setIsAuthenticated(true);
                await loadUsers();
                return { success: true, user: data.user };
            }
            return { success: false, message: data.message || 'Login failed' };
        } catch (err) {
            const msg = err.response?.data?.message || err.message || 'An error occurred';
            return { success: false, message: msg };
        }
    }, []);

    const logoutUser = useCallback(async () => {
        try {
            await logout();
        } catch (err) {
            // ignore
        } finally {
            localStorage.removeItem('authToken');
            setUser(null);
            setIsAuthenticated(false);
            setUsers([]);
        }
    }, []);

    const loadProfile = useCallback(async () => {
        try {
            const data = await getMe();
            setUser(data.user);
            setIsAuthenticated(true);
        } catch (err) {
            localStorage.removeItem('authToken');
            setUser(null);
            setIsAuthenticated(false);
        }
    }, []);

    // ===== CRUD USERS =====
    const loadUsers = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const data = await fetchUsers();
            setUsers(data);
        } catch (err) {
            setError('Failed to load users.');
        } finally {
            setLoading(false);
        }
    }, []);

    const addUser = useCallback(async (userData) => {
        try {
            const newUser = await createUser(userData);
            setUsers(prev => [...prev, newUser]);
            return { success: true, data: newUser };
        } catch (err) {
            setError('Failed to add user.');
            return { success: false };
        }
    }, []);

    const editUser = useCallback(async (id, userData) => {
        try {
            const updated = await updateUser(id, userData);
            setUsers(prev => prev.map(u => u.id === id ? updated : u));
            return { success: true, data: updated };
        } catch (err) {
            setError('Failed to update user.');
            return { success: false };
        }
    }, []);

    const removeUser = useCallback(async (id) => {
        try {
            await deleteUser(id);
            setUsers(prev => prev.filter(u => u.id !== id));
            return { success: true };
        } catch (err) {
            setError('Failed to delete user.');
            return { success: false };
        }
    }, []);

    // Load profile & users saat token tersedia
    useEffect(() => {
        const token = localStorage.getItem('authToken');
        if (token) {
            loadProfile().then(() => {
                loadUsers();
            });
        }
    }, [loadProfile, loadUsers]);

    return {
        user,
        isAuthenticated,
        users,
        loading,
        error,
        loginUser,
        logoutUser,
        loadUsers,
        addUser,
        editUser,
        removeUser,
    };
}