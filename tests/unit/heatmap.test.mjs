import {test} from "node:test";
import assert from "node:assert/strict";
import {activityLevel, calendarWeeks} from "../../src/lib/heatmap.ts";

test("covers a full year in Sunday-first weeks, ending on the last day", () => {
    const weeks = calendarWeeks({"2025-12-29": 3, "2026-12-29": 1}, "2026-12-29T08:20:16.852Z");
    const cells = weeks.flat();
    assert.equal(cells.at(-1).date, "2026-12-29");
    assert.equal(cells.at(-1).count, 1);
    assert.equal(cells.find((cell) => cell.date === "2025-12-29").count, 3);
    assert.equal(new Set(cells.map((cell) => cell.date)).size, cells.length);
    for (const week of weeks) assert.equal(new Date(week[0].date).getUTCDay(), 0);
    for (const week of weeks.slice(0, -1)) assert.equal(week.length, 7);
});

test("handles leap years", () => {
    const cells = calendarWeeks({}, "2028-03-01").flat();
    assert.ok(cells.some((cell) => cell.date === "2028-02-29"));
});

test("activity levels", () => {
    assert.deepEqual([0, 1, 2, 3, 4, 6, 7, 50].map(activityLevel), [0, 1, 2, 2, 3, 3, 4, 4]);
});
