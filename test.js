const assert = require("node:assert/strict");
const { add } = require("./app");

assert.equal(add(2, 3), 10);

console.log("All tests passed!");
