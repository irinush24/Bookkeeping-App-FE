import { useEffect, useState, type ReactNode } from "react";
import { Alert, Button, Chip, CircularProgress, Paper, Snackbar, Stack, Typography } from "@mui/material";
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

const listSx = { maxWidth: 720, mx: "auto", p: 0, listStyle: "none" };

export default function MyLoans() {
	const [loans, setLoans] = useState<LoanModel[]>([]);
	// A borrow only becomes a loan once an admin approves it, so show the waiting ones too.
	const [pending, setPending] = useState<RequestModel[]>([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);
	const [returningId, setReturningId] = useState<number | null>(null);
	const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

	const returnBook = (loan: LoanModel) => {
		setReturningId(loan.id);
		loansApi
			.return(loan.id)
			.then(() => {
				setLoans((current) => current.filter((l) => l.id !== loan.id));
				setFeedback({ ok: true, text: `"${loan.bookTitle}" returned.` });
			})
			.catch((e: Error) => setFeedback({ ok: false, text: e.message }))
			.finally(() => setReturningId(null));
	};

	useEffect(() => {
		let live = true;
		Promise.all([loansApi.mine("active"), requestsApi.mine("Borrow", "Pending")])
			.then(([activeLoans, pendingBorrows]) => {
				if (!live) return;
				setLoans(activeLoans);
				setPending(pendingBorrows);
			})
			.catch((e: Error) => live && setError(e.message))
			.finally(() => live && setLoading(false));
		return () => {
			live = false;
		};
	}, []);

	const sortedLoans = [...loans].sort((a, b) => a.dueAt.localeCompare(b.dueAt));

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
						{sortedLoans.length === 0 ? (
							<Typography color="text.secondary" align="center">
								You have no borrowed books.
							</Typography>
						) : (
							<Stack component="ul" spacing={2} sx={listSx}>
								{sortedLoans.map((loan) => {
									const due = new Date(loan.dueAt);
									return (
										<Row
											key={loan.id}
											title={loan.bookTitle}
											details={
												<>
													Borrowed {formatDate(loan.borrowedAt)} · Due {dateFormatter.format(due)}
													{loan.extendedAt && " (extended)"}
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
							</Stack>
						)}

						{pending.length > 0 && (
							<>
								<Typography variant="h5" component="h2" align="center" sx={{ mt: 8, mb: 3 }}>
									Waiting for approval
								</Typography>
								<Stack component="ul" spacing={2} sx={listSx}>
									{pending.map((request) => (
										<Row
											key={request.id}
											title={request.bookTitle}
											details={<>Requested {formatDate(request.requestedAt)}</>}
											chip={<Chip label="Pending" variant="outlined" />}
										/>
									))}
								</Stack>
							</>
						)}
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
