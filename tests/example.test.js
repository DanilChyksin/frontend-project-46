import { expect, test } from "vitest";
const pow = (base, exponent) => {
  return base ** exponent;
};

test("testing function pow", () => {
  let base = 2;
  let exponent = 2;
  expect(pow(base, exponent)).toBe(4);
});
