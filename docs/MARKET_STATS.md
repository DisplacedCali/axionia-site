# Market statistics — source of record

Every number that appears on the public site, in a deck, or in a report must
trace to a row in this file. `FINANCIAL_MODEL.md` does this for the company's
own numbers; this does it for the market's.

**Rules.**

- Source, publication date and retrieval date on every row. A number without a
  retrieval date cannot be aged, and a number that cannot be aged gets stale
  silently on a page nobody is re-reading.
- Prefer the primary release over coverage of it. Where only coverage was
  reachable, the row says so.
- Trend figures are worthless without knowing whether they are **before or
  after plan design changes**. Every row states which. Most published
  disagreements between surveys are this distinction, not a real disagreement.
- If a number is our own view rather than a finding, it does not belong here.
  Put it in the copy as a view and let it stand as one.

Last retrieved: 2026-08-27.

---

## Cost trend

| Figure | Value | Basis | Source |
|---|---|---|---|
| 2027 cost increase | **9.5%** | Before mitigation | Aon, 20 Aug 2026 |
| 2027 cost increase | **9.2%** median, ~8% after changes | Before / after plan changes | Business Group on Health 2027 survey, Aug 2026 |
| 2027 cost per employee | **>$19,000** | Projected | Aon, 20 Aug 2026 |
| 2026 total plan cost per employee | **$17,562** | Actual, after plan changes | Aon, 20 Aug 2026 |
| 2026 employer share per employee | **$14,432** | Actual, +8.8% on 2025 | Aon, 20 Aug 2026 |
| 2025 total plan cost per employee | **$16,212** | Actual | Aon, 20 Aug 2026 |
| 2026 cost increase | **6.5%** after changes, ~9% without | Both stated | Mercer, Sep 2025 |
| Prior decade average | **~3% a year**, then four consecutive years near double digits | — | Mercer, Sep 2025 |

The Mercer decade line is the most useful framing we have: the analysis
employers receive was built for a 3% world and was never rebuilt for a 9% one.

## Pharmacy and high-cost claimants

| Figure | Value | Basis | Source |
|---|---|---|---|
| Pharmacy trend, 2026 and 2027 | **12%** | Both years | Business Group on Health, Aug 2026 |
| Pharmacy share of total spend | **~25%** | — | Business Group on Health, Aug 2026 |
| Medical stop-loss premium increase | **~13%** | 2026 national dataset | Segal, Q3 2026 |
| Cell/gene therapy prevalence | **9.2 per 100,000** enrollees (2022), from 7.9 (2018) | Utilisation | EBRI, 2026 |
| Cell/gene therapy spend share | **<0.1%** of enrollees, **~0.5%** of spend | — | EBRI, 2026 |
| FDA-approved cell/gene therapies | **48** as of 2025 | — | EBRI, 2026 |
| Top cost driver | **Cancer**, cited by **70%** of employers, up from 58% | "No close second" | Business Group on Health, Aug 2026 |

Two quotable framings, both sourced: Segal — claims that once qualified as rare
shock losses are now recurring events. EBRI — for a smaller self-insured
employer, a single $1M claim can represent a double-digit share of annual
health spending.

## Cost shifting

| Figure | Value | Basis | Source |
|---|---|---|---|
| Employers raising out-of-pocket costs for 2027 | **48%** of employers with 500+ | Deductibles or copays | Mercer, 2026 |
| Employers making cost-cutting plan changes, 2026 | **59%**, from 48% (2025) and 44% (2024) | — | Mercer, Sep 2025 |
| Employee total cost, 2026 | **$5,297** — $3,130 premium + $2,167 out of pocket, +7.9% | Actual | Aon, 20 Aug 2026 |
| Family premium, 2025 | **$26,993**, +6%; worker share **$6,850** | — | KFF, Oct 2025 |
| Employers offering or planning non-traditional plans | **31%**, with a further 38% considering | High-performance networks, variable copay | Mercer, 2026 |

The last row is the argument, not the first four. Employers are moving from
*shifting* cost to *designing* around it, which is a different skill and one
almost nobody is equipped to buy independently.

## Market motion

| Figure | Value | Source |
|---|---|---|
| Employers who issued an RFP for at least one vendor category | **95%** | Business Group on Health, Aug 2026 |
| Employers who have replaced or plan to replace an underperforming vendor | **58%** | Business Group on Health, Aug 2026 |
| Employers who have underestimated actual medical spend | **Three consecutive years, each miss larger than the last** | Business Group on Health, Aug 2026 |

