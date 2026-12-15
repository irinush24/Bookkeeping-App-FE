import type { RequestStatus } from "./RequestModel";

// Mirrors the BE's LoanModel (GET /loans/mine).
export interface LoanModel {
	id: number;
	requestId: number;
	bookId: number;
	bookTitle: string;
	userId: number;
	userName: string;
	borrowedAt: string;
	dueAt: string;
	returnedAt: string | null;
	isOverdue: boolean;
	extendedAt: string | null;
	canExtend: boolean;
	// Latest return request. Optional until the BE has return approval; without it a return completes at once.
	returnStatus?: RequestStatus | null;
	returnRequestedAt?: string | null;
}
