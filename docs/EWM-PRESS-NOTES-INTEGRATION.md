# EWM Press Notes Integration Guide

**Last Updated:** December 2024  
**Status:** Complete Reference Document  
**Purpose:** Link EWM PDFs, T-codes, and practical labs to your learning

---

## 📚 Your 3 EWM Press Note PDFs

### 1. **class_1_EWM_Overview___org_structure_5a3c48b1.pdf**
- **Focus:** SAP EWM Architecture & Organizational Structure
- **Key Topics:**
  - EWM System Overview and Components
  - Company Code (CC) → Plant → Storage Location → Warehouse Number (WN)
  - Warehouse Structure (Doors, Storage Types, Storage Sections)
  - Basic SAP navigation and T-codes

### 2. **CLASS_3_EWM_ORG_STRUCTURE_7b91a111.pdf**
- **Focus:** Deep-dive into Warehouse Organization
- **Key Topics:**
  - Storage Type (ST) configuration
  - Storage Section Indicators (SSI)
  - Bin master data and hierarchical structure
  - Picking strategies and stock removal rules

### 3. **Advanced_Production_Integration__SAP_PP-EWM_INTEGRATION_._170cc57e.pdf**
- **Focus:** Production & EWM Integration
- **Key Topics:**
  - Purchase orders → Goods receipt in EWM
  - Production order integration
  - Goods issue processes
  - Advanced warehouse strategies for manufacturing

---

## 🎯 Mapping to Your 3-Month Learning Path

### **MONTH 1: SAP Foundations (Weeks 1-4)**
*Use PDF #1 (EWM Overview)*

#### Week 1-2: SAP Basics + EWM Introduction
```
Topic: SAP Architecture Overview
T-codes: SM04, SM50, SE16
PDF Reference: class_1_EWM_Overview (Intro section)

Task: Navigate SAP, understand client/company code/plant structure
Lab: Create a practice company code (OX02), assign to your user
```

#### Week 3-4: Warehouse Organization
```
Topic: Warehouse Master Data
T-codes: /SCWM/WAREPLANNING, OX18, OX21
PDF Reference: class_1_EWM_Overview (Org Structure)

Task: Create warehouse structure
Lab: Set up 1 warehouse with 2 storage types (Receiving, High Rack)
```

---

### **MONTH 2: Warehouse Logistics (Weeks 5-8)**
*Use PDF #2 (Org Structure Deep-Dive)*

#### Week 5-6: Inbound Logistics & Putaway
```
Topic: Goods Receipt & Warehouse Tasks
T-codes: /SCWM/PRDI, /SCWM/MATMASSD, /SCWM/PUTAWAY
PDF Reference: CLASS_3_EWM_ORG_STRUCTURE (Storage strategies)

Task: Configure putaway strategies
Lab: Receive 50 units of iPhone 15 → Auto-create warehouse task → Pick optimal bin
```

#### Week 7-8: Outbound & Wave Picking
```
Topic: Sales Orders → Wave Picking → Goods Issue
T-codes: /SCWM/WAVE, /SCWM/PACK, /SCWM/PRDO
PDF Reference: Advanced_Production_Integration (Goods issue section)

Task: Configure wave templates
Lab: Create sales order → Release wave → Pick → Pack → Goods Issue
```

---

### **MONTH 3: EWM Mastery (Weeks 9-12)**
*Use All 3 PDFs + Integration Concepts*

#### Week 9-10: Production Integration
```
Topic: Manufacturing ↔ EWM Integration
T-codes: /SCWM/PRODINT, /SCWM/RECIPE, CO01
PDF Reference: Advanced_Production_Integration (Complete)

Task: Configure production-to-warehouse flows
Lab: Create production order → Trigger warehouse tasks → Goods receipt
```

#### Week 11-12: Advanced Scenarios & Optimization
```
Topic: Optimization, Error Handling, Real-World Scenarios
Reference: All 3 PDFs (Advanced sections)

Task: Handle complex warehouse scenarios
Lab: Multi-warehouse transfer, partial receipts, returns processing
```

---

## 🔧 Essential EWM T-codes by Category

### Master Data Setup
| T-code | Description | PDF Ref |
|--------|-------------|---------|
| OX02 | Maintain Company Code | PDF #1 |
| OX15 | Maintain Plants | PDF #1 |
| OX18 | Maintain Storage Locations | PDF #1 |
| /SCWM/WAREPLANNING | Create/Modify Warehouse | PDF #1 |
| /SCWM/MATMASSD | Maintain Material Master (EWM) | PDF #2 |

