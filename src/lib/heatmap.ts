export type Day = {date: string; count: number};

const DAY_MS = 86_400_000;
const toDate = (time: number) => new Date(time).toISOString().slice(0, 10);

/** Splits the year up to `end` into weeks starting on Sunday. Dates are UTC, as in LeetCode's data. */
export function calendarWeeks(days: Record<string, number>, end: string): Day[][] {
    const last = Date.parse(end.slice(0, 10));
    let time = last - 365 * DAY_MS;
    time -= new Date(time).getUTCDay() * DAY_MS;

    const weeks: Day[][] = [];
    for (; time <= last; time += DAY_MS) {
        if (new Date(time).getUTCDay() === 0) weeks.push([]);
        const date = toDate(time);
        weeks.at(-1)!.push({date, count: days[date] ?? 0});
    }
    return weeks;
}

/** 0 for no activity, then four steps close to the quartiles of real use. */
export const activityLevel = (count: number) => [1, 2, 4, 7].filter((step) => count >= step).length;
