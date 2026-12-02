import React from "react";
import { useAuth } from "../../context/AuthContext";

export const AuthenticatedTemplate = ({ children }: { children: React.ReactNode }) => {
    const { isAuthenticated, isLoading } = useAuth();
    if(isLoading || !isAuthenticated) return null;
    return <>{children}</>;
}

export const UnauthenticatedTemplate = ({ children }: { children: React.ReactNode }) => {
    const { isAuthenticated, isLoading } = useAuth();
    // Hide the login page until we know whether a session exists, so it doesn't flash on refresh
    if(isLoading || isAuthenticated) return null;
    return <>{children}</>;
}
