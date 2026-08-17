# Superstore Analytics

> Interactive retail analytics dashboard built from the Superstore dataset, combining exploratory data analysis, business insights, and a deployed FastAPI + React web application.

## 🚀 Live Application

**Dashboard:** https://adit-superstore-analytics.netlify.app/

**Backend API:** https://superstore-analytics-api.onrender.com/docs

---

## 📌 Project Overview

This project takes the supplied Superstore retail dataset from raw data through:

1. Data preparation and quality validation
2. Exploratory Data Analysis (EDA)
3. Focused business analysis
4. Business insights and recommendations
5. Interactive dashboard development
6. Production deployment

The goal is to help a business stakeholder quickly understand sales performance, profitability, regional/category performance, discount impact, product performance, and time-based trends.

---

## 🏗️ Architecture

```text
                         ┌──────────────────────────┐
                         │      Superstore XLS      │
                         │   data/sample_*.xls      │
                         └────────────┬─────────────┘
                                      │
                                      ▼
                         ┌──────────────────────────┐
                         │       FastAPI Backend    │
                         │                          │
                         │  Data loading + caching  │
                         │  Dashboard calculations  │
                         │  Filtered API endpoints  │
                         └────────────┬─────────────┘
                                      │ REST API
                                      ▼
                         ┌──────────────────────────┐
                         │       React Frontend     │
                         │       Vite + Tailwind    │
                         │        + Recharts        │
                         └────────────┬─────────────┘
                                      │
                                      ▼
                         ┌──────────────────────────┐
                         │     Netlify Deployment   │
                         └──────────────────────────┘

Backend deployment: Render
Frontend deployment: Netlify
```

---

## 📂 Project Structure

```text
superstore-analytics/
│
├── analysis/
│   ├── eda.ipynb
│
├── backend/
│   ├── app/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── schemas/
│   │   └── utils/
│   ├── requirements.txt
│   └── run.py
│
├── data/
│   └── sample_-_superstore.xls
│
├── frontend/
│   ├── src/
│   ├── package.json
│   ├── vite.config.js
│   └── .env.example
│
├── insights.md
├── README.md
└── .gitignore
```

---

## 📊 Dataset

The project uses the supplied **Superstore Orders** workbook.

### Orders data

- 9,994 observations
- 21 original columns
- Order and shipment dates
- Customer and product information
- Category and sub-category
- Region and segment
- Sales
- Quantity
- Discount
- Profit

The workbook also contains a **Returns** sheet used for return analysis.

### Derived fields

The EDA creates:

- `Order Year`
- `Order Month Number`
- `Order Month`
- `Profit Margin`

---

## 🧹 Data Preparation & Quality

The analysis checks:

- Missing values
- Exact duplicate rows
- Data types
- Invalid sales and quantity values
- Invalid discount values
- Shipment dates occurring before order dates
- Statistical outliers
- Distribution/skewness of important numeric fields

The supplied Orders data contains no missing values and no exact duplicate rows. Domain checks found no invalid records under the defined validation rules.

Potential outliers in Sales, Profit, Quantity, and Discount are identified using the IQR method but are retained because extreme observations can represent legitimate business events.

### Returns assumption

Return status is provided separately and is joined using `Order ID`.

Therefore:

- Return rate is calculated at the unique-order level.
- Sales and Profit associated with returned orders are measured across their corresponding line items.
- The dataset does not provide refund, reverse-logistics, or restocking costs, so the true net financial cost of returns cannot be estimated.

---

## 📈 Exploratory Data Analysis

The EDA notebook covers the required analytical angles:

### Univariate analysis

- Category distribution
- Region distribution
- Customer segment distribution
- Sales distribution
- Profit distribution
- Discount distribution
- Quantity distribution

### Bivariate / Multivariate analysis

- Discount vs Profit
- Sales vs Profit
- Category performance
- Regional performance
- Top products by revenue
- Loss-making products

### Time-based analysis

- Monthly sales trends
- Yearly sales growth
- Monthly seasonality
- Cross-year seasonal consistency

### Segment analysis

- Segment × Category performance
- Sales, Profit and Profit Margin comparisons

### Correlation analysis

Correlation is examined across:

- Sales
- Quantity
- Discount
- Profit

### Data-quality analysis

The notebook documents completeness, duplicates, validity checks, outliers, skew, and return-analysis limitations.

---

## 💡 Key Business Insights

### 1. Technology is the strongest profit engine

Technology generated approximately **$836.2K in Sales** and **$145.5K in Profit**, with a **17.40% Profit Margin** and roughly **50.79% of total Profit**.

**Business implication:** Protect Technology pricing and assortment economics and use its stronger margin structure as a benchmark for weaker categories.

### 2. Furniture is a profitability problem

Furniture generated approximately **$742.0K in Sales** but only **$18.5K in Profit**, producing a **2.49% Profit Margin**.

**Business implication:** Improve Furniture economics through pricing, supplier cost, product mix, and discount management rather than focusing only on revenue growth.

### 3. Deep discounting is strongly associated with losses

Line items receiving discounts of **30% or more** generated approximately **$362.8K in Sales** but recorded a **$135.4K loss**, producing a **-37.32% margin**.

**Business implication:** Introduce category-specific discount guardrails and additional review for discounts that threaten unit economics.

### 4. Deeply discounted Furniture is especially damaging

Furniture with discounts of **30% or more** generated approximately **$195.2K in Sales** while recording a **$54.5K loss**.

**Business implication:** Furniture should be the first category reviewed when redesigning discount rules.

### 5. A meaningful group of products destroys profit

**301 products** are loss-making in aggregate. Together they generated approximately **$555.4K in Sales** while losing **$77.1K in Profit**.

