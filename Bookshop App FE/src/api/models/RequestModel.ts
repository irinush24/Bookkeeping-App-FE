export type RequestType = "Borrow" | "Buy";
export type RequestStatus = "Pending" | "Approved" | "Rejected" | "Cancelled";

// Mirrors the BE's RequestModel.
export interface RequestModel {
	id: number;
	bookId: number;
	bookTitle: string;
	userId: number;
	userName: string;
	type: RequestType;
	status: RequestStatus;
	requestedAt: string;
	decidedAt: string | null;
	purchasePrice: number | null;
	loanId: number | null;
	quantity: number;
	totalPrice: number | null;
	refundedAt: string | null;
}
