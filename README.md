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

### Add waste material register

Record manufacturing waste quantities, categories, and disposal information.

- Module: `feature-modules/cocoaforge50/waste-material-register.js`
- Export: `WasteMaterialRegister`
### Add incoming material inspector

Track incoming ingredient inspections, accepted quantities, and rejection reasons.

- Module: `feature-modules/cocoaforge50/incoming-material-inspector.js`
- Export: `IncomingMaterialInspector`
### Add purchase order approval

Record purchase order approval requests and decision history.

- Module: `feature-modules/cocoaforge50/purchase-order-approval.js`
- Export: `PurchaseOrderApproval`
### Add supplier quality scorecard

Track supplier quality performance using delivery and inspection records.

- Module: `feature-modules/cocoaforge50/supplier-quality-scorecard.js`
- Export: `SupplierQualityScorecard`
### Add supplier contract register

Maintain supplier contract details, validity periods, and renewal status.

- Module: `feature-modules/cocoaforge50/supplier-contract-register.js`
- Export: `SupplierContractRegister`
### Add raw material reorder planner

Manage raw material reorder thresholds and replenishment planning.

- Module: `feature-modules/cocoaforge50/raw-material-reorder-planner.js`
- Export: `RawMaterialReorderPlanner`
### Add stock rotation controller

Organize inventory rotation using product expiry and receiving dates.

- Module: `feature-modules/cocoaforge50/stock-rotation-controller.js`
- Export: `StockRotationController`
### Add warehouse bin allocation

Assign product batches to warehouse bins and track storage allocation.

- Module: `feature-modules/cocoaforge50/warehouse-bin-allocation.js`
- Export: `WarehouseBinAllocation`
### Add finished goods warehouse

Manage finished chocolate product storage locations and stock records.

- Module: `feature-modules/cocoaforge50/finished-goods-warehouse.js`
- Export: `FinishedGoodsWarehouse`
### Add batch expiry calculator

Calculate batch expiry dates using production and shelf-life information.

- Module: `feature-modules/cocoaforge50/batch-expiry-calculator.js`
- Export: `BatchExpiryCalculator`
### Add packaging material inventory

Track wrappers, boxes, labels, and other packaging material stock.

- Module: `feature-modules/cocoaforge50/packaging-material-inventory.js`
- Export: `PackagingMaterialInventory`
### Add packaging design catalogue

Maintain packaging designs, product associations, and revision information.

- Module: `feature-modules/cocoaforge50/packaging-design-catalogue.js`
- Export: `PackagingDesignCatalogue`
### Add factory energy monitor

Track energy consumption observations across factory equipment and production areas.

- Module: `feature-modules/cocoaforge50/factory-energy-monitor.js`
- Export: `FactoryEnergyMonitor`
### Add packaging line quality check

Record packaging inspections and identify packaging defects.

- Module: `feature-modules/cocoaforge50/packaging-line-quality-check.js`
- Export: `PackagingLineQualityCheck`
### Add machine downtime register

Record production equipment downtime, causes, and restoration status.

- Module: `feature-modules/cocoaforge50/machine-downtime-register.js`
- Export: `MachineDowntimeRegister`
### Add machine maintenance planner

Schedule factory equipment maintenance and track maintenance completion.

- Module: `feature-modules/cocoaforge50/machine-maintenance-planner.js`
- Export: `MachineMaintenancePlanner`
### Add production shift handover

Record shift handover notes, pending work, and operational issues.

- Module: `feature-modules/cocoaforge50/production-shift-handover.js`
- Export: `ProductionShiftHandover`
### Add production capacity planner

Calculate planned production capacity and compare it with factory demand.

- Module: `feature-modules/cocoaforge50/production-capacity-planner.js`
- Export: `ProductionCapacityPlanner`
### Add production line scheduler

Schedule chocolate manufacturing jobs across available production lines.

- Module: `feature-modules/cocoaforge50/production-line-scheduler.js`
- Export: `ProductionLineScheduler`
### Add mould cleaning register

Record mould cleaning schedules, completion status, and inspection results.

- Module: `feature-modules/cocoaforge50/mould-cleaning-register.js`
- Export: `MouldCleaningRegister`
### Add mould inventory manager

Manage chocolate mould inventory, availability, and condition records.

- Module: `feature-modules/cocoaforge50/mould-inventory-manager.js`
- Export: `MouldInventoryManager`
### Add conching process tracker

Track conching batches, process duration, and operational observations.

- Module: `feature-modules/cocoaforge50/conching-process-tracker.js`
- Export: `ConchingProcessTracker`
### Add chocolate tempering monitor

Record tempering stages, temperature observations, and batch status.

- Module: `feature-modules/cocoaforge50/chocolate-tempering-monitor.js`
- Export: `ChocolateTemperingMonitor`
### Add nutrition label generator

Organize nutritional values and generate structured nutrition label records.

- Module: `feature-modules/cocoaforge50/nutrition-label-generator.js`
- Export: `NutritionLabelGenerator`
### Add ingredient allergen register

Track allergens associated with chocolate ingredients and product formulations.

- Module: `feature-modules/cocoaforge50/ingredient-allergen-register.js`
- Export: `IngredientAllergenRegister`
### Add ingredient substitution rules

Manage approved ingredient substitutions and recipe compatibility conditions.

- Module: `feature-modules/cocoaforge50/ingredient-substitution-rules.js`
- Export: `IngredientSubstitutionRules`
### Add chocolate recipe versioning

Maintain recipe versions, revision notes, and historical formulation changes.

- Module: `feature-modules/cocoaforge50/chocolate-recipe-versioning.js`
- Export: `ChocolateRecipeVersioning`
### Add cocoa blending formulator

Manage cocoa blend recipes and ingredient proportions.

- Module: `feature-modules/cocoaforge50/cocoa-blending-formulator.js`
- Export: `CocoaBlendingFormulator`
### Add roasting batch tracker

Track roasting batches, assigned equipment, and batch processing status.

- Module: `feature-modules/cocoaforge50/roasting-batch-tracker.js`
- Export: `RoastingBatchTracker`
### Add bean roasting profile manager

Maintain roasting profiles with temperature targets and processing parameters.

- Module: `feature-modules/cocoaforge50/bean-roasting-profile-manager.js`
- Export: `BeanRoastingProfileManager`
### Add cocoa moisture analyzer

Record moisture measurements and evaluate cocoa storage readiness.

- Module: `feature-modules/cocoaforge50/cocoa-moisture-analyzer.js`
- Export: `CocoaMoistureAnalyzer`
### Add bean drying scheduler

Schedule drying activities and record drying completion details.

- Module: `feature-modules/cocoaforge50/bean-drying-scheduler.js`
- Export: `BeanDryingScheduler`
### Add bean fermentation monitor

Track cocoa fermentation batches, durations, and process observations.

- Module: `feature-modules/cocoaforge50/bean-fermentation-monitor.js`
- Export: `BeanFermentationMonitor`
### Add cocoa bean quality grader

Record cocoa bean quality assessments, grades, and inspection observations.

- Module: `feature-modules/cocoaforge50/cocoa-bean-quality-grader.js`
- Export: `CocoaBeanQualityGrader`
### Add cocoa bean origin registry

Maintain cocoa bean sourcing origins, farm details, and provenance records.

- Module: `feature-modules/cocoaforge50/cocoa-bean-origin-registry.js`
- Export: `CocoaBeanOriginRegistry`
- Includes record creation, lookup, updates, deletion, filtering, and summary operations.
