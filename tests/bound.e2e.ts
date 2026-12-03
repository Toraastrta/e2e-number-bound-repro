import { readFileSync } from 'node:fs';
import { expect, test } from 'e2e';

// Limits read at run time, as a test would from config or a fixture file.
// `maxItems` is missing from limits.json, so it is undefined.
const limits = JSON.parse(readFileSync('limits.json', 'utf8'));

test('not.toBeGreaterThan with an undefined bound', async () => {
  expect(500).not.toBeGreaterThan(limits.maxItems);
});

test('not.toBeLessThanOrEqual with an undefined bound', async () => {
  expect(500).not.toBeLessThanOrEqual(limits.maxItems);
});

test('expect.poll with not.toBeGreaterThan and an undefined bound', async () => {
  await expect.poll(() => 500).not.toBeGreaterThan(limits.maxItems);
});

test('not.toHaveLength with an undefined length', async () => {
  expect([1, 2, 3]).not.toHaveLength(limits.maxItems);
});

test('not.toBeCloseTo with an undefined expected', async () => {
  expect(0.3).not.toBeCloseTo(limits.maxItems);
});

test('not.toBeCloseTo with a string digits (control)', async () => {
  expect(0.3).not.toBeCloseTo(0.5, limits.digits);
});

test('not.toBeGreaterThan with a string value (control)', async () => {
  expect(limits.count).not.toBeGreaterThan(10);
});
