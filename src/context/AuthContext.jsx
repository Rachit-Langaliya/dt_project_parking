import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    // Roles: 'admin', 'guard', 'user'
    const [user, setUser] = useState({ role: 'admin', name: 'Admin User' });

    const login = (role) => {
        let name = '';
        switch (role) {
            case 'admin': name = 'System Administrator'; break;
            case 'guard': name = 'Security Officer'; break;
            case 'user': name = 'Guest User'; break;
            default: name = 'User';
        }
        setUser({ role, name });
    };

    const logout = () => {
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};
