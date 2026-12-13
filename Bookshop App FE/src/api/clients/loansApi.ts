import { http } from "../base/http";
import type { LoanModel } from "../models/LoanModel";

export const loansApi = {
	mine: (status?: "active" | "returned") => http.get<LoanModel[]>("/loans/mine", { status }),
};
