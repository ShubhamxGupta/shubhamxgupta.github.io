import data from "@/data/leetcode.json";
import {activityLevel, calendarWeeks} from "@/lib/heatmap";

const LEVELS = [
    {name: "Easy", ...data.easy},
    {name: "Medium", ...data.medium},
    {name: "Hard", ...data.hard},
];

const FACTS = [
    ["Contest rating", data.contest.rating.toLocaleString("en-US")],
    ["Contests", data.contest.attendedContests],
    ["Global rank", `#${data.ranking.toLocaleString("en-US")}`],
    ["Acceptance", `${data.acceptanceRate}%`],
    ["Longest streak", `${data.calendar.streak} days`],
];

export function LeetCode() {
    return (
        <div className="mt-16">
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
                <h3 className="font-display text-2xl font-bold tracking-tight">Algorithm practice</h3>
                <a href={data.profileUrl} target="_blank" rel="noopener noreferrer" className="font-medium text-accent hover:underline">
                    LeetCode profile
                </a>
            </div>
            <p className="mt-2 text-muted">
                {data.contest.badge} badge, top {data.contest.topPercentage}% in contests. Refreshed daily from LeetCode.
            </p>

            <div className="mt-8 grid gap-10 md:grid-cols-[14rem_1fr]">
                <p>
                    <span className="block font-display text-6xl font-bold tracking-tight">{data.totalSolved}</span>
                    <span className="text-muted">problems solved</span>
                </p>
                <div className="space-y-4">
                    {LEVELS.map(({name, solved, total}) => (
                        <div key={name} className="grid grid-cols-[4rem_1fr_6rem] items-center gap-4 text-sm">
                            <span>{name}</span>
                            <span className="h-2 overflow-hidden rounded-full bg-line">
                                <span className="block h-full rounded-full bg-accent" style={{width: `${(solved / total) * 100}%`}} />
                            </span>
                            <span className="text-right text-muted tabular-nums"><strong className="font-semibold text-ink">{solved}</strong> / {total.toLocaleString("en-US")}</span>
                        </div>
                    ))}
                </div>
            </div>

            <Heatmap />

            <dl className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-5">
                {FACTS.map(([label, value]) => (
                    <div key={label}>
                        <dt className="text-sm text-muted">{label}</dt>
                        <dd className="mt-1 text-lg font-semibold tabular-nums">{value}</dd>
                    </div>
                ))}
            </dl>
        </div>
    );
}

const STEP = 14;
const LABEL_HEIGHT = 18;

function Heatmap() {
    const weeks = calendarWeeks(data.calendar.days, data.updatedAt);
    const width = weeks.length * STEP;
    const monthOf = (date: string) => new Date(date).toLocaleDateString("en-US", {month: "short", timeZone: "UTC"});

    return (
        <figure className="mt-12">
            {/* Right-to-left scrolling makes phones start at the most recent weeks */}
            <div className="overflow-x-auto pb-2 [direction:rtl]" tabIndex={0} role="group" aria-label="Activity chart, scrollable">
                <svg
                    role="img"
                    aria-label={`Submissions per day over the last year: active on ${data.calendar.totalActiveDays} days`}
                    viewBox={`0 0 ${width} ${LABEL_HEIGHT + 7 * STEP}`}
                    className="w-full min-w-3xl [direction:ltr]"
                >
                    {weeks.map((week, x) => {
                        const month = monthOf(week[0].date);
                        const isNewMonth = x > 0 && x < weeks.length - 2 && month !== monthOf(weeks[x - 1][0].date);
                        return (
                            <g key={week[0].date} transform={`translate(${x * STEP} 0)`}>
                                {isNewMonth && <text y={10} className="fill-faint text-[10px]">{month}</text>}
                                {week.map(({date, count}, y) => (
                                    <rect
                                        key={date}
                                        data-level={activityLevel(count)}
                                        y={LABEL_HEIGHT + y * STEP}
                                        width={STEP - 2}
                                        height={STEP - 2}
                                        rx={2.5}
                                        fill={`var(--level-${activityLevel(count)})`}
                                    >
                                        <title>{`${count} on ${date}`}</title>
                                    </rect>
                                ))}
                            </g>
                        );
                    })}
                </svg>
            </div>
            <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-3 text-sm text-muted">
                <span>Active on {data.calendar.totalActiveDays} days in the last year</span>
                <span className="flex items-center gap-1">
                    Less
                    {[0, 1, 2, 3, 4].map((level) => (
                        <span key={level} className="size-3 rounded-sm" style={{background: `var(--level-${level})`}} />
                    ))}
                    More
                </span>
            </figcaption>
        </figure>
    );
}
