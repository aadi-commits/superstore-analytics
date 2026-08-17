# Superstore Analytics — Insights & Recommendations

## Executive Summary

The Superstore dataset contains **9,994 order-line observations** covering sales, customers, products, categories, regions, discounts and profit. The analysis shows a business with healthy overall profitability but significant pockets of margin destruction, particularly in Furniture and heavily discounted transactions.

### Core KPIs

| KPI | Value |
|---|---:|
| Total Sales | $2,297,200.86 |
| Total Profit | $286,397.02 |
| Profit Margin | 12.47% |
| Unique Orders | 5,009 |
| Returned Orders | 296 |
| Order Return Rate | 5.91% |

---

## Key Insights

### 1. Technology is the strongest profit engine

Technology generated approximately **$836.2K in Sales** and **$145.5K in Profit**, with a **17.40% Profit Margin** and roughly **50.79% of total Profit**.

**Why it matters:** Technology contributes disproportionately to profitability.

**Action:** Protect Technology pricing and assortment economics and use its stronger margin structure as a benchmark for weaker categories.

---

### 2. Furniture generates substantial revenue but weak profit

Furniture generated approximately **$742.0K in Sales** but only **$18.5K in Profit**, resulting in a **2.49% Profit Margin**.

**Why it matters:** Furniture is a significant revenue category but contributes relatively little profit.

**Action:** Review Furniture pricing, supplier costs, product mix, and discounting rather than pursuing revenue growth without margin improvement.

---

### 3. Deep discounting is strongly associated with losses

Line items receiving discounts of **30% or more** generated approximately **$362.8K in Sales** but recorded a **$135.4K loss**, equivalent to a **-37.32% margin**.

**Why it matters:** Aggressive discounting can turn otherwise valuable sales into negative-margin transactions.

**Action:** Introduce category-level discount guardrails and approval thresholds.

---

### 4. Deeply discounted Furniture is especially damaging

Furniture under discounts of **30% or more** generated approximately **$195.2K in Sales** while losing **$54.5K**, producing a **-27.92% margin**.

**Why it matters:** Furniture combines an already weak category margin with aggressive discounting.

**Action:** Prioritise Furniture when redesigning discount policies and evaluate discount thresholds at sub-category/product level.

---

### 5. Loss-making products represent a material opportunity

**301 products** are loss-making when aggregated across their transactions. Together they generated approximately **$555.4K in Sales** while losing **$77.1K in Profit**.

**Why it matters:** A meaningful amount of revenue is associated with products that destroy recorded profit.

**Action:** Establish a recurring product profitability review. Depending on the cause, products can be repriced, discounted less, renegotiated with suppliers, repositioned, or discontinued.

---

### 6. Sales recovered strongly after 2015

Sales moved from approximately **$484.2K in 2014** to **$470.5K in 2015**, followed by **29.47% growth in 2016** and **20.36% growth in 2017**, reaching approximately **$733.2K**.

**Why it matters:** The business entered a sustained growth period after 2015.

**Action:** Inventory, staffing, and operational planning should reflect the stronger post-2015 demand level.

---

### 7. Sales show recurring year-end seasonality

Average monthly Sales are strongest in:

- **November:** $88.1K
- **December:** $81.3K
- **September:** $76.9K

February is the weakest month at approximately **$14.9K**.

The notebook also finds that September, November, and December remain strong across multiple years, supporting a recurring seasonal pattern rather than a single-year anomaly.

**Why it matters:** Demand is not evenly distributed throughout the year.

**Action:** Increase inventory readiness, staffing and promotional planning ahead of the September–December peak and account for the February trough.

---

### 8. Returns are material, but their true cost cannot be estimated

There are **296 returned orders out of 5,009 unique orders**, producing a **5.91% order return rate**. Returned orders account for approximately **7.86% of total Sales** in the supplied dataset.

**Why it matters:** Returns represent a meaningful share of business activity.

**Important limitation:** The workbook contains return status but does not contain refund amount, reverse-logistics cost, restocking cost, or other return-expense fields.

**Action:** Monitor return rates by product/category/region, but collect the missing cost fields before estimating the true financial impact of returns.

---

# Prioritised Recommendations

## Priority 1 — Tighten deep-discount controls

Introduce category-specific discount guardrails and approval thresholds.

The strongest evidence is the **$135.4K recorded loss associated with line items receiving discounts of 30% or more**.

Start with Furniture because deeply discounted Furniture alone accounts for approximately **$54.5K of loss**.

---

## Priority 2 — Repair Furniture unit economics

Perform a deeper Furniture review at sub-category and product level.

Focus on:

- pricing
- supplier/product cost
- product mix
- discount depth
- persistently loss-making products

The goal should be to improve **profitability**, not simply increase Furniture Sales.

---

## Priority 3 — Rationalise persistent loss-making products

Review the **301 loss-making products**.

For each product, determine whether the underlying problem is:

- excessive discounting
- poor pricing
- high product cost
- weak product mix
- insufficient demand
- or another structural issue

Then decide whether to:

- reprice
- reduce discounting
- renegotiate costs
- reposition
- or discontinue the product

---

# Data & Analysis Limitations

1. The dataset contains line-item sales and profit, but not full product-cost or operating-cost detail.
2. Returns are available only as an order-level status flag.
3. Refund, reverse-logistics and restocking costs are unavailable.
4. Therefore, return rate and returned Sales/Profit can be measured, but true net return cost cannot.
5. Outliers were identified using the IQR method and retained because extreme transactions may represent legitimate business events.
6. Correlation is descriptive and does not establish causation. In particular, the negative relationship between Discount and Profit should be interpreted as an association rather than proof that discounting alone caused every loss.

---

# Recommended Business Focus

If leadership could act on only three things first:

**1. Control deep discounting.**  
Especially in Furniture.

**2. Fix Furniture profitability.**  
Focus on unit economics rather than revenue alone.

**3. Review persistent loss-making products.**  
Use product-level profitability to guide pricing, sourcing and assortment decisions.
