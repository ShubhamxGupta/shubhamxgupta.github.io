import {test} from "node:test";
import assert from "node:assert/strict";
import {getActiveHref} from "../../src/lib/navigation.ts";

test("home highlights the section in view", () => {
    assert.equal(getActiveHref("/", "home"), "/");
    assert.equal(getActiveHref("/", "projects"), "/#projects");
});

test("sub-pages highlight their parent, whatever section was last in view", () => {
    assert.equal(getActiveHref("/writing", "projects"), "/writing");
    assert.equal(getActiveHref("/writing/some-article", "home"), "/writing");
    assert.equal(getActiveHref("/case-studies/giftbound", "home"), "/case-studies");
});
