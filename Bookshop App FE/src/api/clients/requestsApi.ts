import { http } from "../base/http";
import type { RequestModel, RequestType } from "../models/RequestModel";

export const requestsApi = {
	create: (bookId: number, type: RequestType) =>
		http.post<RequestModel>("/requests", { bookId, type }),
	mine: () => http.get<RequestModel[]>("/requests/mine"),
	cancel: (id: number) => http.post<RequestModel>(`/requests/${id}/cancel`),
};
