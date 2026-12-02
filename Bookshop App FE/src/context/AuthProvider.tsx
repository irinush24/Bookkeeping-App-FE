import React from "react";
import { AuthContext, type User } from "./AuthContext";
import { authApi } from "../api/clients/authApi";

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const [user, setUser] = React.useState<User | null>(null);
    const [isLoading, setIsLoading] = React.useState(true);

    // Restore the session from the sign-in cookie after a page refresh
    React.useEffect(() => {
        let cancelled = false;

        authApi.me()
            .then((me) => { if (!cancelled) setUser(me); })
            .catch(() => { if (!cancelled) setUser(null); })
            .finally(() => { if (!cancelled) setIsLoading(false); });

        return () => { cancelled = true; };
    }, []);

    const login = (userData: User) => {
        setUser(userData);
    };

    const logout = async () => {
        try {
            await authApi.logout();
        } catch (error) {
            console.error("Logout failed:", error);
        }
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, isAuthenticated: !!user, isLoading, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}