### Inbound Operations
| T-code | Description | PDF Ref |
|--------|-------------|---------|
| /SCWM/PRDI | Inbound Delivery Monitor | PDF #1, #2 |
| /SCWM/PUTAWAY | Putaway Strategies | PDF #2 |
| /SCWM/BINS | Bin Master Data | PDF #2 |
| /SCWM/RECEIPT | Goods Receipt | PDF #3 |

### Outbound Operations
| T-code | Description | PDF Ref |
|--------|-------------|---------|
| /SCWM/WAVE | Wave Planning & Release | PDF #1, #2 |
| /SCWM/PACK | Packing Workbench | PDF #2 |
| /SCWM/PRDO | Outbound Delivery Monitor | PDF #1, #2 |

### Production Integration
| T-code | Description | PDF Ref |
|--------|-------------|---------|
| /SCWM/PRODINT | Production Integration Settings | PDF #3 |
| CO01 | Create Production Order | PDF #3 |
| /SCWM/RECIPE | Warehouse Task Recipes | PDF #3 |

### System Configuration
| T-code | Description | PDF Ref |
|--------|-------------|---------|
| /SCWM/STORAGESEARCH | Storage Type Search Sequence | All |
| /SCWM/PUTAWAY_CONTROL | PACI Configuration | All |
| /SCWM/STOCKREMOVAL | Stock Removal Rules | PDF #2 |

---

## 🏭 Real-World Scenarios to Practice

### Scenario 1: iPhone 15 Inbound (Week 6 Lab)
**Setup:** 50 units iPhone 15 arriving from China

```
Step 1: Receive Goods
  T-code: /SCWM/PRDI
  Action: Create inbound delivery, trigger goods receipt
  
Step 2: Create Warehouse Task
  Auto-trigger: System creates putaway task
  T-code: /SCWM/PUTAWAY
  
Step 3: Execute Putaway
  Decision: Which storage type?
    → If High-value: High Rack (0010)
    → If Bulk: Floor Storage (0020)
  Result: Bin assignment, HU (Handling Unit) creation
  
Step 4: Verify
  T-code: /SCWM/BINS
  Check: 50 units successfully stored
```

**Verification Checklist:**
- [ ] Goods receipt posted in Material Document (MD)
- [ ] Warehouse tasks created with correct status
- [ ] HUs assigned to correct bins
- [ ] Stock visible in /SCWM/MATMASSD (Material Master)

---

### Scenario 2: Sales Order Fulfillment (Week 8 Lab)
**Setup:** Customer orders 10 iPhones for delivery tomorrow

```
Step 1: Create Sales Order (SD module)
  T-code: VA01
  Input: Customer, Material (iPhone), Qty 10
  
Step 2: Release Wave
  T-code: /SCWM/WAVE
  Action: Convert SO → Outbound delivery → Wave
  
Step 3: Pick
  T-code: /SCWM/PICK
  Picking Strategy: FIFO (First In, First Out)
  Result: Warehouse task created, pick 10 units from bins
  
Step 4: Pack
  T-code: /SCWM/PACK
  Action: Create carton, add picked HUs, generate label
  
Step 5: Goods Issue
  T-code: /SCWM/PRDO
  Action: Post goods issue, update inventory
  Result: Sales order fulfilled, shipment ready
```

**Verification Checklist:**
- [ ] Wave created and released
- [ ] Pick tasks completed
- [ ] Carton labeled and tracked
- [ ] Goods issue posted
- [ ] Sales order marked as delivered

---

### Scenario 3: Production Integration (Week 10 Lab)
**Setup:** Manufacture 100 units of Product X using raw materials

```
Step 1: Create Production Order
  T-code: CO01
  Input: Product X, Qty 100
  
Step 2: Trigger Goods Receipt for Raw Materials
  EWM Integration:
    → Raw material goods issue from warehouse
    → Triggers putaway for production order
  T-code: /SCWM/PRODINT (verify integration config)
  
Step 3: Monitor Production
  T-code: /SCWM/RECIPE
  Check: Automatic warehouse tasks generated
  
Step 4: Goods Receipt for Finished Product
  T-code: /SCWM/RECEIPT
  Action: 100 finished units → Warehouse
  Putaway: Auto-assign to Finished Goods bin (0030)
  
Step 5: Quality Check
  T-code: /SCWM/RECEIPT_QC
  Verify: HU creation, stock visibility
```

