# CropConnect — Planned AI & Backend Architecture

> **Architecture Status Notice:**  
> This document describes the **intended production AI and backend architecture** for CropConnect. **None of the backend services, live models, or automated matching engines described below are active in the current static frontend build.**

---

## 1. Design Philosophy: Decision Support, Not Black-Box Automation

Smallholder farmers in Bangladesh cannot afford opaque price predictions that ignore logistics or risk. CropConnect's future AI system is designed as a **constrained, explainable decision-support pipeline**:

`Farmer Input → Verified Evidence → Deterministic Constraints → Transparent Net-Return Calculation → Grounded Bangla/English Explanation → Farmer Confirmation`

---

## 2. Planned Data Inputs

1. **Farmer Harvest Intent:**
   - Crop variety, estimated quantity (kg), grade, earliest/latest harvest window, equipment needs.
   - Canonical Bangladesh administrative location (`division_id → district_id → subdistrict_id → union_id`) tied to BBS / COD-AB geocodes.
2. **Buyer Demand & Procurement Orders:**
   - Required volume (kg), quality specification, delivery window, collection hub coordinates, indicative price bands, KYB verification status.
3. **Equipment & Transport Availability:**
   - Tractor, harvester, irrigation pump, and mini-pickup slot calendars, capacity (crates/kg), and distance-based cost tables.
4. **Regional Market Price Observations:**
   - Timestamped agricultural market price observations (e.g., DAM / wholesale mandi snapshots) with explicit freshness timestamps.

---

## 3. Hybrid Model & Solver Options

1. **Deterministic Feasibility & Constraint Filter (Non-LLM):**
   - Evaluates harvest-window overlap against buyer collection windows (`[earliest, latest] ∩ [buyer_window]`).
   - Checks buyer minimum order volume and flags whether single-farm lots (`500 kg`) require cooperative cluster pooling (`1,300 kg >= 1,200 kg`).
   - Checks equipment slot conflicts (open vs. tentative vs. booked).
2. **Transparent Expense & Net-Return Engine (Auditable Arithmetic):**
   - Computes `Estimated Net = (Quantity × Indicative Unit Price) − (Harvest Labor + Crates + Transport + Platform Coordination Fee)`.
   - Never hides deductions or guarantees final spot prices.
3. **Spoilage & Readiness Risk Scoring (Lightweight Tabular ML):**
   - Gradient-boosted or logistic risk scoring combining crop perishability (tomato vs. potato), forecast rainfall/heat, and transit distance to flag urgent windows.
4. **Grounded Bangla & English Language Explainer (LLM with Strict Grounding):**
   - Converts deterministic calculation outputs and constraint flags into natural, farmer-friendly Bangla and English explanations.
   - Prompts strictly forbid inventing prices, unverified buyer commitments, or guaranteed outcomes.
   - *API Key Policy:* External LLM or weather API keys will reside exclusively in server-side environment variables in production and will never be exposed in client bundles or committed to version control.

---

## 4. Evaluation & Verification Approaches

- **Arithmetic & Constraint Unit Tests:** Verify every computed net return matches exact gross-minus-expense rules across edge cases.
- **Groundedness Evaluation:** Automated checks verifying that every BDT figure and date in generated Bangla/English explanations matches the deterministic solver's JSON output verbatim.
- **Human Comprehension Testing:** Measure whether Gazipur-area farmers and cooperative operators accurately interpret risk/uncertainty warnings (e.g., tentative slots) during field usability testing.

---

## 5. Safety Limitations & Guardrails

- **No Autonomous Financial Commitments:** AI never accepts a buyer order or books equipment without explicit farmer or cooperative confirmation.
- **Explicit Uncertainty Surfacing:** Tentative equipment slots, pending buyer confirmations, and stale market observations must always remain visibly flagged.
- **Low-Literacy & Connectivity Fallback:** Critical explanations must stay concise in plain Bangla and degrade cleanly to deterministic templates when LLM services are unavailable.
