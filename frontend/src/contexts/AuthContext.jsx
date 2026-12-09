import { createContext, useContext, useState} from 'react';
import { useNavigate } from 'react-router';
import authService from '../features/auth/authService';
import {setAccessToken} from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [message, setMessage] = useState(null);
    const [status, setStatus] = useState('unauthenticated');

    const navigate = useNavigate();

    const register = async (payload) => {
        setStatus('loading');

        try{
            const response = await authService.register(payload);

            setMessage('Registration successful. Please log in.');
            navigate('/auth/login');
            return response.data;
        } catch (error) {
            setMessage('Registration failed. Please try again.');
            navigate('/auth/register');
            throw error;
        } finally {
            setStatus('unauthenticated');
        }
    };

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

            const message = error.response?.data?.message;

            throw new Error(message || "Terjadi kesalahan saat login", { cause: error });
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
        message,
        isAuthenticated: status === 'authenticated',
        isLoading: status === 'loading',
        register,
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

