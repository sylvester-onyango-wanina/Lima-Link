# 🌱 Lima Link - Agritech Marketplace

Lima Link is a decentralized agricultural marketplace prototype built to connect smallholder farmers in Kenya directly with verified commercial buyers (supermarkets, hotels, cooperatives). The platform bypasses traditional middlemen to ensure fair pricing, integrates cold storage options to reduce post-harvest losses, and features real-time market price tracking.

---

## 🚀 Features

* **Multi-Role Onboarding:** Adaptive user flows for **Farmers**, **Buyers**, and **Platform Admins**.
* **Live Marketplace Grid:** Product filtering by agricultural category (Vegetables, Cereals, Fruits, etc.), maximum price ceilings, and organic-only verification.
* **Integrated Cold Storage:** A functional booking system designed to help farmers lease nearby cooling hubs to mitigate post-harvest decay.
* **Market Price Intelligence:** Live price monitoring tracking day-over-day and week-over-week price shifts across Kenya's 47 counties.
* **Role-Specific Dashboards:** * *Farmer Dashboard:* Wallet analytics (available vs. escrowed funds), current M-Pesa payouts, and live order tracking.
    * *Buyer Dashboard:* Purchase history (Naivas/Carrefour mock profiles) and recurring supply configurations.
* **Escrow-backed Checkout:** M-Pesa simulated payment processing secure transaction drawer.

---

## 🛠️ Architecture & Tech Stack

This application is written as a single-file React component built for high performance and low overhead in rural network conditions.

* **Frontend Library:** React (Hooks: `useState`, `useEffect`, `useRef`)
* **Styling:** Native inline JS styles with performance-optimizing CSS keyframes injected directly via `<style>` blocks for fluid card hover effects and dynamic UI notifications.
* **Data Models:** Completely decoupled static registries containing realistic localized mock data (`PRODUCTS`, `STATS`, `COLD_STORAGE`, `MARKET_PRICES`, `ORDERS`).

---

## 📁 Code Breakdown

The component `lima-link.jsx` contains the core application layout and delegates presentation logic to specialized sub-components:

| Component | Responsibility |
| :--- | :--- |
| `LimaLink` | Core state manager controlling global views, search routing, and cart management state. |
| `OnboardScreen` | Gateway view for role selection (Farmer, Buyer, Admin). |
| `HomeView` | Primary landing grid detailing top statistics, visual category shortcuts, and promotional feature carousels. |
| `ProductCard` | Reusable element reflecting localized product grading, origin county, and instant cart dispatchers. |
| `MarketView` | Main e-commerce panel rendering dynamic category pills and range sliders. |
| `CartDrawer` | Side panel executing platform fee computation ($3\%$) and M-Pesa sandbox triggers. |
| `StorageView` | Interactive booking form tracking cooling facility capacities and rental fee estimators. |
| `PricesView` | Statistical price aggregator displaying upward/downward trade signals backed by a simulated AI prediction. |

---

## ⚙️ Local Setup Instructions

### Prerequisites
Ensure you have [Node.js](https://nodejs.org/) installed on your machine.

### 1. Initialize Your React Application
If you don't have an existing project setup, create one using Vite (recommended for speed) or Create React App:
```bash
npm create vite@latest lima-link-app -- --template react
