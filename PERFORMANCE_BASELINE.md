# 📈 Flusso Performance Baseline & Recommended Thresholds

This document establishes the official performance baseline for the Flusso client-side application and defines proposed CI gates/thresholds to prevent performance regressions and bundle bloating.

---

## 💾 1. Bundle Size Baseline

The following baseline is derived from the production build of Flusso on **December 14, 2026** (Vite 8 / Rolldown, React 19):

| Metric | Raw Size | Gzip Size | Brotli Size | Description |
| :--- | :---: | :---: | :---: | :--- |
| **Initial Bundle Total** | **1.27 MB** | **385.57 KB** | **326.42 KB** | Critical chunks needed on page load |
| **All Assets Total** | **1.39 MB** | **420.85 KB** | **357.24 KB** | Full compiled JS/CSS application package size |

### ⚡ Critical Initial Chunks

These chunks are rendered or preloaded in `dist/index.html` on initial load (all individual chunks remain well below the **200 KB Gzip** limit, with the largest chunk at **140.74 KB Gzip**):
- `react-vendor-*.js`: React 19 runtime core (140.74 KB Gzip).
- `ui-vendor-*.js`: Animation and icons (Framer Motion, Lucide React — 59.24 KB Gzip).
- `utils-vendor-*.js`: Core utility libraries (DOMPurify, Readability, Dexie, date-fns — 57.54 KB Gzip).
- `storage-*.js`: Dexie local database & persistence layer (46.16 KB Gzip).
- `index-*.js`: Primary app shell & context providers (40.77 KB Gzip).
- `index-*.css`: Global styles (Tailwind CSS v4 — 16.33 KB Gzip).
- `preload-helper-*.js`, `utils-*.js`, `dist-*.js`, `rolldown-runtime-*.js`: Shared helpers & Vite/Rolldown modulepreload runtime (~24.81 KB Gzip combined).

---

## ⏱️ 2. Execution Performance Baseline

These deterministic benchmarks are executed locally (using standard mocked fixtures in JSDOM, ensuring zero network dependence and high reproducibility) via `npx vitest run src/benchmarks/performance.test.ts` and `node scripts/perf-metrics.js`:

| Benchmark Operation | Dataset Size | Baseline Duration |
| :--- | :---: | :---: |
| **RSS XML Parsing** | 100 feed items | **~134.85 ms** |
| **Deduplication** | 5,000 articles (30% duplicates) | **~1.92 ms** |
| **Filtering** | 5,000 articles | **~1.89 ms** |
| **Sorting** | 5,000 articles | **~0.74 ms** |
| **Merge (Binary Search)** | 5,000 existing + 1,000 incoming items | **~2.27 ms** |
| **Scale Stress (20k Deduplication / Filtering / Sorting)** | 20,000 articles | **~8.81 ms / ~12.30 ms / ~1.21 ms** |

---

## 🚫 3. Proposed CI Gates & Gates Guidelines

To protect the application's lightweight profile without blocking releases during the initial deployment phase, these rules are **informative only** in Phase 1, but we recommend promoting them to blockers in the next phase:

### 📐 Thresholds for Review

1. **Initial Bundle Expansion Gate**: 
   - **Threshold**: **+5%** maximum increase on any single Pull Request.
   - **Justification**: Protects against unexpected large dependency additions.

2. **Single Chunk Limit**:
   - **Threshold**: **200 KB** Gzip maximum for any single compiled asset chunk.
   - **Justification**: Forces manual chunk splitting if a component grows excessively large.

3. **Performance Regression Limit**:
   - **Threshold**: **15%** maximum increase in local execution durations (under identical runner conditions).
   - **Justification**: Prevents the introduction of O(N^2) algorithms in filtering, sorting, or XML processing.
