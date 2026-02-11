import React, { createContext, useState, useEffect, useContext } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { User, AuthStatus } from '../types';

export const DEMO_USERS: User[] = [
    { email: "approved@kraft.com", password: "123456", status: "approved", name: "Approved User" },
    { email: "pending@kraft.com", password: "123456", status: "pending", name: "Pending User" },
    { email: "denied@kraft.com", password: "123456", status: "denied", name: "Denied User" }
];

interface AuthContextType {
    user: User | null;
    isLoading: boolean;
    login: (email: string, password: string) => Promise<{ success: boolean; message?: string }>;
    signup: (userData: Omit<User, 'status'>) => Promise<void>;
    logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({} as AuthContextType);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        checkUser();
    }, []);

    const checkUser = async () => {
        try {
            const storedUser = await AsyncStorage.getItem('user');
            if (storedUser) {
                setUser(JSON.parse(storedUser));
            }
        } catch (e) {
            console.error(e);
        } finally {
            setIsLoading(false);
        }
    };

    const login = async (email: string, password: string) => {
        // 1. Check Demo Users
        const demoUser = DEMO_USERS.find(u => u.email === email && u.password === password);
        if (demoUser) {
            if (demoUser.status === 'approved') {
                await AsyncStorage.setItem('user', JSON.stringify(demoUser));
                setUser(demoUser);
                return { success: true };
            }
            return { success: false, message: `Your account is ${demoUser.status}.` };
        }

        // 2. Check Async Storage (Registered Users)
        const storedUsersJson = await AsyncStorage.getItem('registeredUsers');
        const storedUsers: User[] = storedUsersJson ? JSON.parse(storedUsersJson) : [];
        const foundUser = storedUsers.find(u => u.email === email && u.password === password);

        if (foundUser) {
            if (foundUser.status === 'approved') {
                await AsyncStorage.setItem('user', JSON.stringify(foundUser));
                setUser(foundUser);
                return { success: true };
            }
            return { success: false, message: `Your account is ${foundUser.status}.` };
        }

        return { success: false, message: 'Invalid credentials.' };
    };

    const signup = async (userData: Omit<User, 'status'>) => {
        const newUser: User = { ...userData, status: 'pending' };

        const storedUsersJson = await AsyncStorage.getItem('registeredUsers');
        const storedUsers: User[] = storedUsersJson ? JSON.parse(storedUsersJson) : [];

        storedUsers.push(newUser);
        await AsyncStorage.setItem('registeredUsers', JSON.stringify(storedUsers));

        // Auto-login logic could go here, but spec says "pending" users can't login.
    };

    const logout = async () => {
        await AsyncStorage.removeItem('user');
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, isLoading, login, signup, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
