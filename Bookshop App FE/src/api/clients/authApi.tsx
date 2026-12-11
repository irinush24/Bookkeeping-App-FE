import type { AuthResponseModel } from "../models/AuthResponseModel";

export const authApi = {
    verifyGoogleToken: async (googleToken: string): Promise<AuthResponseModel> => {
        const response = await fetch("https://localhost:7105/api/auth/verify", {
            method: "POST",
            // Send/receive the bookshop.auth cookie cross-site
            credentials: "include",
            headers: {
                "Content-Type": "application/json",
                // Required by the backend's CSRF check on non-GET requests
                "X-Requested-With": "XMLHttpRequest",
            },
            body: JSON.stringify({ token: googleToken }),
        });

        if (!response.ok) {
            throw new Error(`Backend verification failed: ${response.status} - ${response.text()}`);
        }

        return response.json();
    }
}