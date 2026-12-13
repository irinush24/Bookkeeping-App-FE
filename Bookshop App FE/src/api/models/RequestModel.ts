export type RequestType = "Borrow" | "Buy";
export type RequestStatus = "Pending" | "Approved" | "Rejected" | "Cancelled";

export interface RequestModel {
	id: number;
	bookId: number;
	type: RequestType;
	status: RequestStatus;
	requestedAt: string;
}
