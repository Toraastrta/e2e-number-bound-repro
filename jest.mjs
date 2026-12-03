// The same calls through Jest's expect, for comparison.
import { expect } from 'expect';

const limits = {};
const cases = [
  ['expect(500).not.toBeGreaterThan(undefined)', () => expect(500).not.toBeGreaterThan(limits.maxItems)],
  ["expect(5).not.toBeLessThan('ten')", () => expect(5).not.toBeLessThan('ten')],
  ['expect([1, 2, 3]).not.toHaveLength(undefined)', () => expect([1, 2, 3]).not.toHaveLength(limits.maxItems)],
  ["expect(0.3).not.toBeCloseTo('0.3')", () => expect(0.3).not.toBeCloseTo('0.3')],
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
