# e2e: negated number matchers pass when `expected` is undefined

`toBeGreaterThan`, `toBeLessThan` (and their `OrEqual` forms), `toHaveLength` and `toBeCloseTo` never check their `expected` argument. With `undefined` there, the comparison is false, so the negated form passes.

The tests read their limits from `limits.json`, which has no `maxItems`, so `limits.maxItems` is `undefined`. `JSON.parse` returns `any`, so there are no casts and nothing for a type checker to catch.

The other arguments are checked, negated too: a string value fails with `toBeGreaterThan requires a number`, and a string `digits` fails with `toBeCloseTo digits must be a non-negative integer`. These are the two control tests.

No browser is needed: the config uses an engine that never opens anything, and the tests only use value matchers.

## Run

```sh
npm install
npx e2e run --reporter list
npm run jest
```

Tested with e2e 0.26.1 on Node 22.22.3 and 24.22.3, and on e2e main at 3f3308707.

## e2e output

```
   ✓ |none| tests/bound.e2e.ts > not.toBeGreaterThan with an undefined bound
   ✓ |none| tests/bound.e2e.ts > not.toBeLessThanOrEqual with an undefined bound
   ✓ |none| tests/bound.e2e.ts > expect.poll with not.toBeGreaterThan and an undefined bound
   ✓ |none| tests/bound.e2e.ts > not.toHaveLength with an undefined length
   ✓ |none| tests/bound.e2e.ts > not.toBeCloseTo with an undefined expected
   × |none| tests/bound.e2e.ts > not.toBeCloseTo with a string digits (control)
     → toBeCloseTo digits must be a non-negative integer, got "2"
   × |none| tests/bound.e2e.ts > not.toBeGreaterThan with a string value (control)
     → toBeGreaterThan requires a number, got "500"
      Tests  2 failed | 5 passed (7)
```

Expected: the first five fail too.

## Jest's `expect` 30.5.2 on the same calls (`npm run jest`)

```
expect(500).not.toBeGreaterThan(undefined): Matcher error: expected value must be a number or bigint
expect(500).not.toBeLessThanOrEqual(undefined): Matcher error: expected value must be a number or bigint
expect([1, 2, 3]).not.toHaveLength(undefined): Matcher error: expected value must be a non-negative integer
expect(0.3).not.toBeCloseTo(undefined): Matcher error: expected value must be a number
```
