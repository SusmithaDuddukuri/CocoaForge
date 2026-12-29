# CocoaForge — Chocolate Factory Management System

Modern web application for running a chocolate factory with **working sidebar navigation**, Sign In / Sign Out, Customers and Delivery dashboards.

## Fixed in this build
- Sidebar navigation now works reliably (hash + direct click handlers)
- Router is properly initialized after login
- All page action buttons work (Reorder, Run Batch, Ship, Assign Driver, etc.)

## Features
- **Sign In / Sign Up / Sign Out** with session persistence
- **Dashboard** – KPIs, production chart, activity, line status
- **Production** – lines, OEE, Start/Pause actions
- **Inventory** – stock levels + Reorder buttons
- **Recipes** – formulations + Run Batch
- **Quality Control** – inspections + Approve
- **Orders** – filter + status actions (Start / Ship / Complete)
- **Customers** – accounts, tiers, contacts (NEW)
- **Delivery** – shipments, drivers, assign/dispatch/deliver (NEW)
- **Employees** – roster
- **Settings** – theme + sign out
- Export CSV, dark mode, toasts, mobile sidebar

## Demo credentials
| Email | Password | Role |
|-------|----------|------|
| admin@cocoaforge.com | chocolate123 | Administrator |
| operator@cocoaforge.com | cocoa2024 | Operator |
| quality@cocoaforge.com | quality99 | Quality Lead |
| delivery@cocoaforge.com | deliver99 | Delivery |

## How to run
1. Unzip
2. Open `index.html` in Chrome / Firefox / Edge / Safari

All sidebar links and buttons work without a build step.

### Add factory performance dashboard data

Summarize production, quality, inventory, and factory performance indicators.

- Module: `feature-modules/cocoaforge50/factory-performance-dashboard-data.js`
- Export: `FactoryPerformanceDashboardData`
- Includes record creation, lookup, updates, deletion, filtering, and summary operations.
