# learning-core

Pure JavaScript mathematical models that support the independent RHHanson-UMD learning sites. This repository contains **no runtime web service**.

Current modules:

- `src/subset-sum.js`: fixed 3-CNF-SAT to SUBSET-SUM teaching reduction.
- `src/graph.js`: clique verification on undirected graphs.
- `src/foundations.js`: real-vector projection, two-event Bayes update, finite convolution, and a scalar quadratic-descent trajectory. Added for the main website's `/math/` demonstrations; no DOM or course dependencies.

Foundation APIs: `project(u,v)` returns `{coefficient, projection, residual}` for finite equal-length nonempty real vectors with nonzero direction; `bayes(prior,likelihood,falsePositive)` returns `{joint,evidence,posterior}` for probabilities in [0,1] and positive evidence; `convolve(x,h)` returns the full zero-indexed finite convolution; `quadraticDescent(initial,rate,steps)` returns the initial value plus 0–100 updates for f(x)=x²/2 and nonnegative rate. Invalid types/nonfinite arithmetic throw `TypeError`; invalid domains throw `RangeError`. These use floating-point arithmetic, not arbitrary precision. Each is checked against independently derived fixtures, including false and boundary cases.

Complex foundation APIs use finite `[real, imaginary]` pairs.
`complexOperation(operation, left, right)` supports `add`, `subtract`,
`multiply`, and `divide`, returning a new pair. Division by the zero pair and
unsupported operations throw `RangeError`. Division scales the denominator to
avoid forming its potentially overflowing or underflowing squared magnitude.
Arithmetic uses binary64, and intermediate operations may still overflow or
underflow for extreme inputs. `unitPhasor(angle)` returns the rectangular
coordinates of `exp(i angle)` for a finite angle in radians. Very large angles
can lose phase resolution and cardinal coordinates can retain small roundoff.

The first release, `v0.1.0`, covers `graph`, `subset-sum` and `foundations`; see [CHANGELOG.md](CHANGELOG.md) for the API and the tag's commit SHA. Consumers pin the tag **and** its full commit SHA, as described in [docs/VERSIONING.md](docs/VERSIONING.md).

## Validate

Use Node 20+ (no external runtime dependencies):

```sh
npm test
```

The test suite includes independently derived all-assignment truth-table and graph-oracle checks in `test/independent-oracles.test.js`, in addition to focused unit tests.

## Reuse policy

See [Versioning and course adoption](docs/VERSIONING.md) and [maintainer instructions](AGENTS.md). `package.json` is deliberately `"private": true`: **this is not an npm-published package**. Course sites may vendor reviewed, source-tag/commit-SHA-pinned ES modules into their own `site/` trees, then test and deploy independently. No floating branch, CDN import, or automatic consumer upgrade.

ENEE-641 currently includes a separately maintained subset-sum engine. It must not be replaced without an explicit source/API comparison, independently verified regression tests, and a course-owned PR.

No original proprietary textbook figures, homework answer PDFs, or private academic documents are distributed here.
