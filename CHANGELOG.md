# Changelog

Releases are annotated git tags on reviewed `main` commits. This is not an npm package. Course sites pin a tag **and** its full commit SHA, then copy the files they need (see [docs/VERSIONING.md](docs/VERSIONING.md)).

## v0.1.0: first release (2026-12-05)

Tag: annotated `v0.1.0` on commit `487cc9095ceece431954af8230de4675aa7ea5eb` (the merge of #15), created 2026-12-05.

### Modules and API
- `@rhhanson-umd/learning-core/graph` (`src/graph.js`):
  - `isClique(vertices, edges, selected) → boolean`, an undirected clique **verifier**.
- `@rhhanson-umd/learning-core/subset-sum` (`src/subset-sum.js`):
  - `TARGET`, `CLAUSES`, `FORMULAS` and `NUMBERS`, and `evaluateSubsetSum(assignment) → result`.
  - This is the fixed 3-CNF-SAT → SUBSET-SUM teaching construction: 7 decimal places, target `1114444` and 14 rows.
- `@rhhanson-umd/learning-core/foundations` (`src/foundations.js`):
  - `project`, `bayes`, `convolve`, `quadraticDescent`, `complexOperation` and `unitPhasor`.
  - Their input checks and exceptions are documented in VERSIONING.md.

### Compatibility
- ENEE-641's `subset-sum-engine.js` was compared with `src/subset-sum.js` on 2026-12-05. The sources are byte-identical, and they give the same results for all 8 assignments and the same errors for malformed input. ENEE-641 keeps its own copy, so no consumer has to change.
- No course imports `graph` or `foundations` yet.

### Tests
- Independent oracles: a CNF truth table for all 8 assignments, and a pairwise-edge clique oracle.
- `test/compatibility-fixture.test.js` pins the exact digit sums and selected rows for every assignment. Any later change to the construction must therefore come with a new version.
- `npm test` passes on Node 20 and later.