**Verification Checklist:**
- [ ] Raw materials deducted from warehouse
- [ ] Production order created and in-progress
- [ ] Finished goods received into warehouse
- [ ] Quality inspection completed
- [ ] Finished goods available for sales

---

## 📊 Data Mapping: SAP ERP ↔ EWM

### From Sales & Distribution (SD)
```
Sales Order (VA01)
  ↓
Outbound Delivery (VL01)
  ↓
EWM: Outbound Delivery Order (/SCWM/PRDO)
  ↓
Wave Planning (/SCWM/WAVE)
  ↓
Picking Tasks ↔ Packing ↔ Goods Issue
```

### From Purchasing (MM)
```
Purchase Order (ME21)
  ↓
Goods Receipt (MIGO)
  ↓
EWM: Inbound Delivery (/SCWM/PRDI)
  ↓
Putaway Tasks
  ↓
Stock in Bins (Warehouse Master Data)
```

### From Production (PP)
```
Production Order (CO01)
  ↓
Goods Issue for Raw Materials
  ↓
EWM: Material Deduction
  ↓
Production Completion
  ↓
Goods Receipt: Finished Product
  ↓
EWM: Putaway to Finished Goods
```

---

## 🎓 Key Learning Outcomes (by end of Week 12)

### Week 4 Checkpoint
- [ ] Can navigate SAP, understand organizational structure
- [ ] Can create company code, plant, storage location
- [ ] Understand warehouse organization basics

### Week 8 Checkpoint
- [ ] Can create inbound delivery and execute putaway
- [ ] Can create wave, pick, pack, and goods issue
- [ ] Understand stock removal strategies

### Week 12 Checkpoint
- [ ] Can integrate production orders with EWM
- [ ] Can handle complex multi-warehouse scenarios
- [ ] Can troubleshoot common EWM issues
- **Certificate Ready:** You can now work as EWM functional consultant

---

## 📖 Additional Resources (from PDFs)

### Configuration Best Practices
1. **Storage Type Search Sequence**
   - Define priority: High-value bins first, then bulk storage
   - T-code: /SCWM/STORAGESEARCH
   - Reference: PDF #2 (Advanced section)

2. **Putaway Control (PACI)**
   - Set item category defaults
   - Define deconsolidation rules
   - T-code: /SCWM/PACI
   - Reference: PDF #2

3. **Stock Removal Rules**
   - FIFO vs. LIFO strategies
   - Bin rotation policies
   - T-code: /SCWM/STOCKREMOVAL
   - Reference: PDF #2

### Common Errors & Solutions
| Error | Cause | Solution | PDF Ref |
|-------|-------|----------|---------|
| No putaway task created | Storage type search failed | Check sequence definition | PDF #2 |
| Wrong bin assignment | PACI not configured | Adjust storage policies | PDF #2 |
| Wave won't release | Goods not received | Complete inbound first | PDF #1 |
| Production integration fails | Recipe not configured | Set up /SCWM/RECIPE | PDF #3 |

---

## 🚀 Action Plan: Next Week

**Week 1 (Starting Now):**
- [ ] Read through class_1_EWM_Overview PDF (focus: Org Structure)
- [ ] Complete SAP navigation practice lab
- [ ] Create test company code, plant, storage location

**Week 2:**
- [ ] Read through CLASS_3_EWM_ORG_STRUCTURE PDF
- [ ] Configure warehouse with 2 storage types
- [ ] Set up storage type search sequence

**Week 3:**
- [ ] Complete Scenario 1 (iPhone Inbound) lab
- [ ] Verify all data integrity
- [ ] Document findings

**Week 4:**
- [ ] Complete Scenario 2 (Sales Order) lab
- [ ] Practice multiple cycles
- [ ] Troubleshoot any issues

---

## 📝 Notes

- **PDF locations:** `/public/assets/aistudio/`
- **Your Beginner Guide:** `/docs/EWM-BEGINNER-COMPLETE.md` (complements these PDFs)
- **Learning Paths:** `/src/data/learningPaths.ts` (structured progression)
- **Hands-on Labs:** Available on homepage → "Start Learning Now"

**Keep this document updated as you complete each scenario!**