**Business implication:** Establish a recurring product-level review to reprice, renegotiate costs, improve assortment, reposition, or discontinue persistently unprofitable products.

### 6. Sales recovered strongly after 2015

Sales moved from approximately **$484.2K in 2014** to **$470.5K in 2015**, followed by **29.47% growth in 2016** and **20.36% growth in 2017**, reaching approximately **$733.2K**.

**Business implication:** Inventory and operational planning should account for the stronger demand level established after 2015.

### 7. Sales show recurring year-end seasonality

Average monthly Sales are strongest in:

- November — approximately **$88.1K**
- December — approximately **$81.3K**
- September — approximately **$76.9K**

February is the weakest month at approximately **$14.9K**.

**Business implication:** Inventory, staffing, and promotional planning should be weighted toward the September–December peak while accounting for the February trough.

### 8. Returns are material but their full financial impact cannot be measured

There are **296 returned orders out of 5,009 unique orders**, giving a **5.91% order return rate**. Returned orders represent approximately **7.86% of total Sales** in the supplied data.

**Business implication:** Returns should be monitored, but the workbook does not contain refund or reverse-logistics costs, so the true net financial impact cannot be calculated.

See [`insights.md`](./insights.md) for the written insights and prioritised recommendations.

---

## 🎯 Prioritised Recommendations

### 1. Tighten deep-discount controls

Introduce category-level discount guardrails and approval thresholds. Discounts of 30%+ are associated with a $135.4K recorded loss in this dataset.

### 2. Repair Furniture unit economics

Review Furniture by sub-category and product, focusing on pricing, product cost, mix, and discounting. Furniture currently produces approximately $742K of Sales at only a 2.49% margin.

### 3. Rationalise persistent loss-making products

Review the 301 loss-making products and determine whether each should be repriced, have discounts reduced, have costs renegotiated, be repositioned, or be discontinued.

---

## 🖥️ Web Application

The dashboard provides:

- KPI cards for Total Sales, Total Profit and Profit Margin
- Sales trend visualization
- Category performance
- Regional performance
- Key business insights
- Interactive filters for:
  - Region
  - Category
  - Segment
  - Start Year
  - End Year
- Loading and error states
- Retry behaviour for failed API requests
- Progressive dashboard loading
- Render cold-start/wake-up messaging

### Performance approach

The backend loads the Excel dataset into memory and caches the loaded DataFrame so subsequent requests do not repeatedly read the workbook.

The frontend also avoids blocking the entire dashboard on slower secondary analytics APIs: the headline dashboard can become usable while additional analytics continue loading.

---

## ⚙️ Local Setup

### 1. Clone the repository

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
cd superstore-analytics
```

### 2. Backend

Create and activate a Python virtual environment:

**Windows / Git Bash:**

```bash
cd backend
python -m venv venv
source venv/Scripts/activate
pip install -r requirements.txt
python run.py
```

The API will run at:

```text
http://localhost:8000
```

Health check:

```text
http://localhost:8000/api/health
```

### 3. Frontend

Open another terminal:

```bash
cd frontend
npm install
```

Create `frontend/.env`:

```env
VITE_API_URL=http://localhost:8000/api
```

Then run:

```bash
npm run dev
```

The Vite development server will normally be available at:

```text
http://localhost:5173
```

---

## 🔐 Environment Variables

The frontend uses:

```env
VITE_API_URL=http://localhost:8000/api
```

For production, the deployed Netlify environment points `VITE_API_URL` to the deployed Render API.

Do not commit `.env` files containing environment-specific configuration or secrets.

---

## 🚀 Deployment

### Frontend

The React/Vite application is deployed on **Netlify**.

Build command:

```bash
npm run build
```

Publish directory:

```text
frontend/dist
```

### Backend

The FastAPI application is deployed as a native Python Web Service on **Render**.

The backend uses:

```bash
python run.py
```

and listens on the port provided by the hosting environment.

The project does not require Docker for the current deployment.

---

## ⚖️ Approach & Trade-offs

### Why FastAPI + React?

The assignment permits Flask/FastAPI with a JavaScript frontend. This approach was selected to provide a clean separation between analytics APIs and the dashboard UI while allowing a more interactive frontend experience.

### Why in-memory caching?

The dataset is a relatively small Excel workbook for this project. Loading it once and reusing the DataFrame avoids repeated Excel parsing for every request.

For a larger production dataset, a database or analytical storage layer would be more appropriate.

### Why progressive loading?

The overview dashboard uses several analytical endpoints. Loading them sequentially would make the user wait for every calculation before seeing anything.

The frontend therefore prioritises the summary and primary analytics, while secondary sections continue loading independently.

### Deployment trade-off

Render's free service can sleep after inactivity. The application therefore includes a user-facing wake-up state rather than silently leaving the user with an unexplained loading screen.

---

## 🔮 What I Would Improve With More Time

- Move analytical data from Excel into a database or columnar format for larger datasets.
- Add automated backend tests for every analytics endpoint.
- Add more granular per-chart error states so one failed secondary API does not leave an empty chart.
- Add automated CI checks for linting and tests.
- Add API-level request timeout handling on the frontend.
- Add more advanced product and customer-level drill-down analysis.
- Add automated data-quality validation as part of deployment.
- Add historical monitoring if the dataset were updated regularly.

---

## 📚 Deliverables

- Live web application
- EDA notebook
- Data preparation / analytical code
- FastAPI backend
- React frontend
- Written insights and recommendations
- Backend `requirements.txt`
- Frontend `.env.example`
- This README

---

## 📄 License

This project was created as a technical hiring assignment and analytics portfolio project.
