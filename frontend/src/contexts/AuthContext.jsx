import { createContext, useContext, useState } from 'react';

import authService from '../services/authService';
import {setAccessToken} from '../libs/axios';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [status, setStatus] = useState('unauthenticated');

    const login = async (credentials) => {
        setStatus('loading');
    
        try {
            const response = await authService.login(credentials);

            const accessToken = response.data;

            setAccessToken(accessToken);

            const user = await authService.me();

            setUser(user.data);

            setStatus('authenticated');

            return user.data;
        } catch (error) {
            setAccessToken(null);
            setUser(null);
            setStatus('unauthenticated');

            throw error;
        }
    };

    const logout = () => {
        setAccessToken(null);
        setUser(null);
        setStatus('unauthenticated');
    }

    const value = {
        user,
        status,
        isAuthenticated: status === 'authenticated',
        isLoading: status === 'loading',
        login,
        logout,
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }

    return context;
}

