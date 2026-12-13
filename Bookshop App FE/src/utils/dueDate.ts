const DAY_MS = 86_400_000;

const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();

// Calendar days from `now` to `due` in local time (negative once the day has passed); round absorbs DST shifts.
export const daysUntil = (due: Date, now = new Date()) => Math.round((startOfDay(due) - startOfDay(now)) / DAY_MS);

const plural = (n: number) => `${n} day${n === 1 ? "" : "s"}`;

// `overdue` comes from the BE, which compares the exact due time, so a loan can be overdue on its due day.
export function dueLabel(due: Date, overdue: boolean, now = new Date()) {
	const days = daysUntil(due, now);
	if (overdue) return days < 0 ? `Overdue by ${plural(-days)}` : "Overdue";
	if (days <= 0) return "Due today";
	if (days === 1) return "Due tomorrow";
	return `${plural(days)} left`;
}
