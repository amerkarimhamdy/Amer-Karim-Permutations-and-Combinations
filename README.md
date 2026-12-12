# Amer Karim — Permutations and Combinations

Counting arrangements as a working page: the factorial, arrangements and selections with and without repetition,
the round table where a rotation is the same arrangement, the arrangements of a word that has repeated letters, and
how many of those start with a given letter.

Live page: <https://amerkarimhamdy.github.io/Amer-Karim-Permutations-and-Combinations/>

Every number on the page comes from `lib.js`, the same file the test suite runs, so the page and the tests
cannot drift apart.

## What it does

- **nPr and nCr side by side** for the same n and r, with the difference between them, which is the point students
  are asked to see: order matters in one and not the other.
- **With repetition**: arrangements n^r and selections C(n + r − 1, r), the stars-and-bars count.
- **The round table**: (n − 1)! arrangements, because a rotation is the same arrangement.
- **A word's arrangements**: n! divided by the factorial of each repeated letter's count, with the repeats listed, so
  MISS gives 4!/2! = 12.
- **Arrangements that start with a letter you choose**: the letter is taken out and the rest counted, with the share
  of the total printed.
- **Exact integers** from the multiplicative formula for nCr, so C(20, 10) is exactly 184756 rather than a rounded
  float, and the factorial refuses anything above 170 where a double would lose digits.
- Refusals: a negative or fractional count, r larger than n, a negative factorial, a count too big for a direct
  factorial, an empty word, a letter that is not in the word, and no fixed letter given.

## Worked cases

- 5P2 = 20 and 5C2 = 10, and 10P3 = 720 against 10C3 = 120.
- 3^2 = 9 arrangements with repetition and C(4, 2) = 6 selections.
- Four people round a table sit in 6 ways.
- MISS has 12 arrangements, and 3 of them start with M.

## What it does not do

No listing of the arrangements themselves, only their count; no probability, no derangements, and no generating
functions. Counts are held as exact integers up to the range where a double is still exact.

## Why the numbers can be trusted

`lib.js` holds the maths and is loaded by both the page and the suite. The suite checks four factorials including
0!, three arrangements and the two edge cases, four selections including C(20, 10) and the symmetry, the counts with
repetition, three round tables, three words with their repeats listed, two fixed-letter counts, every refusal, and
that the file defines its global in a bare context with no module.

```
npm test
```

## Files

- `lib.js` — the maths, no DOM, works in the page and in Node.
- `index.html` — the page, three sections, Arabic labels, numbers isolated left to right.
- `test/permcomb.test.mjs` — the suite.
- `.github/workflows/ci.yml` — runs the suite on Node 18, 20 and 22 and checks the page still loads `lib.js`.

MIT licensed.