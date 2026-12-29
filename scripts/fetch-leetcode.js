/* eslint-disable @typescript-eslint/no-require-imports */
// Refreshes src/data/leetcode.json before a deploy. On any failure the file is
// left untouched, so the build falls back to the committed copy.
const fs = require("node:fs");
const path = require("node:path");

const USERNAME = "ShubhamxGupta";
const OUTPUT = path.join(__dirname, "../src/data/leetcode.json");

const QUERY = `
  query ($username: String!) {
    allQuestionsCount { difficulty count }
    matchedUser(username: $username) {
      profile { ranking }
      submitStats: submitStatsGlobal {
        acSubmissionNum { difficulty count submissions }
        totalSubmissionNum { difficulty submissions }
      }
      userCalendar { streak totalActiveDays submissionCalendar }
    }
    userContestRanking(username: $username) {
      attendedContestsCount rating globalRanking topPercentage badge { name }
    }
  }
`;

/** The API sends submissions per day as a JSON string keyed by Unix time. */
function formatCalendar(calendar) {
    if (!calendar?.submissionCalendar) return null;
    const {streak, totalActiveDays, submissionCalendar} = calendar;
    const days = Object.entries(JSON.parse(submissionCalendar))
        .filter(([, count]) => count > 0)
        .sort(([a], [b]) => a - b)
        .map(([seconds, count]) => [new Date(seconds * 1000).toISOString().slice(0, 10), count]);
    return {streak, totalActiveDays, days: Object.fromEntries(days)};
}

/** Maps the API response to our JSON; throws if a required number is missing. */
function formatStats({allQuestionsCount, matchedUser, userContestRanking: contest}, previous) {
    const pick = (list, difficulty, key) => {
        const value = list.find((entry) => entry.difficulty === difficulty)?.[key];
        if (!Number.isFinite(value)) throw new Error(`LeetCode response has no ${difficulty} ${key}`);
        return value;
    };
    const {acSubmissionNum: accepted, totalSubmissionNum: submitted} = matchedUser.submitStats;
    const level = (difficulty) => ({
        solved: pick(accepted, difficulty, "count"),
        total: pick(allQuestionsCount, difficulty, "count"),
    });
    const all = level("All");
    const submissions = pick(submitted, "All", "submissions");

    return {
        username: USERNAME,
        profileUrl: `https://leetcode.com/u/${USERNAME}/`,
        updatedAt: new Date().toISOString(),
        ranking: matchedUser.profile.ranking,
        totalSolved: all.solved,
        totalQuestions: all.total,
        acceptanceRate: submissions
            ? Number(((pick(accepted, "All", "submissions") / submissions) * 100).toFixed(1))
            : 0,
        easy: level("Easy"),
        medium: level("Medium"),
        hard: level("Hard"),
        contest: contest
            ? {
                rating: Math.round(contest.rating),
                globalRanking: contest.globalRanking,
                topPercentage: contest.topPercentage,
                attendedContests: contest.attendedContestsCount,
                badge: contest.badge?.name ?? previous.contest.badge,
            }
            : previous.contest,
        calendar: formatCalendar(matchedUser.userCalendar) ?? previous.calendar,
    };
}

async function main() {
    const response = await fetch("https://leetcode.com/graphql", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
            Referer: `https://leetcode.com/u/${USERNAME}/`,
        },
        body: JSON.stringify({query: QUERY, variables: {username: USERNAME}}),
        signal: AbortSignal.timeout(20_000),
    });
    if (!response.ok) throw new Error(`LeetCode returned HTTP ${response.status}`);
    const {data} = await response.json();
    if (!data?.matchedUser) throw new Error("LeetCode returned no user data");

    const stats = formatStats(data, JSON.parse(fs.readFileSync(OUTPUT, "utf8")));
    fs.writeFileSync(OUTPUT, JSON.stringify(stats, null, 2) + "\n");
    console.log(`LeetCode stats saved: ${stats.totalSolved} solved, rating ${stats.contest.rating}`);
}

if (require.main === module) {
    main().catch((error) => {
        console.error("Keeping existing LeetCode stats:", error.message);
        process.exitCode = 1;
    });
}

module.exports = {formatStats};
