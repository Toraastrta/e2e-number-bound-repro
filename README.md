# e2e: negated number matchers pass when `expected` is not a number

`toBeGreaterThan`, `toBeLessThan` (and their `OrEqual` forms), `toHaveLength` and `toBeCloseTo` never check their `expected` argument. With `undefined` or a string there, the comparison is false, so the negated form passes. A typical cause is a limit read from config or the environment that is missing.

The value side is checked, negated too: `expect('500').not.toBeGreaterThan(10)` fails with `toBeGreaterThan requires a number`, and a non-integer `digits` in `toBeCloseTo` fails as well.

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
   ✓ |none| tests/bound.e2e.ts > not.toBeLessThan with a string bound
   ✓ |none| tests/bound.e2e.ts > expect.poll with not.toBeGreaterThan and an undefined bound
   ✓ |none| tests/bound.e2e.ts > not.toHaveLength with an undefined length
   ✓ |none| tests/bound.e2e.ts > not.toBeCloseTo with a string expected
   × |none| tests/bound.e2e.ts > not.toBeCloseTo with a number value but a string digits (control)
     → toBeCloseTo digits must be a non-negative integer, got "2"
   × |none| tests/bound.e2e.ts > not.toBeGreaterThan with a string value (control)
     → toBeGreaterThan requires a number, got "500"
      Tests  2 failed | 5 passed (7)
```

Expected: the first five fail too.

## Jest's `expect` 30.5.2 on the same calls (`npm run jest`)

```
expect(500).not.toBeGreaterThan(undefined): Matcher error: expected value must be a number or bigint
expect(5).not.toBeLessThan('ten'): Matcher error: expected value must be a number or bigint
expect([1, 2, 3]).not.toHaveLength(undefined): Matcher error: expected value must be a non-negative integer
expect(0.3).not.toBeCloseTo('0.3'): Matcher error: expected value must be a number
```
