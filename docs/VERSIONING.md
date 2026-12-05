# Shared math engine releases and course adoption

Status: **accepted release policy**, 2026-12-05 (proposed 2026-11-18). The first release is `v0.1.0`; see [CHANGELOG.md](../CHANGELOG.md). A release exists only once its annotated tag has been created and its commit SHA recorded in the changelog and on issue #1. This document alone is not that evidence.

## Decision

- `learning-core` is a source repository for **pure, tested ES modules**. It remains `"private": true` in `package.json`; no npm publishing, CDN, runtime fetch, bundler, backend, or shared live dependency is required.
- Each course is independently hosted as static files on its own GitHub Pages site. Adopt only genuinely reusable modules by **copying reviewed source from a named, immutable release tag plus recorded commit SHA**, into that course's own `site/` tree. Commit the copy in the consuming course's repo.
- An existing course copy is **not** automatically updated when a library release changes. Maintainers explicitly review, re-test, and adopt each version. Course pages must still load if GitHub or this source repo is temporarily unavailable.
- Current state: ENEE-641 ships its own subset-sum engine. A source and functional comparison on 2026-12-05 found it identical to `src/subset-sum.js` (see the compatibility table below). It stays independently maintained: do not replace it merely to remove duplication.
- This policy does not authorize reuse of restricted academic content or license a third-party work. Share only original/publication-authorized code, with attribution where applicable.

## Release procedure

`package.json` carries the version of the next release. Before creating any `vX.Y.Z` tag:

1. Review public source, inputs, invariants, math conventions, and licensed provenance for each module.
2. Ensure the independent truth-table and graph-oracle tests pass with Node 20+ using `npm test` on a clean checkout.
3. Confirm CI tests pass for the exact commit being tagged.
4. Make a small, reviewed release PR with API notes and compatibility impact; merge it to `main`.
5. After the owner confirms, create an annotated `vX.Y.Z` tag on the merge commit. Never move or rewrite a published tag. Record the tag and full commit SHA in `CHANGELOG.md` (in the next PR) and on the tracking issue.

If a breaking API or mathematical convention changes, use a new version and document a migration rather than silently editing a previously vendored source.

## Public module contracts (current implementations)

### `src/graph.js`

`isClique(vertices, edges, selected) -> boolean`

- Pass vertex labels as an array, edges as two-label arrays, and selected labels as an array.
- Graph is interpreted as **undirected**. An edge `[u,v]` works in both directions.
- Duplicate selected labels and selected labels not in `vertices` return `false`.
- The empty selection and a single known vertex return `true` (vacuous clique membership).
- Missing pairwise edges return `false`. This function verifies a proposed clique, not an algorithm to find a maximum clique.
- Current implementation assumes well-formed arrays and simple label identifiers; malformed-input validation and identifier restrictions are not yet formalized. Do not claim it handles arbitrary graphs or labels.

### `src/subset-sum.js`

`evaluateSubsetSum(assignment) -> result`

- `assignment` must be an array of **exactly three numeric Boolean digits** (0 or 1); invalid inputs throw `TypeError`.
- Teaching construction: seven decimal places `x1 x2 x3 C1 C2 C3 C4`; target `1114444`; 14 row numbers.
- Returns picked rows, seven digit sums, each clause's contribution, CNF satisfaction, and whether summed digits equal target.
- In this fixed example the reduction must satisfy `result.formulaSatisfied === result.matchesTarget` for **all eight assignments**; at least one independent oracle must verify those results.
- This is a **specific teaching example**, not a general-purpose arbitrary CNF-to-SUBSET-SUM converter.
- Exact digit sums per assignment `x1x2x3` are pinned in `test/compatibility-fixture.test.js`: `000 → 1114443`, `011 → 1113444`, `110 → 1114434` and `111 → 1114344` (unsatisfying), and `1114444` for the other four.

### `src/foundations.js`

Small real-valued teaching models. Every function validates its inputs. A non-finite input or intermediate result throws `TypeError`; a domain violation throws `RangeError`. Arithmetic is IEEE binary64.

