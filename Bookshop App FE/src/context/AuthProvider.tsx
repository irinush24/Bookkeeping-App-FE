import React from "react";
import { AuthContext, type User } from "./AuthContext";
import { authApi } from "../api/clients/authApi";

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
	const [user, setUser] = React.useState<User | null>(null);
	const [checking, setChecking] = React.useState(true);

	// Restore the cookie session after a page refresh.
	React.useEffect(() => {
		authApi
			.me()
			.then(setUser)
			.catch(() => setUser(null))
			.finally(() => setChecking(false));
	}, []);

	const logout = () => {
		authApi.logout().catch(console.error);
		setUser(null);
	};

	if (checking) return null;

	return (
		<AuthContext.Provider value={{ user, isAuthenticated: !!user, login: setUser, logout }}>
			{children}
		</AuthContext.Provider>
	);
};
