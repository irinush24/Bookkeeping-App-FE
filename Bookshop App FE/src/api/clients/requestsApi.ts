import { http } from "../base/http";
import type { RequestModel, RequestStatus, RequestType } from "../models/RequestModel";

export const requestsApi = {
	create: (bookId: number, type: RequestType) =>
		http.post<RequestModel>("/requests", { bookId, type }),
	mine: (type?: RequestType, status?: RequestStatus) =>
		http.get<RequestModel[]>("/requests/mine", { type, status }),
	cancel: (id: number) => http.post<RequestModel>(`/requests/${id}/cancel`),
};
