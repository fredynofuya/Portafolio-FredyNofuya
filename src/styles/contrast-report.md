# Color Contrast Report

**Requirement: 13.5** — Verify color contrast ratios meet WCAG AA (≥ 4.5:1) for normal text.

---

## Methodology

Contrast ratios are calculated using the [WCAG 2.1 relative luminance formula](https://www.w3.org/TR/WCAG21/#dfn-relative-luminance):

1. Convert each RGB channel from 0–255 to 0–1.
2. Apply sRGB linearization:
   - If `c ≤ 0.04045`: `c / 12.92`
   - Else: `((c + 0.055) / 1.055) ^ 2.4`
3. Compute luminance: `L = 0.2126·R + 0.7152·G + 0.0722·B`
4. Compute contrast ratio: `(L_lighter + 0.05) / (L_darker + 0.05)`

---

## Colors Tested

| Token | Hex | Role |
|-------|-----|------|
| `--color-bg-primary` | `#0B1120` | Background |
| `--color-text-primary` | `#E5EDF5` | Primary text |
| `--color-text-secondary` | `#94A3B8` | Secondary / muted text |

---

## Luminance Values

| Color | Hex | Relative Luminance |
|-------|-----|--------------------|
| Background | `#0B1120` | 0.005763 |
| Primary text | `#E5EDF5` | 0.838190 |
| Secondary text | `#94A3B8` | 0.359510 |

---

## Contrast Ratios

### Pair A — `#E5EDF5` on `#0B1120`

| Metric | Value |
|--------|-------|
| Contrast ratio | **15.93 : 1** |
| WCAG AA  (≥ 4.5 : 1, normal text) | ✅ PASS |
| WCAG AAA (≥ 7.0 : 1, normal text) | ✅ PASS |

### Pair B — `#94A3B8` on `#0B1120`

| Metric | Value |
|--------|-------|
| Contrast ratio | **7.34 : 1** |
| WCAG AA  (≥ 4.5 : 1, normal text) | ✅ PASS |
| WCAG AAA (≥ 7.0 : 1, normal text) | ✅ PASS |

---

## Summary

Both color pairs exceed all WCAG 2.1 thresholds.

| Pair | Ratio | AA | AAA |
|------|-------|----|-----|
| `#E5EDF5` on `#0B1120` | 15.93 : 1 | ✅ | ✅ |
| `#94A3B8` on `#0B1120` |  7.34 : 1 | ✅ | ✅ |

No color adjustments are required. The design system palette provides strong contrast even for secondary (muted) text against the dark background.
