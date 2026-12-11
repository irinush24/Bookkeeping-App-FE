import type { User } from "../../context/AuthContext.tsx"

export interface AuthResponseModel {
    user: User;
    token: string;
}