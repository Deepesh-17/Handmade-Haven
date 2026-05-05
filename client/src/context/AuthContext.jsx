import { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
 const [user, setUser] = useState(null);
 const [token, setToken] = useState(null);
 const [loading, setLoading] = useState(true);

 useEffect(() => {
 // Rehydrate from localStorage on mount
 const storedToken = localStorage.getItem('hh_token');
 const storedUser = localStorage.getItem('hh_user');
 if (storedToken && storedUser) {
 try {
 setToken(storedToken);
 setUser(JSON.parse(storedUser));
 } catch {
 localStorage.removeItem('hh_token');
 localStorage.removeItem('hh_user');
 }
 }
 setLoading(false);
 }, []);

 const saveSession = (tokenVal, userVal) => {
 setToken(tokenVal);
 setUser(userVal);
 localStorage.setItem('hh_token', tokenVal);
 localStorage.setItem('hh_user', JSON.stringify(userVal));
 };

 const login = async (email, password) => {
 const { data } = await axios.post(
 `${import.meta.env.VITE_API_URL}/api/auth/login`,
 { email, password }
 );
 saveSession(data.token, data.user);
 return data.user;
 };

 const register = async (name, email, password) => {
 const { data } = await axios.post(
 `${import.meta.env.VITE_API_URL}/api/auth/register`,
 { name, email, password }
 );
 saveSession(data.token, data.user);
 return data.user;
 };

 const logout = () => {
 setUser(null);
 setToken(null);
 localStorage.removeItem('hh_token');
 localStorage.removeItem('hh_user');
 };

 return (
 <AuthContext.Provider value={{ user, token, loading, login, register, logout }}>
 {children}
 </AuthContext.Provider>
 );
};

export const useAuth = () => {
 const ctx = useContext(AuthContext);
 if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
 return ctx;
};
