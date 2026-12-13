import { test } from "node:test";
import assert from "node:assert/strict";
import { daysUntil, dueLabel } from "../src/utils/dueDate.ts";

const now = new Date(2026, 11, 13, 18, 0);
const at = (day: number, hour = 12) => new Date(2026, 11, day, hour);

test("counts calendar days, not 24h blocks", () => {
	assert.equal(daysUntil(at(14, 9), now), 1);
	assert.equal(daysUntil(at(13, 23), now), 0);
	assert.equal(daysUntil(at(27), now), 14);
	assert.equal(daysUntil(at(10), now), -3);
});

test("labels", () => {
	assert.equal(dueLabel(at(27), false, now), "14 days left");
	assert.equal(dueLabel(at(14), false, now), "Due tomorrow");
	assert.equal(dueLabel(at(13, 23), false, now), "Due today");
	assert.equal(dueLabel(at(13, 9), true, now), "Overdue");
	assert.equal(dueLabel(at(12), true, now), "Overdue by 1 day");
	assert.equal(dueLabel(at(10), true, now), "Overdue by 3 days");
});
