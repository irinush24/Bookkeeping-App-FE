export interface UserModel {
	id: number;
	googleId: string;
	email: string;
	name: string;
	pictureUrl?: string | null;
	role: "Customer" | "Admin";
}
