import { add, subtract, multiply, divide } from "../index.js";
import { test } from "node:test";
import assert from "node:assert/strict";

test("should add two numbers correctly", () => {
  const result = add(2, 3);
  assert.strictEqual(result, 5);
});

test("should subtract two numbers correctly", () => {
  const result = subtract(5, 3);
  assert.strictEqual(result, 2);
});
test("should multiply two numbers correctly", () => {
  const result = multiply(4, 5);
  assert.strictEqual(result, 20);
});

test("should divide two numbers correctly", () => {
  const result = divide(10, 2);
  assert.strictEqual(result, 5);
});
test("should throw an error when dividing by zero", () => {
  assert.throws(() => {
    divide(10, 0);
  }, /Cannot divide by zero/);
});
