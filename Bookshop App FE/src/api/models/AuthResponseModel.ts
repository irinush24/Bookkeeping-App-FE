export type UserRole = "Customer" | "Admin";

export interface AuthResponseModel {
    id: number;
    googleId: string;
    email: string;
    name: string;
    pictureUrl: string | null;
    role: UserRole;
}
