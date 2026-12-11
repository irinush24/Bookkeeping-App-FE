import { http } from "../base/http";
import type { AuthResponseModel } from "../models/AuthResponseModel";

export const authApi = {
    // Verifies the Google token; the backend saves the user and sets the sign-in cookie
    verifyGoogleToken: (googleToken: string): Promise<AuthResponseModel> =>
        http.post<AuthResponseModel>("/auth/verify", { token: googleToken }),

    // Returns the signed-in user, or fails with 401 when there is no valid cookie
    me: (): Promise<AuthResponseModel> =>
        http.get<AuthResponseModel>("/auth/me"),

    logout: (): Promise<void> =>
        http.post<void>("/auth/logout", {}),
}
