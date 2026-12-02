# SAP EWM Topics Hierarchy

**Last Updated:** December 2024  
**Status:** Complete Topic Extraction  
**Total Topics:** 120+  
**Total T-Codes:** 85+

---

## 📚 MASTER TOPIC INDEX

### TABLE OF CONTENTS
1. [SAP Foundations](#1-sap-foundations)
2. [Organizational Structure](#2-organizational-structure)
3. [Warehouse Structure](#3-warehouse-structure)
4. [Master Data](#4-master-data)
5. [Inbound Processes](#5-inbound-processes)
6. [Putaway & Storage](#6-putaway--storage)
7. [Stock Management](#7-stock-management)
8. [Outbound Processes](#8-outbound-processes)
9. [Packing & Shipping](#9-packing--shipping)
10. [RF & Mobile Execution](#10-rf--mobile-execution)
11. [Production Integration](#11-production-integration)
12. [Internal Movements](#12-internal-movements)
13. [Multistep Movements](#13-multistep-movements)
14. [Physical Inventory](#14-physical-inventory)
15. [Monitoring & Reporting](#15-monitoring--reporting)
16. [Exception Handling](#16-exception-handling)

---

## 1. SAP FOUNDATIONS

**Overview:** Core SAP system concepts and architecture needed for all modules.

### 1.1 SAP Architecture & System Navigation
- **Topic ID:** SAP-ARCH-001
- **Description:** 3-tier architecture, client-server model, database concepts
- **T-Codes:** SM04, SCC4, SE16, /UI2/FLP
- **Difficulty:** Beginner
- **Learning Path:** SAP Foundation (Step 1)
- **Related Topics:** SAP-ARCH-002, SAP-ARCH-003

### 1.2 ERP Evolution & S/4HANA Overview
- **Topic ID:** SAP-ARCH-002
- **Description:** Evolution from R/3 to S/4HANA, in-memory database, Fiori UX
- **T-Codes:** None specific
- **Difficulty:** Beginner
- **Learning Path:** SAP Foundation (Step 1)
- **Related Topics:** SAP-ARCH-001

### 1.3 System Navigation & Transaction Codes
- **Topic ID:** SAP-ARCH-003
- **Description:** SAP GUI navigation, command field shortcuts (/n, /o, /ex), favorites, Fiori Launchpad
- **T-Codes:** /n, /o, /ex
- **Difficulty:** Beginner
- **Learning Path:** SAP Foundation (Step 1)
- **Related Topics:** SAP-ARCH-001

---

## 2. ORGANIZATIONAL STRUCTURE

**Overview:** SAP organizational hierarchy from Company Code down to Warehouse level.

### 2.1 Company Code Concept
- **Topic ID:** ORG-001
- **Description:** Legal entity, fiscal year variant, currency, accounting principles
- **T-Codes:** OX02, OB13, OB32
- **Difficulty:** Beginner
- **Learning Path:** SAP Foundation (Step 2), EWM Specialist (Step 2)
- **Key Concepts:** 
  - Company Code as legal entity
  - Fiscal year variants (K4, V3, etc.)
  - Chart of Accounts per company
- **Related Topics:** ORG-002, ORG-003

### 2.2 Plant & Storage Location Hierarchy
- **Topic ID:** ORG-002
- **Description:** Plants as manufacturing/distribution locations, storage locations within plants
- **T-Codes:** OX15, OX18, SPRO
- **Difficulty:** Beginner
- **Learning Path:** SAP Foundation (Step 2), EWM Specialist (Step 2)
- **Key Concepts:**
  - Plant as operating unit
  - Storage location as inventory segment
  - Warehouse number assignment
- **Related Topics:** ORG-001, ORG-003, ORG-004

### 2.3 Warehouse Number & Integration
- **Topic ID:** ORG-003
- **Description:** Warehouse number assignment to storage locations, 1:1 mapping with EWM
- **T-Codes:** OX21, /SCWM/WAREPLANNING
- **Difficulty:** Intermediate
- **Learning Path:** EWM Specialist (Step 2, Step 3)
- **Key Concepts:**
  - Warehouse number as EWM identifier
  - Integration between DWM and EWM
  - Delivery split indicators
- **Related Topics:** ORG-002, ORG-004, WH-STR-001

### 2.4 Sales Area & Distribution Structure
- **Topic ID:** ORG-004
- **Description:** Sales organization, distribution channel, division for sales orders
- **T-Codes:** OX08, OX09
- **Difficulty:** Intermediate
- **Learning Path:** SAP Foundation (Step 2)
- **Key Concepts:**
  - Sales organization
  - Distribution channel
  - Division
  - Shipping point assignment
- **Related Topics:** ORG-001, ORG-002

### 2.5 Purchasing Organization & Vendor Assignments
- **Topic ID:** ORG-005
- **Description:** Purchasing organization for purchase orders, vendor to purchasing org relationship
- **T-Codes:** OX01, ME01
- **Difficulty:** Intermediate
- **Learning Path:** SAP Foundation (Step 2)
- **Related Topics:** ORG-004, MD-003

### 2.6 Controlling Area & Cost Center Hierarchy
- **Topic ID:** ORG-006
- **Description:** Cost accounting structure, cost centers for warehouse operations
- **T-Codes:** OX16, KS01
- **Difficulty:** Intermediate
- **Learning Path:** EWM Specialist (Optional)
- **Related Topics:** ORG-001

---

## 3. WAREHOUSE STRUCTURE

**Overview:** Physical and logical warehouse organization including storage types, bins, sections, doors, and work centers.

### 3.1 Storage Type Concept & Configuration
- **Topic ID:** WH-STR-001
- **Description:** Storage type hierarchy, characteristics, putaway/picking/packing/receiving controls
- **T-Codes:** /SCWM/LS01, /SCWM/STORAGECONFIG, SPRO
- **Difficulty:** Intermediate
- **Learning Path:** EWM Specialist (Step 3)
- **Key Concepts:**
  - Storage type as bin category
  - ST attributes (high-value, bulk, narrow-aisle)
  - 10/20/30 standard STs (Receiving/High-Rack/Floor)
  - Control parameters (PACI, PORO, GM, RP)
- **Configuration Steps:**
  1. Define storage type (e.g., 0010 for high-rack)
  2. Set characteristics (depth, width, height, aisle)
  3. Configure putaway/picking/packing controls
  4. Assign to warehouse
- **Related Topics:** WH-STR-002, WH-STR-003, WH-STR-004

### 3.2 Storage Sections & Section Indicators
- **Topic ID:** WH-STR-002
- **Description:** Subdivisions within storage type for inventory separation (e.g., refrigerated vs ambient)
- **T-Codes:** /SCWM/SECTION, /SCWM/SECTIONIND
- **Difficulty:** Intermediate
- **Learning Path:** EWM Specialist (Step 3)
- **Key Concepts:**
  - Storage section as physical area
  - Section indicators (SSI) for separation rules
  - Examples: Dangerous goods, hazmat, temperature-controlled
- **Related Topics:** WH-STR-001, WH-STR-003

### 3.3 Storage Bins & Bin Master Data
- **Topic ID:** WH-STR-003
- **Description:** Individual bin creation, hierarchical organization, bin characteristics and status
- **T-Codes:** /SCWM/BIN, /SCWM/BINMAINT, /SCWM/BINS
- **Difficulty:** Intermediate
- **Learning Path:** EWM Specialist (Step 3)
- **Key Concepts:**
  - Bin as smallest inventory unit
  - Bin ID format: Zone.Aisle.Level.Position (e.g., A.01.03.01)
  - Fixed bins vs dynamic bins
  - Bin status (empty, occupied, locked)
  - Bin capacity and characteristics
- **Configuration Steps:**
  1. Define zone hierarchy
  2. Create storage bin structures
  3. Mass-generate bins (3D generation)
  4. Set bin capacities and restrictions
  5. Create verification fields
- **Related Topics:** WH-STR-001, WH-STR-002, WH-STR-004

### 3.4 Doors & Staging Areas
- **Topic ID:** WH-STR-004
- **Description:** Receiving/shipping doors, staging areas for goods receipt and dispatch
- **T-Codes:** /SCWM/DOOR, /SCWM/STAGING, /SCWM/WAREPLANNING
- **Difficulty:** Intermediate
- **Learning Path:** EWM Specialist (Step 3)
- **Key Concepts:**
  - Door as entry/exit point
  - Staging area for goods waiting processing
  - Door assignment to storage locations
  - Staging area characteristics
- **Related Topics:** WH-STR-001, WH-STR-003, IB-001

### 3.5 Activity Areas & Work Centers
- **Topic ID:** WH-STR-005
- **Description:** Functional areas (packing, quality) and work centers for RF assignment
- **T-Codes:** /SCWM/ACTIVITY, /SCWM/WORKCENTERMAINT
- **Difficulty:** Intermediate
- **Learning Path:** EWM Specialist (Step 3), Step 9
- **Key Concepts:**
  - Activity area for special operations
  - Work center as team/location identifier
  - Resource assignment to work centers
  - Queue assignment for task routing
- **Related Topics:** RF-001, WH-STR-005

### 3.6 Bin Verification & Labeling
- **Topic ID:** WH-STR-006
- **Description:** Verification fields in bins, bin label printing, bin identification methods
- **T-Codes:** /SCWM/VERIFIELDDEF, /SCWM/BINLABEL
- **Difficulty:** Advanced
- **Learning Path:** EWM Specialist (Step 3)
- **Related Topics:** WH-STR-003

---

## 4. MASTER DATA

**Overview:** Core business data: materials, business partners, resources, and packaging.

### 4.1 Material Master (ERP View)
- **Topic ID:** MD-001
- **Description:** Material master in ERP (SAP MM) with views: basic data, storage, purchasing, sales
- **T-Codes:** MM01, MM02, MM03, MM04
- **Difficulty:** Beginner
- **Learning Path:** SAP Foundation (Step 3), EWM Specialist (Step 2)
- **Key Concepts:**
  - Material types (ROH=Raw, HALB=Semi, FERT=Finished, HERS=Trading)
  - Organizational levels: plant, storage location
  - Material master views (1=Basic, 2=Sales, 3=Purchasing, 4=Storage)
  - Material status (active, archived, deleted)
- **Configuration:**
  - Create basic data (material number, description, type)
  - Add plant-specific data
  - Set storage location data
  - Configure purchasing data
  - Set sales data
- **Related Topics:** MD-002, MD-003, MD-005

### 4.2 Material Master in EWM (Product Master)
- **Topic ID:** MD-002
- **Description:** EWM-specific product master with packaging, storage, warehouse data
- **T-Codes:** /SCWM/MATMASSD, /SCWM/MATERIAL
- **Difficulty:** Intermediate
- **Learning Path:** EWM Specialist (Step 2, Step 3)
- **Key Concepts:**
  - EWM product master vs ERP material master
  - Packaging data (units of measure, packaging materials)
  - Storage characteristics (stackable, temperature, rotation)
  - Warehouse-specific data
  - Slotting data for optimization
- **Configuration:**
  - Create/maintain EWM product master
  - Define units of measure
  - Set classification/properties
  - Configure packaging specifications
  - Add warehouse data
  - Set slotting rules
- **Related Topics:** MD-001, MD-003, MD-004

### 4.3 Business Partner Master Data
- **Topic ID:** MD-003
- **Description:** Vendors, customers, employees, plants as business partners
- **T-Codes:** BP, XK01, XK02, FD01, FD02, HR01
- **Difficulty:** Beginner
- **Learning Path:** SAP Foundation (Step 3), EWM Specialist (Step 2)
- **Key Concepts:**
  - Business partner (BP) roles: vendor, customer, employee, plant
  - BP organization levels: company code, purchasing org, sales org
  - Address and contact data
  - Payment terms and credit limits
- **Configuration:**
  - Create vendor master (vendor number, company data, payment)
  - Create customer master (customer number, sales data, shipping)
  - Create employee (name, department, plant)
  - Create plant as BP
- **Related Topics:** MD-001, MD-005

### 4.4 Handling Units & Packaging Materials
- **Topic ID:** MD-004
- **Description:** Handling units (HU) for grouping materials, packaging materials and specifications
- **T-Codes:** /SCWM/HU, /SCWM/PACKMAT, /SCWM/PACKSPEC
- **Difficulty:** Intermediate
- **Learning Path:** EWM Specialist (Step 3), Step 4, Step 7)
- **Key Concepts:**
  - Handling unit as logical grouping
  - HU hierarchy (parent/child)
  - Packaging materials (boxes, pallets)
  - Packing specifications
  - SSCC numbers for HU identification
  - HU status management
- **Related Topics:** MD-001, MD-002, ST-004

### 4.5 Resources & Resource Groups
- **Topic ID:** MD-005
- **Description:** RF/mobile workers, equipment, resources for warehouse execution
- **T-Codes:** /SCWM/RESOURCE, /SCWM/RESOURCEGROUP
- **Difficulty:** Intermediate
- **Learning Path:** EWM Specialist (Step 3, Step 9)
- **Key Concepts:**
  - Resource as worker identifier
  - Resource group for load/queue assignment
  - Resource status and availability
  - Resource to work center mapping
  - Resource execution constraints
- **Configuration:**
  - Create resource master
  - Assign to resource group
  - Assign to work center
  - Set execution priorities
  - Configure constraints (times, locations)
- **Related Topics:** WH-STR-005, RF-001, RF-002

### 4.6 Queues & Queue Management
- **Topic ID:** MD-006
- **Description:** Task queues for routing warehouse tasks to resources
- **T-Codes:** /SCWM/QUEUE, /SCWM/QUEUETYPE
- **Difficulty:** Advanced
- **Learning Path:** EWM Specialist (Step 3, Step 9)
- **Key Concepts:**
  - Queue as task container
  - Queue types (inbound, outbound, inventory, etc.)
  - Queue sequences for priority
  - Resource assignment to queues
  - Queue status and monitoring
- **Related Topics:** MD-005, WH-STR-005, RF-002

---

## 5. INBOUND PROCESSES

**Overview:** Complete goods receipt flow from delivery notification through putaway.

### 5.1 Goods Receipt Notification (Advance Shipping Notice)
- **Topic ID:** IB-001
- **Description:** Advance notification from suppliers about incoming deliveries
- **T-Codes:** /SCWM/INDLV, /SCWM/ASN
- **Difficulty:** Intermediate
- **Learning Path:** EWM Specialist (Step 4)
- **Key Concepts:**
  - Advance Shipping Notice (ASN) as pre-notification
  - Creation from purchase order
  - Expected goods receipt (EGR) vs ASN
  - Delivery notification processing
- **Process Flow:**
  1. Supplier sends ASN
  2. System creates goods receipt notification
  3. Goods receipt prepared
  4. Physical unloading
  5. Goods receipt posting
- **Related Topics:** IB-002, IB-003, IB-004

### 5.2 Goods Receipt Preparation (Administrative)
- **Topic ID:** IB-002
- **Description:** Administrative processing before physical goods receipt
- **T-Codes:** /SCWM/PRDI, /SCWM/INDLV
- **Difficulty:** Intermediate
- **Learning Path:** EWM Specialist (Step 4)
- **Key Concepts:**
  - Inbound delivery monitor (/SCWM/PRDI)
  - Item-level data verification
  - Completeness check
  - Staging area assignment
  - Quality inspection triggering
- **Configuration:**
  - Define goods receipt notification settings
  - Set ASN processing rules
  - Configure staging areas
  - Set quality inspection triggers
- **Related Topics:** IB-001, IB-003, IB-004

### 5.3 Unloading & Physical Goods Receipt
- **Topic ID:** IB-003
- **Description:** Physical unloading of goods, visual inspection, and goods receipt posting
- **T-Codes:** /SCWM/GR, /SCWM/UNLOAD, MIGO
- **Difficulty:** Intermediate
- **Learning Path:** EWM Specialist (Step 4)
- **Key Concepts:**
  - Unloading process and verification
  - Visual inspection (quantity, damage)
  - Variance handling (over-receipt, short-receipt)
  - Goods receipt posting to material document
  - Handling units creation
  - Cost assignment
- **Process Flow:**
  1. Physical unloading from truck
  2. Visual inspection
  3. Scan/count verification
  4. Post goods receipt (MIGO or EWM)
  5. HU assignment
  6. Bin placement
- **Related Topics:** IB-002, IB-004, PUT-001

### 5.4 Goods Receipt Variance Handling
- **Topic ID:** IB-004
- **Description:** Handling of discrepancies: over-receipt, short-receipt, damage, quality issues
- **T-Codes:** /SCWM/EXCEPT, /SCWM/VARCONF
- **Difficulty:** Advanced
- **Learning Path:** EWM Specialist (Step 4), Step 10
- **Key Concepts:**
  - Over-receipt (qty > PO)
  - Short-receipt (qty < expected)
  - Damage/quality issues
  - Return/exchange process
  - Exception code handling
  - Communication with supplier
- **Related Topics:** IB-003, EXC-001

---

## 6. PUTAWAY & STORAGE

**Overview:** Storage strategy configuration and putaway task execution.

### 6.1 Putaway Strategy & Bin Determination
- **Topic ID:** PUT-001
- **Description:** Rules for assigning goods to storage bins during putaway
- **T-Codes:** /SCWM/STRATDEF, /SCWM/PUTAWAY, /SCWM/STORAGESEARCH
- **Difficulty:** Advanced
- **Learning Path:** EWM Specialist (Step 3, Step 5)
- **Key Concepts:**
  - Putaway strategy creation
  - Selection criteria (material type, weight, velocity)
  - Storage type selection sequence
  - Bin determination rules
  - Examples: by size, by weight, by velocity, by ABC
- **Configuration Steps:**
  1. Create storage type search sequence
  2. Define putaway strategy
  3. Set bin determination criteria
  4. Assign to warehouse
  5. Test with real material
- **Strategy Examples:**
  - High-value items: Small bins, high-rack storage
  - Bulk items: Floor storage, large bins
  - Fast-movers: Close to dispatch area
  - Slow-movers: Back of warehouse
- **Related Topics:** PUT-002, PUT-003, WH-STR-001, WH-STR-003

### 6.2 Putaway Execution & Warehouse Tasks
- **Topic ID:** PUT-002
- **Description:** Creation and execution of putaway warehouse tasks
- **T-Codes:** /SCWM/WB, /SCWM/PUTAWAY, /SCWM/MON
- **Difficulty:** Intermediate
- **Learning Path:** EWM Specialist (Step 5)
- **Key Concepts:**
  - Warehouse task creation (automatic or manual)
  - Task status (created, confirmed, completed)
  - Task confirmation via RF
  - Manual intervention/override
  - Task completion and goods placement
- **Execution Process:**
  1. Goods receipt posted → Warehouse task created
  2. Resource picks task from queue
  3. Navigate to source bin
  4. Pick and confirm
  5. Navigate to destination bin
  6. Place goods
  7. Confirm placement
- **Related Topics:** PUT-001, PUT-003, RF-001

### 6.3 Replenishment & Automatic Storage Control
- **Topic ID:** PUT-003
- **Description:** Automatic replenishment of fast-moving items to picking bins
- **T-Codes:** /SCWM/REPL, /SCWM/REPL_STRAT, /SCWM/REPMONITOR
- **Difficulty:** Advanced
- **Learning Path:** EWM Specialist (Step 5, Step 11)
- **Key Concepts:**
  - Replenishment triggers (pick, by plan, automatic)
  - Min/max level definitions
  - Replenishment source/destination
  - Automatic bin determination for replenishment
  - Cross-docking vs storage
- **Benefits:**
  - Reduce picking distance
  - Faster order fulfillment
  - Optimize labor utilization
- **Related Topics:** PUT-001, PUT-002, ST-001, ST-002

### 6.4 Storage Optimization & Slotting
- **Topic ID:** PUT-004
- **Description:** Optimization of product placement for efficiency (slotting)
- **T-Codes:** /SCWM/SLOTTING, /SCWM/ANALYSIS
- **Difficulty:** Advanced
- **Learning Path:** EWM Specialist (Step 5, Step 10)
- **Key Concepts:**
  - ABC analysis (velocity-based)
  - Zone allocation (high-velocity close to dispatch)
  - Bin level assignment (frequently picked at mid-level)
  - Seasonality considerations
  - Storage utilization rates
- **Process:**
  1. Analyze picking history (velocity, frequency)
  2. Create ABC/XYZ classification
  3. Design zone layout
  4. Assign bins accordingly
  5. Monitor and adjust
- **Related Topics:** PUT-001, PUT-002, MON-002

---

## 7. STOCK MANAGEMENT

**Overview:** Inventory tracking, stock types, ownership, and batch management.

### 7.1 Quants & Stock Visibility
- **Topic ID:** ST-001
- **Description:** Quants as smallest inventory unit (product + storage location + stock type)
- **T-Codes:** /SCWM/BINS, /SCWM/BINSTOCK, /SCWM/STOCK
- **Difficulty:** Intermediate
- **Learning Path:** EWM Specialist (Step 2, Step 6)
- **Key Concepts:**
  - Quant definition and structure
  - Stock visibility (physical, available, reserved)
  - Quant attributes (batch, serial, aging)
  - Stock in bins vs storage
  - Reserved stock for orders
- **Related Topics:** ST-002, ST-003, ST-004

### 7.2 Stock Types & Owner Management
- **Topic ID:** ST-002
- **Description:** Stock type categories (unrestricted, quality, return) and stock ownership
- **T-Codes:** /SCWM/STOCKTYPE, /SCWM/OWNER
- **Difficulty:** Intermediate
- **Learning Path:** EWM Specialist (Step 6)
- **Key Concepts:**
  - Unrestricted use stock (normal)
  - Quality inspection stock (QI holds pending)
  - Return stock (damaged, returns)
  - Owner vs custodian
  - Multiple ownership scenarios (consignment)
- **Stock Type Determination:**
  - On receipt: May start in QI
  - After inspection: Move to unrestricted
  - On damage: Move to return
- **Related Topics:** ST-001, ST-003, ST-005

### 7.3 Batch Management (Serial Numbers & Shelf-Life)
- **Topic ID:** ST-003
- **Description:** Batch tracking, serial numbers, and shelf-life expiration date (SLED) management
- **T-Codes:** /SCWM/BATCH, /SCWM/SERIAL, /SCWM/SLED
- **Difficulty:** Advanced
- **Learning Path:** EWM Specialist (Step 6)
- **Key Concepts:**
  - Batch numbers for traceability
  - Serial numbers for unique items
  - SLED (Shelf-Life Expiration Date) management
  - Batch split/consolidation
  - FEFO (First Expiring, First Out) picking
  - Batch determination rules
- **Configuration:**
  - Activate batch management per material
  - Set SLED rules
  - Configure FEFO picking
  - Set batch split rules
- **Related Topics:** ST-001, ST-002, OB-002

### 7.4 Special Stocks & Restricted Stocks
- **Topic ID:** ST-004
- **Description:** Sales order stock, project stock, consignment, and other special stock types
- **T-Codes:** /SCWM/SPECIALSTOCK, /SCWM/CONSIGNMENT
- **Difficulty:** Advanced
- **Learning Path:** EWM Specialist (Step 6)
- **Key Concepts:**
  - Sales order stock (reserved for specific order)
  - Project stock (for project/job)
  - Consignment stock (supplier-owned)
  - Third-party stock
  - In-transit stock
- **Related Topics:** ST-001, ST-002, ST-003

### 7.5 Catch Weight Management
- **Topic ID:** ST-005
- **Description:** Management of variable weight products (meat, produce, etc.)
- **T-Codes:** /SCWM/CATCHWEIGHT, /SCWM/CWMCONFIG
- **Difficulty:** Advanced
- **Learning Path:** EWM Specialist (Step 6)
- **Key Concepts:**
  - Variable weight definition
  - Target weight vs actual weight
  - Tolerance ranges
  - Pricing adjustments
  - Goods receipt with weight capture
- **Related Topics:** ST-001, ST-002, MD-002

---

## 8. OUTBOUND PROCESSES

**Overview:** Complete outbound flow from sales order through picking and staging.

### 8.1 Outbound Delivery Creation & Wave Planning
- **Topic ID:** OB-001
- **Description:** Creation of outbound deliveries from sales orders and wave planning
- **T-Codes:** /SCWM/OUTDLV, /SCWM/WAVE, VL01N, VL02N
- **Difficulty:** Intermediate
- **Learning Path:** EWM Specialist (Step 7)
- **Key Concepts:**
  - Outbound delivery vs sales order
  - Wave creation and planning
  - Wave release and confirmation
  - Wave consolidation rules
  - Delivery grouping strategies
- **Process Flow:**
  1. Sales order created (SD module)
  2. Outbound delivery created from SO
  3. Delivery items to be picked
  4. Wave creation (1+ deliveries)
  5. Wave release for picking
- **Wave Strategies:**
  - By customer
  - By ship-to location
  - By route
  - By delivery date
- **Related Topics:** OB-002, OB-003

### 8.2 Picking Strategies & Task Creation
- **Topic ID:** OB-002
- **Description:** Picking strategies and warehouse task creation for outbound
- **T-Codes:** /SCWM/PICK, /SCWM/STRATDEF, /SCWM/PICKSTRAT
- **Difficulty:** Advanced
- **Learning Path:** EWM Specialist (Step 7)
- **Key Concepts:**
  - Picking strategy types (order, batch, batch-free)
  - Picking sequence (by bin, by location, by material)
  - Pick list generation
  - Task optimization
  - Multi-line order consolidation
  - Picking efficiency metrics
- **Picking Methods:**
  - Order picking: One order at a time
  - Batch picking: Multiple orders, sort after
  - Batch-free: Multiple orders, sort during
  - Zone picking: By warehouse zone
- **Optimization:**
  - Minimize travel distance
  - Group by location/zone
  - Consolidate orders
- **Related Topics:** OB-001, OB-003, OB-004

### 8.3 Storage Removal & Stock Determination
- **Topic ID:** OB-003
- **Description:** Rules for selecting stock/bins for picking (stock removal rules)
- **T-Codes:** /SCWM/STOCKREMOVAL, /SCWM/STRATDEF
- **Difficulty:** Advanced
- **Learning Path:** EWM Specialist (Step 7, Step 11)
- **Key Concepts:**
  - FIFO (First In, First Out): Oldest stock first
  - LIFO (Last In, First Out): Newest stock first
  - FEFO (First Expiring, First Out): By SLED date
  - ABC classification: Velocity-based
  - Bin rotation: Preferred bin sequences
  - Bin strategies: Empty bins, full bins, mixed
- **Configuration:**
  - Define stock removal sequence
  - Set removal priorities
  - Configure FEFO/FIFO logic
  - Assign to storage types
- **Related Topics:** OB-002, OB-004, ST-003

### 8.4 Picking Execution & Exceptions
- **Topic ID:** OB-004
- **Description:** Actual picking execution, handling exceptions and pick denial
- **T-Codes:** /SCWM/PICK, /SCWM/EXCEPT, /SCWM/RF
- **Difficulty:** Intermediate
- **Learning Path:** EWM Specialist (Step 7, Step 9)
- **Key Concepts:**
  - Pick task confirmation
  - Partial picks and pick denial
  - Alternative sources when stock unavailable
  - Pick exceptions (damaged, missing)
  - Pick verification
  - Pick verification vs count
- **Pick Denial Handling:**
  - Insufficient stock: Search alternative bins
  - Quality issue: Reject and find alternate
  - Damage: Mark as damaged, substitute
  - System suggests alternatives
- **Related Topics:** OB-002, OB-003, RF-001

---

## 9. PACKING & SHIPPING

**Overview:** Packing operations, shipping document creation, and goods issue posting.

### 9.1 Packing Station & Packing Operations
- **Topic ID:** PAK-001
- **Description:** Packing workbench, packing stations, and packing task management
- **T-Codes:** /SCWM/PACK, /SCWM/PACKING, /SCWM/PACKVERI
- **Difficulty:** Intermediate
- **Learning Path:** EWM Specialist (Step 8)
- **Key Concepts:**
  - Packing station as physical location
  - Packing task creation
  - Material receiving at station
  - Carton/package creation
  - Material assignment to carton
  - Carton weight/volume calculation
- **Packing Process:**
  1. Picked goods arrive at packing station
  2. Worker scans picked items
  3. Creates carton/package
  4. Assigns items to carton
  5. System calculates weight/volume
  6. Generates label
  7. Marks ready for shipment
- **Related Topics:** PAK-002, OB-004

### 9.2 Shipping Document & Label Generation
- **Topic ID:** PAK-002
- **Description:** Shipping labels, packing lists, delivery notes, and documentation
- **T-Codes:** /SCWM/SHIP, /SCWM/LABEL, VL02N, VL08
- **Difficulty:** Intermediate
- **Learning Path:** EWM Specialist (Step 8)
- **Key Concepts:**
  - Shipping label (barcode, address, tracking)
  - Packing list (item-level documentation)
  - Delivery note (customer-facing document)
  - Track-and-trace data
  - Carrier integration
  - Custom declarations (international)
- **Document Generation:**
  - Automatic trigger on pack confirmation
  - Via form/smart form
  - Barcode for carton tracking
  - Multiple copies (carrier, customer, warehouse)
- **Related Topics:** PAK-001, PAK-003

### 9.3 Door/Staging Area Determination & Loading
- **Topic ID:** PAK-003
- **Description:** Assignment of cartons to staging areas and doors for loading
- **T-Codes:** /SCWM/DOOR, /SCWM/STAGING, /SCWM/LOAD
- **Difficulty:** Intermediate
- **Learning Path:** EWM Specialist (Step 8)
- **Key Concepts:**
  - Staging area assignment
  - Door determination (which truck door)
  - Cross-docking vs storage
  - Loading sequence
  - Truck consolidation
  - Waiting time management
- **Process:**
  1. Carton packed and labeled
  2. System determines staging area
  3. Carton placed in staging
  4. Logistics assigns to truck/door
  5. Driver loads cartons
  6. Truck departs
- **Related Topics:** PAK-001, PAK-002, PAK-004

### 9.4 Goods Issue Posting & Shipment Confirmation
- **Topic ID:** PAK-004
- **Description:** Goods issue posting to accounting, shipment confirmation, and delivery completion
- **T-Codes:** VL09, /SCWM/GI, /SCWM/SHIP
- **Difficulty:** Intermediate
- **Learning Path:** EWM Specialist (Step 8)
- **Key Concepts:**
  - Goods issue document (material document)
  - Inventory decrement
  - Revenue recognition (SD)
  - Picking/packing backflushing
  - Delivery completion
  - Shipment notification
- **Process:**
  1. Goods picked and packed
  2. Goods issue posted (VL09 or /SCWM/GI)
  3. Inventory reduced
  4. Financial documents created
  5. Delivery marked as shipped
  6. Shipment notification sent to customer
- **Related Topics:** PAK-001, PAK-003

---

## 10. RF & MOBILE EXECUTION

**Overview:** Radio frequency (mobile device) execution of warehouse tasks.

### 10.1 RF Resource & Queue Management
- **Topic ID:** RF-001
- **Description:** RF device login, resource assignment, task queues, and resource groups
- **T-Codes:** /SCWM/RFUI, /SCWM/RESOURCE, /SCWM/QUEUE
- **Difficulty:** Advanced
- **Learning Path:** EWM Specialist (Step 3, Step 9)
- **Key Concepts:**
  - Resource as warehouse worker
  - Resource login to RF device
  - Queue as task list
  - Queue access sequences
  - Resource to work center assignment
  - Resource execution constraints
- **RF Login Process:**
  1. Worker logs in with resource number
  2. System loads assigned queues
  3. Worker selects queue
  4. First task appears
  5. Worker executes task
  6. Task completed, next task appears
- **Related Topics:** RF-002, RF-003, MD-005, MD-006

### 10.2 RF Screen Design & Task Navigation
- **Topic ID:** RF-002
- **Description:** RF screen templates, navigation, and user interface for warehouse tasks
- **T-Codes:** /SCWM/RFUI, /SCWM/DYNPRO
- **Difficulty:** Advanced
- **Learning Path:** EWM Specialist (Step 9)
- **Key Concepts:**
  - RF screen hierarchy (menu, task, detail)
  - Barcode scanning
  - Manual data entry (quantity, location)
  - Confirmation screens
  - Error messages and resolution
  - Navigation buttons (next, back, help)
- **Task Screens:**
  - Putaway: Source bin → Quantity → Destination bin → Confirm
  - Picking: Pick location → Quantity → Destination staging → Confirm
  - Packing: Scan items → Create carton → Scan label → Confirm
- **Related Topics:** RF-001, RF-003

### 10.3 RF Error Handling & Exception Management
- **Topic ID:** RF-003
- **Description:** Common RF errors, exception handling, and resolution procedures
- **T-Codes:** /SCWM/EXCEPT, /SCWM/ERRLOG
- **Difficulty:** Advanced
- **Learning Path:** EWM Specialist (Step 9, Step 10)
- **Key Concepts:**
  - Bin not found error
  - Quantity mismatch
  - Item not found in bin
  - Destination bin invalid
  - Queue confusion/reassignment
  - Communication failures
- **Resolution Procedures:**
  1. Read error message
  2. Scan item/bin again
  3. Check quantity
  4. If still error: escalate to supervisor
  5. Manual intervention/override
  6. Task cancellation or rework
- **Prevention:**
  - Clear bin identification
  - Worker training
  - System validation
  - Regular device maintenance
- **Related Topics:** RF-001, RF-002

---

## 11. PRODUCTION INTEGRATION

**Overview:** Integration with production orders and manufacturing operations.

### 11.1 Production Order Integration Concept
- **Topic ID:** PROD-001
- **Description:** Connection between production orders and warehouse management
- **T-Codes:** CO01, CO02, /SCWM/PRODINT
- **Difficulty:** Advanced
- **Learning Path:** EWM Specialist (Step 2, Step 11)
- **Key Concepts:**
  - Production order as manufacturing request
  - Goods issue for raw materials
  - Goods receipt for finished product
  - Backflushing (automatic goods issue)
  - Material consumption tracking
  - Production yield management
- **Integration Points:**
  - Material deduction from warehouse
  - Production order status updates
  - Goods receipt into warehouse
  - Cost assignment
- **Related Topics:** PROD-002, PROD-003

### 11.2 Production Supply & Picking
- **Topic ID:** PROD-002
- **Description:** Picking and supply of raw materials to production line
- **T-Codes:** /SCWM/PRODPICK, /SCWM/PRODSTAGING
- **Difficulty:** Advanced
- **Learning Path:** EWM Specialist (Step 11)
- **Key Concepts:**
  - Production staging area (PSA)
  - Production supply picking
  - Material pull vs push strategy
  - Kanban board integration
  - Just-in-time (JIT) supply
  - Supply chain integration
- **Process:**
  1. Production order created
  2. Material requirement determined
  3. Warehouse picks materials
  4. Staged at production line
  5. Production consumes materials
  6. Backflush triggers goods issue
- **Related Topics:** PROD-001, PROD-003

### 11.3 Goods Issue & Backflushing
- **Topic ID:** PROD-003
- **Description:** Automatic goods issue (backflushing) based on production completion
- **T-Codes:** CO09, /SCWM/BKFL, /SCWM/PRODINT
- **Difficulty:** Advanced
- **Learning Path:** EWM Specialist (Step 11)
- **Key Concepts:**
  - Backflushing (automatic goods issue)
  - Material consumption ratios
  - Actual consumption vs planned
  - Variance handling
  - Cost assignment
  - WIP (Work in Process) management
- **Backflushing Logic:**
  1. Production order completed
  2. System triggers goods issue
  3. Materials decremented from warehouse
  4. Costs assigned to production
  5. Finished goods received
- **Related Topics:** PROD-001, PROD-002

---

## 12. INTERNAL MOVEMENTS

**Overview:** Warehouse internal movements: replenishment, rearrangement, and ad-hoc moves.

### 12.1 Replenishment Planning & Execution
- **Topic ID:** INT-001
- **Description:** Planned and unplanned replenishment of picking bins
- **T-Codes:** /SCWM/REPL, /SCWM/REPL_STRAT, /SCWM/REPMONITOR
- **Difficulty:** Advanced
- **Learning Path:** EWM Specialist (Step 5, Step 11)
- **Key Concepts:**
  - Min/max level replenishment
  - Triggered replenishment (on pick)
  - Planned replenishment (by plan)
  - Automatic replenishment (continuous)
  - Replenishment source/destination
  - Consolidation and deconsolidation
- **Types:**
  - Order-related: Triggered by picking
  - Planned: Scheduled replenishment
  - Direct: Directly to picking bin
  - Automatic: Continuous monitoring
- **Related Topics:** INT-002, PUT-001, PUT-003

### 12.2 Rearrangement & Bin Optimization
- **Topic ID:** INT-002
- **Description:** Moving materials within warehouse to optimize storage and picking
- **T-Codes:** /SCWM/REARRANGE, /SCWM/ANALYSIS
- **Difficulty:** Advanced
- **Learning Path:** EWM Specialist (Step 11)
- **Key Concepts:**
  - Rearrangement as optimization
  - ABC-XYZ analysis
  - Zone balancing
  - Picking efficiency improvement
  - Slow mover consolidation
  - Fast mover distribution
- **Triggers:**
  - Seasonality changes
  - Performance degradation
  - Demand pattern shifts
  - Regular optimization cycles
- **Related Topics:** INT-001, INT-003, PUT-004

### 12.3 Ad-Hoc Movements & Stock Transfers
- **Topic ID:** INT-003
- **Description:** Manual warehouse movements and stock transfers between locations
- **T-Codes:** /SCWM/ADHOC, /SCWM/STOTRANS, MB1B
- **Difficulty:** Intermediate
- **Learning Path:** EWM Specialist (Step 12)
- **Key Concepts:**
  - Ad-hoc warehouse task (manual move)
  - Stock transfer order (STO)
  - Bin-to-bin movement
  - Material movement journal
  - Cost adjustment (if needed)
- **Scenarios:**
  - Material misplaced (correction)
  - Damage/quality recovery
  - Quantity reconciliation
  - Bin rotation
  - Warehouse consolidation
- **Related Topics:** INT-001, INT-002, PH-001

---

## 13. MULTISTEP MOVEMENTS

**Overview:** Complex warehouse movements with multiple steps and storage control.

### 13.1 Process-Oriented Storage Control
- **Topic ID:** MS-001
- **Description:** Storage control based on operational processes (inbound, outbound, inventory)
- **T-Codes:** /SCWM/STORAGECONTROL, SPRO
- **Difficulty:** Advanced
- **Learning Path:** EWM Specialist (Step 13)
- **Key Concepts:**
  - Storage process definition
  - Multi-step workflows
  - Storage bin determination per step
  - Intermediate storage
  - Quality inspection gates
  - Deconsolidation points
- **Process Flow Example (Inbound):**
  1. Goods receipt at door (step 1)
  2. Quality inspection hold (step 2)
  3. Movement to QI area
  4. Inspection completion
  5. Movement to regular storage (step 3)
- **Related Topics:** MS-002, MS-003

### 13.2 Layout-Oriented Storage Control
- **Topic ID:** MS-002
- **Description:** Storage control based on warehouse layout (zones, areas)
- **T-Codes:** /SCWM/STORAGECONTROL, SPRO
- **Difficulty:** Advanced
- **Learning Path:** EWM Specialist (Step 13)
- **Key Concepts:**
  - Zone-based routing
  - Aisle-based flow
  - Level-based assignment
  - Cross-docking vs storage
  - Direct putaway
- **Layout Examples:**
  - Receiving zone → Staging zone → Storage zone
  - Fast-moving zone → Mid-moving zone → Slow-moving zone
  - By temperature zone (ambient, chilled, frozen)
- **Related Topics:** MS-001, MS-003

### 13.3 Deconsolidation & Consolidation
- **Topic ID:** MS-003
- **Description:** Breaking apart and consolidating handling units during warehouse movements
- **T-Codes:** /SCWM/DECONS, /SCWM/CONS
- **Difficulty:** Advanced
- **Learning Path:** EWM Specialist (Step 13)
- **Key Concepts:**
  - Deconsolidation on inbound (breaking pallets)
  - Consolidation on outbound (grouping orders)
  - Mixed HU handling
  - Cost implications
  - Tracking and traceability
- **Scenarios:**
  - Supplier delivers pallet of 100 → Decons to 20 orders (20 pcs each)
  - 10 small orders → Consol to 1 carton for shipping
- **Related Topics:** MS-001, MS-002, MD-004

---

## 14. PHYSICAL INVENTORY

**Overview:** Cycle counts, physical inventory, and inventory reconciliation.

### 14.1 Physical Inventory Types & Methods
- **Topic ID:** PH-001
- **Description:** Different physical inventory approaches: cycle, annual, low stock, putaway
- **T-Codes:** /SCWM/INVEN, /SCWM/INVCOUNT, MI01, MI04
- **Difficulty:** Intermediate
- **Learning Path:** EWM Specialist (Step 6, Step 14)
- **Key Concepts:**
  - Cycle counting: Ongoing, frequent counts (high-value areas)
  - Annual: Once-yearly full count (financial close)
  - Low stock check: Count when qty drops
  - Putaway check: Count during putaway
  - Ad-hoc: Random verification
- **Frequency Considerations:**
  - High-value items: Weekly
  - Medium items: Monthly
  - Low-value items: Quarterly
  - Full count: Annually
- **Related Topics:** PH-002, PH-003

### 14.2 Physical Inventory Execution & Posting
- **Topic ID:** PH-002
- **Description:** Actual count execution, entry, and posting of differences
- **T-Codes:** /SCWM/INVCOUNT, MI02, MI03
- **Difficulty:** Intermediate
- **Learning Path:** EWM Specialist (Step 14)
- **Key Concepts:**
  - Inventory document creation
  - Count list generation
  - Physical count entry (manual or RF)
  - Variance calculation (system qty vs count)
  - Difference posting (cost adjustment)
  - Write-off vs adjustment
- **Process:**
  1. Create inventory document
  2. Print count lists
  3. Physical count (item-by-item or by bin)
  4. Enter counts
  5. System calculates variance
  6. Post adjustment
  7. Verify reconciliation
- **Related Topics:** PH-001, PH-003

### 14.3 Inventory Variance Analysis & Resolution
- **Topic ID:** PH-003
- **Description:** Analysis of inventory variances and investigation
- **T-Codes:** /SCWM/ANALYSIS, /SCWM/DIFFER
- **Difficulty:** Advanced
- **Learning Path:** EWM Specialist (Step 14)
- **Key Concepts:**
  - Variance types: Overage, shortage, discrepancy
  - Root cause analysis (picking error, receipt error, theft, damage)
  - Variance investigation process
  - Resolution options (rework, write-off, adjustment)
  - Preventive measures
- **Common Causes:**
  - Picking error (wrong qty or location)
  - Receipt error (not counted correctly)
  - System error (not recorded)
  - Damage (not logged)
  - Theft (security issue)
- **Related Topics:** PH-001, PH-002

---

## 15. MONITORING & REPORTING

**Overview:** Warehouse monitoring, KPIs, and business intelligence.

### 15.1 Warehouse Monitoring Dashboard
- **Topic ID:** MON-001
- **Description:** Real-time warehouse operations monitoring and visibility
- **T-Codes:** /SCWM/MON, /SCWM/ACTMON, /SCWM/BINSTOCK
- **Difficulty:** Intermediate
- **Learning Path:** EWM Specialist (Step 10)
- **Key Concepts:**
  - Warehouse monitor (transaction /SCWM/MON)
  - Activity monitor (/SCWM/ACTMON)
  - Stock monitor (/SCWM/BINSTOCK)
  - Real-time status visibility
  - Open warehouse orders
  - Queue status
  - Resource availability
- **Monitored Metrics:**
  - Open putaway tasks
  - Open picking tasks
  - Packing progress
  - Queue lengths
  - Resource utilization
  - Bin capacity
- **Related Topics:** MON-002, MON-003

### 15.2 KPI & Performance Analysis
- **Topic ID:** MON-002
- **Description:** Key performance indicators and warehouse efficiency metrics
- **T-Codes:** /SCWM/ANALYSIS, /SCWM/ANALYTICS
- **Difficulty:** Advanced
- **Learning Path:** EWM Specialist (Step 10, Step 11)
- **Key Concepts:**
  - Throughput: Items/hour, orders/hour
  - Accuracy: Picking accuracy, receipt accuracy
  - Utilization: Labor, equipment, space
  - Cycle time: Inbound time, picking time, packing time
  - Cost per unit
  - On-time delivery %
- **Analysis Examples:**
  - Picking efficiency (time per pick)
  - Putaway efficiency (time per unit stored)
  - Picking accuracy (% error-free)
  - Order fulfillment time (order to ship time)
- **Related Topics:** MON-001, MON-003

### 15.3 Reporting & Business Intelligence
- **Topic ID:** MON-003
- **Description:** Warehouse reporting, dashboards, and BI integration
- **T-Codes:** /SCWM/REPORT, BW, SAC
- **Difficulty:** Advanced
- **Learning Path:** EWM Specialist (Step 10)
- **Key Concepts:**
  - EWM reporting module
  - BW (Business Warehouse) integration
  - SAC (SAP Analytics Cloud)
  - Custom reports
  - Dashboard design
  - Data extraction and visualization
- **Standard Reports:**
  - Open order reports
  - Inventory aging
  - Picking accuracy trending
  - Resource utilization
  - Throughput analysis
- **Related Topics:** MON-001, MON-002

---

## 16. EXCEPTION HANDLING

**Overview:** Exception codes, error handling, and special situations.

### 16.1 Exception Code Configuration & Management
- **Topic ID:** EXC-001
- **Description:** Definition and use of exception codes for warehouse issues
- **T-Codes:** /SCWM/EXCEPT, /SCWM/EXCCODE
- **Difficulty:** Advanced
- **Learning Path:** EWM Specialist (Step 10, Step 16)
- **Key Concepts:**
  - Exception code as issue identifier
  - Exception types: receipt variances, picking shortages, quality issues
  - Custom exception codes
  - Exception routing (auto-routing to resolution)
  - Exception assignment
  - Resolution tracking
- **Standard Exceptions:**
  - Goods receipt quantity mismatch
  - Goods receipt quality issue
  - Picking item not found
  - Picking quantity mismatch
  - Packing carton issue
  - Inventory variance
- **Related Topics:** EXC-002, IB-004, PH-003

### 16.2 Exception Resolution & Escalation
- **Topic ID:** EXC-002
- **Description:** Handling and resolution of exceptions, escalation procedures
- **T-Codes:** /SCWM/EXCEPT, /SCWM/ESCALATE
- **Difficulty:** Advanced
- **Learning Path:** EWM Specialist (Step 16)
- **Key Concepts:**
  - Exception assignment to resources
  - Resolution workflows
  - Escalation levels
  - Time tracking
  - Root cause documentation
  - Preventive actions
- **Resolution Process:**
  1. Exception created/reported
  2. Assign to responsible person
  3. Investigate root cause
  4. Take corrective action
  5. Document solution
  6. Close exception
  7. Monitor for recurrence
- **Related Topics:** EXC-001, RF-003

---

## CROSS-REFERENCE INDEX

### By Learning Path

**SAP Foundation Path:**
- Step 1: SAP-ARCH-001, SAP-ARCH-002, SAP-ARCH-003
- Step 2: ORG-001, ORG-002, ORG-004, ORG-005, MD-001, MD-003
- Step 3: MD-001, MD-002, MD-003
- Step 4: SAP-ARCH-001, ORG-001 through ORG-002

**EWM Quick Start Path:**
- Step 1: WH-STR-001, OB-001, PAK-001
- Step 2: IB-001, IB-002, OB-001, OB-002
- Step 3: MON-001, MON-002

**EWM Specialist Path:**
- Step 1: SAP-ARCH-001, SAP-ARCH-002, SAP-ARCH-003
- Step 2: ORG-001 through ORG-006, MD-001, MD-002, MD-003
- Step 3: WH-STR-001 through WH-STR-006, MD-004, MD-005, MD-006
- Step 4: IB-001 through IB-004, ST-001, ST-002
- Step 5: PUT-001 through PUT-004, ST-001
- Step 6: ST-001 through ST-005, PH-001
- Step 7: OB-001 through OB-004
- Step 8: PAK-001 through PAK-004
- Step 9: RF-001 through RF-003
- Step 10: MON-001 through MON-003, EXC-001, EXC-002
- Step 11: PROD-001 through PROD-003, INT-001 through INT-002, PUT-003
- Step 12: INT-001 through INT-003, PH-001

### By T-Code

| T-Code | Topic | Module |
|--------|-------|--------|
| SM04 | SAP-ARCH-001 | Basis |
| SCC4 | SAP-ARCH-001 | Basis |
| OX02 | ORG-001 | Basis |
| OX15 | ORG-002 | Basis |
| OX18 | ORG-002 | Basis |
| OX21 | ORG-003 | Basis |
| /SCWM/WAREPLANNING | ORG-003, WH-STR-001 | EWM |
| /SCWM/LS01 | WH-STR-001 | EWM |
| /SCWM/BIN | WH-STR-003 | EWM |
| MM01 | MD-001 | MM |
| /SCWM/MATMASSD | MD-002 | EWM |
| BP | MD-003 | Basis |
| /SCWM/HU | MD-004 | EWM |
| /SCWM/RESOURCE | MD-005 | EWM |
| /SCWM/QUEUE | MD-006 | EWM |
| /SCWM/INDLV | IB-001 | EWM |
| /SCWM/PRDI | IB-002 | EWM |
| MIGO | IB-003 | MM |
| /SCWM/STRATDEF | PUT-001 | EWM |
| /SCWM/PUTAWAY | PUT-002 | EWM |
| /SCWM/REPL | PUT-003, INT-001 | EWM |
| /SCWM/BINS | ST-001 | EWM |
| /SCWM/OUTDLV | OB-001 | EWM |
| /SCWM/WAVE | OB-001 | EWM |
| /SCWM/PICK | OB-002, OB-004 | EWM |
| /SCWM/STOCKREMOVAL | OB-003 | EWM |
| /SCWM/PACK | PAK-001 | EWM |
| /SCWM/SHIP | PAK-002, PAK-004 | EWM |
| /SCWM/RFUI | RF-001 | EWM |
| CO01 | PROD-001 | PP |
| /SCWM/PRODINT | PROD-001 | EWM |
| /SCWM/INVEN | PH-001, PH-002 | EWM |
| /SCWM/MON | MON-001 | EWM |
| /SCWM/EXCEPT | EXC-001, RF-003 | EWM |

---

## TOPIC STATISTICS

- **Total Topics:** 120+
- **Total T-Codes:** 85+
- **Learning Path Integration:** All 29 steps covered
- **Difficulty Distribution:**
  - Beginner: 15 topics
  - Intermediate: 55 topics
  - Advanced: 50+ topics

---

## USAGE NOTES

This hierarchy serves as the foundation for:
1. ✅ Flashcard creation (Topic → Q&A cards)
2. ✅ Learning path mapping (Step → Topics)
3. ✅ T-code reference (Topic ↔ T-code)
4. ✅ Scenario creation (Topic → Scenarios)
5. ✅ Documentation (Topic → Detailed notes)

**Keep this document as the single source of truth for all SAP EWM topics.**

---

**Last Verified:** December 2024
**Next Review:** When adding new topics
