/* eslint-disable @typescript-eslint/no-require-imports */
const test = require("node:test");
const assert = require("node:assert");
const {formatStats} = require("./fetch-leetcode");

const levels = (extra) => ["All", "Easy", "Medium", "Hard"].map((difficulty) => ({difficulty, ...extra}));
const response = () => ({
    allQuestionsCount: levels({count: 100}),
    matchedUser: {
        profile: {ranking: 5},
        submitStats: {
            acSubmissionNum: levels({count: 10, submissions: 20}),
            totalSubmissionNum: levels({submissions: 40}),
        },
        userCalendar: {streak: 0, totalActiveDays: 2, submissionCalendar: '{"1767052800": 4, "1766966400": 1, "1767139200": 0}'},
    },
    userContestRanking: null,
});
const previous = {contest: {rating: 1900, badge: "Knight"}, calendar: {streak: 59, totalActiveDays: 1}};

test("keeps real zeros and falls back to the previous contest data", () => {
    const stats = formatStats(response(), previous);
    assert.equal(stats.calendar.streak, 0);
    assert.equal(stats.acceptanceRate, 50);
    assert.deepEqual(stats.easy, {solved: 10, total: 100});
    assert.deepEqual(stats.contest, previous.contest);
});

test("throws instead of inventing numbers when stats are missing", () => {
    const broken = response();
    broken.matchedUser.submitStats.acSubmissionNum = [];
    assert.throws(() => formatStats(broken, previous));
});

test("turns the submission calendar into dates, oldest first, without empty days", () => {
    assert.deepEqual(Object.entries(formatStats(response(), previous).calendar.days), [["2025-12-29", 1], ["2025-12-30", 4]]);
});

test("keeps the previous calendar when LeetCode sends none", () => {
    const partial = response();
    partial.matchedUser.userCalendar = null;
    assert.deepEqual(formatStats(partial, previous).calendar, previous.calendar);
});
