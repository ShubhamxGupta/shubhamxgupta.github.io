/* eslint-disable @typescript-eslint/no-require-imports */
// Run with: node --test scripts/fetch-leetcode.test.js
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
        userCalendar: {streak: 0, totalActiveDays: 3},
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
