// The same calls through Jest's expect, for comparison.
import { readFileSync } from 'node:fs';
import { expect } from 'expect';

const limits = JSON.parse(readFileSync('limits.json', 'utf8'));
const cases = [
  ['expect(500).not.toBeGreaterThan(undefined)', () => expect(500).not.toBeGreaterThan(limits.maxItems)],
  ['expect(500).not.toBeLessThanOrEqual(undefined)', () => expect(500).not.toBeLessThanOrEqual(limits.maxItems)],
  ['expect([1, 2, 3]).not.toHaveLength(undefined)', () => expect([1, 2, 3]).not.toHaveLength(limits.maxItems)],
  ['expect(0.3).not.toBeCloseTo(undefined)', () => expect(0.3).not.toBeCloseTo(limits.maxItems)],
];

for (const [label, run] of cases) {
  try {
    run();
    console.log(`${label}: passes`);
  } catch (error) {
    const line = error.message.replace(/\x1b\[[0-9;]*m/g, '').split('\n').find((text) => text.startsWith('Matcher error'));
    console.log(`${label}: ${line ?? error.message}`);
  }
}
