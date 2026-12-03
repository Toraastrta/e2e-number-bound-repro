import { expect, test } from 'e2e';

// A limit that should come from config or the environment, but is missing here.
const limits: { maxItems?: number } = {};
const maxItems = limits.maxItems as number;

test('not.toBeGreaterThan with an undefined bound', async () => {
  expect(500).not.toBeGreaterThan(maxItems);
});

test('not.toBeLessThan with a string bound', async () => {
  expect(5).not.toBeLessThan('ten' as unknown as number);
});

test('expect.poll with not.toBeGreaterThan and an undefined bound', async () => {
  await expect.poll(() => 500).not.toBeGreaterThan(maxItems);
});

test('not.toHaveLength with an undefined length', async () => {
  expect([1, 2, 3]).not.toHaveLength(maxItems);
});

test('not.toBeCloseTo with a string expected', async () => {
  expect(0.3).not.toBeCloseTo('0.3' as unknown as number);
});

test('not.toBeCloseTo with a number value but a string digits (control)', async () => {
  expect(0.3).not.toBeCloseTo(0.5, '2' as unknown as number);
});

test('not.toBeGreaterThan with a string value (control)', async () => {
  expect('500' as unknown as number).not.toBeGreaterThan(10);
});
