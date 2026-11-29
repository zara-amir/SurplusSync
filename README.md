# SurplusSync: The Operating System for Resource Utilization

> **Starting with perishable food rescue as our urgent entry wedge, scaling into the unified resource utilization infrastructure for every industry.**

* **Live Application:** https://zara-amir.github.io/SurplusSync/
* **Track:** Theme 05: Sustainability & Resilience
* **Event:** GDG on Campus COMSATS Lahore: Problem to Product 2026

***

## 1. The Crisis: Hunger Amidst Massive Surplus
Modern supply chains suffer from a critical coordination failure: valuable resources are discarded or left idle in one location while communities and smaller businesses urgently need them just a few kilometers away.

* **Global Hunger:** Approximately **645 million people** face chronic hunger and **2.1 billion people** experience moderate or severe food insecurity worldwide (FAO SOFI 2026).
* **Global Food Waste:** Roughly **1.05 billion tonnes of food** are wasted annually (more than **1 billion meals discarded every day**), costing the global economy **$1 trillion USD** per year and driving nearly **20% of human caused methane emissions** (UNEP).
* **Pakistan Reality:** Pakistan ranks **106th out of 122 countries** on the 2026 Global Hunger Index with a serious hunger score of **25.5**, yet wastes nearly **26% of its annual food production (~20 million tonnes)** across supply chains, retail, hospitality, and households.
* **Beyond Food:** Factories pay to dispose of leftover fabric rolls, construction firms discard unused tiles and steel, and offices warehouse unused electronics, all while small manufacturers, schools, and welfare organizations struggle to afford basic supplies.

***

## 2. Our Wedge Strategy: Food First, All Surplus Next
Rather than building a bloated platform on day one, **SurplusSync** uses **Perishable Food Surplus** as a high velocity entry wedge:

1. **Stage 1: Urgent Food Rescue Wedge (Live MVP):** Bakeries, restaurants, grocery stores, and event halls list near expiry or unsold edible food in under 30 seconds. Verified NGOs, shelters, and food banks receive instant proximity matches, claim batches, and log verified meals saved.
2. **Stage 2: Multi Category Resource Marketplace:** Expands the proven matching and verification network to **Industrial & Textile Leftovers**, **Office Furniture**, **Construction Materials**, **Electronics**, and **Warehouse Supplies**.
3. **Stage 3: Resource Utilization Operating System:** Integrates predictive surplus forecasting, automated valuation, and route optimization directly into business operations so zero usable assets become waste.

***

## 3. Four Value Recovery Pathways
Every listed asset on SurplusSync is routed to its highest value next destination:
* **Donation:** Zero cost transfer of eligible food, furniture, or equipment to verified NGOs, shelters, and schools.
* **Commercial Resale:** Discounted B2B recovery where factories or retailers sell excess stock (such as leftover textile rolls or packaging) to small vendors and manufacturers.
* **Reuse & Redeployment:** Direct transfer of idle office hardware, display fixtures, or construction materials to organizations that can immediately deploy them.
* **Recycling & Recovery:** Routing non reusable materials to certified industrial recyclers when direct reuse is not viable.

***

## 4. Key Implemented Features
* **Zero Friction 1 Click Role Switcher:** Switch seamlessly between **Discover & Claim (Receiver)**, **List Surplus + AI Triage (Provider)**, and **OS Vision & Ledger** with no login wall.
* **End to End Claim & 4 Digit Handover PIN Verification:** Receivers reserve urgent batches, receive a unique 4 digit pickup PIN, and verify physical handover to update live sustainability metrics and copy ESG handover receipts.
* **Dual Mode AI Surplus Triage Advisor:** Built in instant triage calculates meals saved, CO2e prevented, and receiver recommendations out of the box, with optional **Google Gemini 2.5 Flash** generative analysis via browser `sessionStorage` (zero private API keys stored in source control).
* **1 Click Test Scenario Presets:** Instant presets for Bakery Food Rescue, Textile Mill Rolls, and Office Laptops so judges can test provider listing and AI triage in seconds.
* **Interactive B2B Commercial Simulator:** Demonstrates how a 5% commercial resale fee and enterprise SaaS dashboards fund free food donations for charities.

***

## 5. Tech Stack & Folder Structure
* **Frontend & State Persistence:** HTML5, Tailwind CSS, Vanilla JavaScript, Browser `localStorage`
* **AI Intelligence:** Built in deterministic triage engine + optional Google AI Studio (Gemini 2.5 Flash) client side integration
* **Hosting:** GitHub Pages

```text
SurplusSync/
├── index.html      # Complete SurplusSync web application (Food Wedge + Multi Category OS + AI Triage)
└── README.md       # Problem validation, architecture, and judge walkthrough guide
