import React, { createContext } from "react";
import type { UserModel } from "../api/models/UserModel";

export type User = UserModel;

interface AuthContextType {
    user: User | null;
    isAuthenticated: boolean;
    // True while checking for an existing session on app start
    isLoading: boolean;
    login: (userData: User) => void;
    logout: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function useAuth() {
	const context = React.useContext(AuthContext);
	if (!context) {
		throw new Error("useAuth must be used within an AuthProvider");
	}
	return context;
}