The third row is the single most useful sentence in this file. It is
third-party evidence that the numbers employers are handed do not hold, it is
not ours, and it cannot be dismissed as marketing.

## Premium by industry — used in Stage 0 only

MEPS-IC 2020, Table I.C.1, average total single premium per enrolled employee
at private-sector establishments that offer health insurance. Retrieved
2026-08-31.

| Industry group | Premium |
|---|---:|
| Professional services | $7,661 |
| Utilities and transp. | $7,181 |
| Fin. svs. and real estate | $7,112 |
| Wholesale trade | $7,110 |
| Mining and manufacturing | $7,026 |
| Other services | $6,916 |
| Construction | $6,656 |
| Retail trade | $6,629 |
| Agric., fish., forest. | $5,716 |

Same table, same year, for comparison: low-wage 50%+ $6,661 against <50%
$7,207; firm size $6,849 to $7,273 and non-monotonic; union $7,489 against
non-union $7,084.

**Do not quote these as population health cost.** They measure what employers
bought, not what their people cost — see `EXPOSURE_MODEL.md`, Stage 0. The
figure is fit for testing whether an index has become a compensation proxy and
for almost nothing else.

---

## Checked and rejected

Recorded so they are not reintroduced.

- **"Medical trend for 2026/2027 is 13%."** No survey supports this. The 13%
  figure is **medical stop-loss premium** (Segal, Q3 2026), which is a
  different thing and a better one for our argument. Medical trend is 9–9.5%
  before plan changes.
- **"Cost per employee has gone from $2,000 to $20,000 in ten years."** Not
  supported. Aon's series runs $16,212 (2025) to $17,562 (2026) to $19,000+
  (2027 projected); ten years ago the figure was roughly $12,000. The real
  shape is about +50% over a decade. Use the Mercer 3%-to-double-digits framing
  instead, which makes the same point and survives challenge.
- **"Retention and attraction will shift materially over the next five years."**
  No authoritative source found; searches return content marketing. This is our
  view and should be published as a view, with reasoning, not dressed as a
  finding. See the talent thesis in the copy.

---

## Sources

- Aon, *U.S. Employer Health Care Costs Projected to Rise 9.5% in 2027*, 20 Aug 2026
- Business Group on Health, 2027 employer survey, Aug 2026 (via Healthcare Dive)
- Mercer, *Employers are bracing for the highest health benefit cost increase in 15 years*, Sep 2025
- Mercer, *Employers are shifting healthcare costs to employees*, 2026
- Segal, *Q3 2026 Trends Focus: Stop-Loss Insurance*
- EBRI, cell and gene therapy utilisation study, 2026
- KFF, *2025 Employer Health Benefits Survey*, Oct 2025

## Illustrations and service schedules (not market statistics)

| Item | Basis | Source and review date |
| --- | --- | --- |
| Meridian annual costs in buyer deck, homepage and PDF | Fictional example. Keep or expand $170K + $150K + $300K = $620K. Renegotiate $290K + $190K + $500K = $980K. Cut or replace $142K + $98K = $240K. Eight programs total $1.84M. Two weeks to renewal and 2% employee assistance utilization are illustrative. | Existing DeckFlow.tsx Meridian scenario reviewed 2026-12-27 |
| Sample first 90 days and monthly/quarterly reviews | Proposed planning intervals, subject to scope and data availability. | Founder interview 2026-12-27 |
| Cost curve, waterfall and alternative budget | Illustrative renewal +12% within founder's example range. Fictional combined claims $100K minus $25K baseline, $15K duplicates and $10K fees leaves $50K. Reallocate $98K within the $240K category while retaining $142K. No client results. | Founder interview and hypothetical buyer slide arithmetic, 2026-12-27 |
| Product preview and appointment chart | Existing illustrative Meridian ratings, market comparisons and scenarios in DeckFlow. Hypothetical counseling target 7 days vs 6, 9 and 12 days April to June. | DeckFlow.tsx and fictional buyer scenario, 2026-12-27 |
| Buyer presentation length | Twelve standard slides plus an optional approved company context slide. | buildSlides, 2026-12-27 |