| Function | Inputs | Returns | Throws `RangeError` when |
| --- | --- | --- | --- |
| `project(u, v)` | nonempty finite vectors of equal length | `{coefficient, projection, residual}`, with `projection = (u·v / v·v) v` and `residual = u − projection` | lengths differ, or `v` is the zero vector |
| `bayes(prior, likelihood, falsePositive)` | three probabilities in [0, 1] | `{joint, evidence, posterior}`: `joint = prior·likelihood`, `evidence = joint + (1 − prior)·falsePositive`, `posterior = joint/evidence` | a value is outside [0, 1], or `evidence = 0` |
| `convolve(x, h)` | nonempty finite sequences, indexed from 0 and zero outside their support | full linear convolution of length `x.length + h.length − 1` | (none: an empty input throws `TypeError`) |
| `quadraticDescent(initial, rate, steps)` | finite start and rate, integer `steps` in 0–100 | `steps + 1` iterates of gradient descent on f(x) = x²/2, so x ← (1 − rate)x | `rate < 0`, or `steps` is not an integer in 0–100 |
| `complexOperation(op, left, right)` | `op` ∈ {add, subtract, multiply, divide}; `[re, im]` pairs | a new `[re, im]` pair; division scales by max(\|c\|, \|d\|) to avoid overflow of \|right\|² | a pair does not have 2 components, the divisor is `[0, 0]`, or `op` is unknown |
| `unitPhasor(angle)` | finite angle in radians | `[cos angle, sin angle]` | (none) |

Large angles lose phase resolution, and cardinal angles can leave roundoff of about 1e−16 in the other coordinate. Extreme inputs can still overflow or underflow in intermediate steps, which then throws `TypeError`.

## Adoption checklist for each consuming course

1. Identify concrete need and maintainers in a course-owned issue; note why duplication/independent code is insufficient.
2. Pin release `vX.Y.Z` **and full commit SHA** (verify tag targets SHA) in a course-owned `vendor` manifest or source header. Copy only required pure JS files into a suitable `site/` location.
3. Retain the module's original attribution and its source URL; do not distribute original textbook artwork or private course files.
4. Keep imports relative (e.g. `./vendor/learning-core/graph.js`), not `https://raw.githubusercontent.com/...`; pages must function offline after loading and without a dependency on third-party network imports.
5. Validate expected mathematical results using independent course-specific fixtures, edge and counterexample cases, and browser-based smoke tests. Review compatibility with the previous course engine before replacing it.
6. In the PR, record source tag/SHA, copied file paths, exact tests executed, import changes, affected pages, Pages subpath checks, and rollback commit.
7. Merge/deploy course PR under the course maintenance chat, then verify course Pages live and log the source version. A green library workflow does not verify a consuming course.

## Compatibility and recovery

| Library module | Known consuming implementation | Adoption state |
| --- | --- | --- |
| `graph.js` | No pinned course import confirmed | Available for evaluation; no automatic rollout |
| `subset-sum.js` | ENEE-641 `site/visualizations/subset-sum-engine.js` (its own copy) | **Compared 2026-12-05.** Byte-identical source at ENEE-641 `ef82324449f3b4fb7751f8fe38d3730d02fc3076` against learning-core `54681217630c26d7d7cc3516b74cd1339c0ae707`. Same exports (`TARGET`, `CLAUSES`, `FORMULAS`, `NUMBERS`, `evaluateSubsetSum`), the same 14 rows and target, deep-equal results for all 8 assignments, and the same `TypeError` on 4 malformed inputs. No migration needed; ENEE-641 keeps its copy. |
| `foundations.js` | None: ENEE-620 `numerics.js` and ENEE-630 `spectral-core.js` are course-local and do not import it | Available for evaluation |

If an adopted version fails, revert the consuming course PR or restore its previous vendored files while keeping the main Pages site live. Report the failure in the course repo and cross-reference a `learning-core` issue. Fixes should ship as a **new** immutable tag.

**Scope reminder:** This repository is not a teaching course or a deployment site; no course code is changed by editing this document.
