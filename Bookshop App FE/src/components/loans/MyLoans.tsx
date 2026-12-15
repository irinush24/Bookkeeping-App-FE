import { useEffect, useState, type ReactNode } from "react";
import { Alert, Box, Button, Chip, CircularProgress, Paper, Snackbar, Stack, Typography } from "@mui/material";
import { loansApi } from "../../api/clients/loansApi";
import { requestsApi } from "../../api/clients/requestsApi";
import type { LoanModel } from "../../api/models/LoanModel";
import type { RequestModel } from "../../api/models/RequestModel";
import { daysUntil, dueLabel } from "../../utils/dueDate";
import PageSection from "../common/PageSection";
import SectionHeader from "../common/SectionHeader";

const dateFormatter = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric" });
const formatDate = (iso: string) => dateFormatter.format(new Date(iso));

// Soon = within 3 days, so the customer notices before it turns overdue.
const chipColor = (loan: LoanModel, due: Date) =>
	loan.isOverdue ? "error" : daysUntil(due) <= 3 ? "warning" : "success";

function Row({ title, details, chip }: { title: string; details: ReactNode; chip: ReactNode }) {
	return (
		<Paper
			component="li"
			variant="outlined"
			sx={{ p: 2, display: "flex", alignItems: "center", gap: 2, justifyContent: "space-between" }}
		>
			<div>
				<Typography variant="h6" component="h3" sx={{ fontSize: "1.05rem" }}>
					{title}
				</Typography>
				<Typography variant="body2" color="text.secondary">
					{details}
				</Typography>
			</div>
			{chip}
		</Paper>
	);
}

function StatusSection({ title, empty, children }: { title: string; empty: string; children: ReactNode[] }) {
	return (
		<Box component="section" sx={{ maxWidth: 720, mx: "auto", mb: 6 }}>
			<Typography variant="h5" component="h2" sx={{ mb: 2 }}>
				{title} ({children.length})
			</Typography>
			{children.length === 0 ? (
				<Typography color="text.secondary">{empty}</Typography>
			) : (
				<Stack component="ul" spacing={2} sx={{ m: 0, p: 0, listStyle: "none" }}>
					{children}
				</Stack>
			)}
		</Box>
	);
}

export default function MyLoans() {
	const [loans, setLoans] = useState<LoanModel[]>([]);
	// A borrow only becomes a loan once an admin approves it, so show the waiting and declined ones too.
	const [requests, setRequests] = useState<RequestModel[]>([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);
	const [returningId, setReturningId] = useState<number | null>(null);
	const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

	const returnBook = (loan: LoanModel) => {
		setReturningId(loan.id);
		loansApi
			.return(loan.id)
			.then((updated) => {
				setLoans((current) => current.map((l) => (l.id === loan.id ? updated : l)));
				setFeedback({
					ok: true,
					text: updated.returnedAt
						? `"${loan.bookTitle}" returned.`
						: `Return request sent for "${loan.bookTitle}".`,
				});
			})
			.catch((e: Error) => setFeedback({ ok: false, text: e.message }))
			.finally(() => setReturningId(null));
	};

	useEffect(() => {
		let live = true;
		Promise.all([loansApi.mine(), requestsApi.mine("Borrow")])
			.then(([myLoans, borrowRequests]) => {
				if (!live) return;
				setLoans(myLoans);
				setRequests(borrowRequests);
			})
			.catch((e: Error) => live && setError(e.message))
			.finally(() => live && setLoading(false));
		return () => {
			live = false;
		};
	}, []);

	const pending = requests.filter((r) => r.status === "Pending");
	const declined = requests.filter((r) => r.status === "Rejected");
	const unreturned = loans.filter((l) => !l.returnedAt).sort((a, b) => a.dueAt.localeCompare(b.dueAt));
	const awaitingReturn = unreturned.filter((l) => l.returnStatus === "Pending");
	// A declined return stays here, so the customer can ask again.
	const active = unreturned.filter((l) => l.returnStatus !== "Pending");
	const returned = loans
		.filter((l) => l.returnedAt)
		.sort((a, b) => b.returnedAt!.localeCompare(a.returnedAt!));

	return (
		<main>
			<PageSection>
				<SectionHeader eyebrow="Your library card" title="Borrowed Books" />
				{loading ? (
					<CircularProgress sx={{ display: "block", mx: "auto" }} />
				) : error ? (
					<Alert severity="error">{error}</Alert>
				) : (
					<>
						<StatusSection title="Borrow requests awaiting approval" empty="No borrow requests are waiting for an admin.">
							{pending.map((request) => (
								<Row
									key={request.id}
									title={request.bookTitle}
									details={<>Requested {formatDate(request.requestedAt)}</>}
									chip={<Chip label="Pending" variant="outlined" />}
								/>
							))}
						</StatusSection>

						<StatusSection title="Currently borrowed" empty="You have no borrowed books.">
							{active.map((loan) => {
								const due = new Date(loan.dueAt);
								return (
									<Row
										key={loan.id}
										title={loan.bookTitle}
										details={
											<>
												Borrowed {formatDate(loan.borrowedAt)} · Due {dateFormatter.format(due)}
												{loan.extendedAt && " (extended)"}
												{loan.returnStatus === "Rejected" && (
													<Typography component="span" variant="body2" color="error" sx={{ display: "block" }}>
														Return request declined
													</Typography>
												)}
											</>
										}
										chip={
											<Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
												<Chip label={dueLabel(due, loan.isOverdue)} color={chipColor(loan, due)} />
												<Button
													variant="outlined"
													size="small"
													disabled={returningId === loan.id}
													onClick={() => returnBook(loan)}
												>
													Return
												</Button>
											</Stack>
										}
									/>
								);
							})}
						</StatusSection>

						<StatusSection title="Returns awaiting approval" empty="No returns are waiting for an admin.">
							{awaitingReturn.map((loan) => (
								<Row
									key={loan.id}
									title={loan.bookTitle}
									details={
										<>
											{loan.returnRequestedAt && <>Return requested {formatDate(loan.returnRequestedAt)} · </>}
											Due {formatDate(loan.dueAt)}
										</>
									}
									chip={<Chip label="Pending" variant="outlined" />}
								/>
							))}
						</StatusSection>

						<StatusSection title="Returned" empty="You haven't returned any books yet.">
							{returned.map((loan) => (
								<Row
									key={loan.id}
									title={loan.bookTitle}
									details={
										<>
											Borrowed {formatDate(loan.borrowedAt)} · Returned {formatDate(loan.returnedAt!)}
										</>
									}
									chip={<Chip label="Returned" color="success" variant="outlined" />}
								/>
							))}
						</StatusSection>

						<StatusSection title="Declined borrow requests" empty="None of your borrow requests were declined.">
							{declined.map((request) => (
								<Row
									key={request.id}
									title={request.bookTitle}
									details={
										<>
											Requested {formatDate(request.requestedAt)}
											{request.decidedAt && <> · Declined {formatDate(request.decidedAt)}</>}
										</>
									}
									chip={<Chip label="Declined" color="error" variant="outlined" />}
								/>
							))}
						</StatusSection>
					</>
				)}
			</PageSection>
			<Snackbar open={!!feedback} autoHideDuration={4000} onClose={() => setFeedback(null)}>
				<Alert severity={feedback?.ok ? "success" : "error"} onClose={() => setFeedback(null)}>
					{feedback?.text}
				</Alert>
			</Snackbar>
		</main>
	);
}
