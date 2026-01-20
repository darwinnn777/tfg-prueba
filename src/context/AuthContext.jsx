import React, { createContext, useState, useContext, useEffect } from 'react';
import storage from '../utils/storage';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);

    useEffect(() => {
        // Check for persisted session
        const savedUser = storage.get('auth_user');
        if (savedUser) {
            setUser(savedUser);
        }
    }, []);

    const login = (role) => {
        // Role: 'admin' | 'supervisor'
        const newUser = { role, name: role === 'admin' ? 'Administrador' : 'Supervisor' };
        setUser(newUser);
        storage.set('auth_user', newUser);
    };

    const logout = () => {
        setUser(null);
        storage.remove('auth_user');
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user, isAdmin: user?.role === 'admin' }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
