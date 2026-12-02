/**
 * Learning Paths Data Structure
 * 
 * This module defines clear, guided learning paths for SAP EWM and related modules.
 * Each path is designed with progression levels, prerequisites, and clear learning objectives.
 */

export type PathLevel = 'beginner' | 'intermediate' | 'advanced' | 'expert';
export type LearningStyle = 'conceptual' | 'hands-on' | 'scenario-based' | 'mixed';

export interface PathStep {
  id: string;
  stepNumber: number;
  title: string;
  description: string;
  learningStyle: LearningStyle;
  estimatedHours: number;
  keyObjectives: string[];
  tCodes?: string[];
  prerequisites?: string[];
  resources: {
    type: 'lesson' | 'lab' | 'quiz' | 'reading' | 'scenario';
    link: string;
    label: string;
  }[];
  successCriteria: string[];
}

export interface LearningPath {
  id: string;
  name: string;
  description: string;
  icon: string;
  level: PathLevel;
  totalHours: number;
  modules: string[]; // SAP modules covered (EWM, MM, FI, etc.)
  prerequisites: string[];
  targetRole: string;
  steps: PathStep[];
  keyOutcomes: string[];
  estimatedCompletionDays: number;
  progressPercentage: number;
  completedSteps: number;
}

export interface PathMilestone {
  id: string;
  stepNumber: number;
  title: string;
  description: string;
  successCriteria: string[];
  capstoneActivity?: {
    type: 'scenario' | 'lab' | 'presentation';
    title: string;
    description: string;
  };
}

/**
 * EWM Specialist Path - Complete warehouse management mastery
 * Duration: 12 weeks
 * Target: Warehouse managers, logistics consultants
 */
export const EWM_SPECIALIST_PATH: LearningPath = {
  id: 'ewm-specialist',
  name: 'EWM Specialist Track',
  description: 'Master SAP Extended Warehouse Management from fundamentals to advanced operations and optimization.',
  icon: 'warehouse_2',
  level: 'advanced',
  totalHours: 80,
  modules: ['EWM', 'MM', 'SD', 'Basis'],
  prerequisites: [],
  targetRole: 'Warehouse Manager, EWM Consultant',
  estimatedCompletionDays: 84,
  progressPercentage: 25,
  completedSteps: 3,
  keyOutcomes: [
    'Configure warehouse structures, storage types, and storage bins',
    'Execute end-to-end inbound, putaway, and goods receipt processes',
    'Manage outbound, picking, packing, and shipping workflows',
    'Monitor warehouse operations, exceptions, and performance metrics',
    'Optimize warehouse strategies using replenishment and cross-docking',
    'Train and support RF/mobile execution on warehouse shop floor',
  ],
  steps: [
    {
      id: 'ewm-step-1',
      stepNumber: 1,
      title: 'SAP Architecture & System Navigation',
      description: 'Build foundational knowledge of SAP S/4HANA, client-server architecture, and system navigation.',
      learningStyle: 'conceptual',
      estimatedHours: 4,
      keyObjectives: [
        'Understand 3-tier SAP architecture and HANA database',
        'Navigate SAP GUI and Fiori Launchpad',
        'Use transaction codes and command field shortcuts',
        'Identify DEV/QAS/PRD landscape and transport management',
      ],
      tCodes: ['SM04', 'SCC4', 'SPRO', '/UI2/FLP'],
      resources: [
        { type: 'lesson', link: '/lessons/sap-architecture', label: 'SAP Architecture 101' },
        { type: 'lesson', link: '/lessons/navigation', label: 'SAP GUI & Fiori Navigation' },
        { type: 'lab', link: '/labs/sandbox-setup', label: 'Sandbox Login & Personalization' },
      ],
      successCriteria: [
        'Log into sandbox system and personalize Launchpad',
        'Execute basic navigation using /n, /o, and favorites',
        'Locate and understand work processes in SM04',
      ],
    },
    {
      id: 'ewm-step-2',
      stepNumber: 2,
      title: 'Enterprise Organization & Master Data',
      description: 'Configure organizational structures (Company Code, Plant, Warehouse) and essential master data.',
      learningStyle: 'mixed',
      estimatedHours: 6,
      keyObjectives: [
        'Understand Company Code, Plant, Storage Location hierarchy',
        'Create and maintain Warehouse Number assignments',
        'Master Material Master (MM01) and Business Partner (BP) creation',
        'Navigate organizational structure via transaction codes',
      ],
      tCodes: ['OX15', 'OX02', 'MM01', 'BP', 'SPRO'],
      prerequisites: ['ewm-step-1'],
      resources: [
        { type: 'lesson', link: '/lessons/org-structure', label: 'Enterprise Structure Fundamentals' },
        { type: 'lab', link: '/labs/mm01-creation', label: 'Create Material Master (MM01)' },
        { type: 'lab', link: '/labs/warehouse-setup', label: 'Configure Warehouse Number' },
        { type: 'quiz', link: '/quizzes/org-structure', label: 'Organization Structure Quiz' },
      ],
      successCriteria: [
        'Create a new Material Master with Warehouse view',
        'Map Warehouse Number to Plant and Storage Location',
        'Explain relationship between Company Code, Plant, and Warehouse',
      ],
    },
    {
      id: 'ewm-step-3',
      stepNumber: 3,
      title: 'Warehouse Structure & Configuration',
      description: 'Design and configure warehouse physical and logical structures.',
      learningStyle: 'hands-on',
      estimatedHours: 8,
      keyObjectives: [
        'Configure Storage Types and Storage Bins',
        'Define Storage Sections and Zones',
        'Set up Picking/Staging/Shipping/Receiving Areas',
        'Understand putaway and picking strategies',
      ],
      tCodes: ['/SCWM/LS01', '/SCWM/LSMAINT', '/SCWM/STRATDEF', 'SPRO'],
      prerequisites: ['ewm-step-2'],
      resources: [
        { type: 'lesson', link: '/lessons/warehouse-structure', label: 'Warehouse Physical Design' },
        { type: 'lab', link: '/labs/storage-type-config', label: 'Configure Storage Type 0010' },
        { type: 'lab', link: '/labs/storage-bins', label: 'Create Storage Bins & Organization' },
        { type: 'scenario', link: '/scenarios/warehouse-design', label: 'Real-World Warehouse Layout' },
      ],
      successCriteria: [
        'Create Storage Type with appropriate characteristic attributes',
        'Create 50+ Storage Bins following a logical structure',
        'Define Putaway Strategy based on material type',
      ],
    },
    {
      id: 'ewm-step-4',
      stepNumber: 4,
      title: 'Inbound Process & Goods Receipt',
      description: 'Execute end-to-end inbound processes from delivery notification to warehouse receipt.',
      learningStyle: 'scenario-based',
      estimatedHours: 8,
      keyObjectives: [
        'Receive and process delivery notifications (INBOUND)',
        'Create and manage staging areas',
        'Execute goods receipt and bin determination',
        'Handle quality inspections and variance management',
      ],
      tCodes: ['/SCWM/INDLV', '/SCWM/PRDI', '/SCWM/HU', 'MIGO', 'MLGN'],
      prerequisites: ['ewm-step-3'],
      resources: [
        { type: 'lesson', link: '/lessons/inbound-process', label: 'Inbound Process Flow' },
        { type: 'lesson', link: '/lessons/handling-units', label: 'Handling Units & HU Management' },
        { type: 'lab', link: '/labs/inbound-execution', label: 'Execute Inbound Process End-to-End' },
        { type: 'scenario', link: '/scenarios/inbound-variance', label: 'Handle Goods Receipt Variance' },
      ],
      successCriteria: [
        'Create Inbound Delivery and confirm receipt',
        'Create Warehouse Tasks for putaway',
        'Handle over-receipt and damage scenarios',
      ],
    },
    {
      id: 'ewm-step-5',
      stepNumber: 5,
      title: 'Putaway & Storage Control',
      description: 'Master putaway strategies, storage bin determination, and inventory placement optimization.',
      learningStyle: 'hands-on',
      estimatedHours: 7,
      keyObjectives: [
        'Understand putaway strategy options (by size, weight, velocity)',
        'Configure storage bin determination rules',
        'Execute manual and automatic putaway',
        'Monitor putaway performance and exceptions',
      ],
      tCodes: ['/SCWM/STRATDEF', '/SCWM/PRDI', '/SCWM/WB', '/SCWM/MON'],
      prerequisites: ['ewm-step-4'],
      resources: [
        { type: 'lesson', link: '/lessons/putaway-strategy', label: 'Putaway Strategies & Bin Determination' },
        { type: 'lab', link: '/labs/putaway-execution', label: 'Execute Putaway Tasks' },
        { type: 'lab', link: '/labs/storage-optimization', label: 'Optimize Storage Utilization' },
      ],
      successCriteria: [
        'Configure putaway strategy for 3 different material types',
        'Execute putaway task from receipt to bin placement',
        'Analyze putaway performance metrics',
      ],
    },
    {
      id: 'ewm-step-6',
      stepNumber: 6,
      title: 'Inventory Management & Stock Visibility',
      description: 'Manage physical inventory, reconciliation, and stock aging strategies.',
      learningStyle: 'mixed',
      estimatedHours: 6,
      keyObjectives: [
        'Perform physical inventory counts and cycle counts',
        'Reconcile physical vs system stock',
        'Manage stock aging and slow movers',
        'Handle inventory variance and adjustments',
      ],
      tCodes: ['/SCWM/INVEN', '/SCWM/INVCOUNT', 'MI01', 'MI04', '/SCWM/BINSTOCK'],
      prerequisites: ['ewm-step-5'],
      resources: [
        { type: 'lesson', link: '/lessons/inventory-mgmt', label: 'Inventory Management Concepts' },
        { type: 'lab', link: '/labs/physical-inventory', label: 'Execute Physical Inventory' },
        { type: 'scenario', link: '/scenarios/inventory-variance', label: 'Resolve Inventory Discrepancies' },
      ],
      successCriteria: [
        'Perform cycle count and reconcile to system',
        'Identify and manage slow-moving stock',
        'Execute inventory adjustment with proper documentation',
      ],
    },
    {
      id: 'ewm-step-7',
      stepNumber: 7,
      title: 'Outbound Process & Picking Strategy',
      description: 'Execute outbound processes from sales orders to picking and shipping.',
      learningStyle: 'scenario-based',
      estimatedHours: 8,
      keyObjectives: [
        'Create outbound deliveries from sales orders',
        'Configure picking strategies (by order, batch, batch-free)',
        'Create and execute picking tasks',
        'Manage staging and staging areas',
      ],
      tCodes: ['/SCWM/OUTDLV', '/SCWM/WAVE', '/SCWM/PICK', 'VL01N', 'VL02N'],
      prerequisites: ['ewm-step-5'],
      resources: [
        { type: 'lesson', link: '/lessons/outbound-process', label: 'Outbound Process Flow' },
        { type: 'lesson', link: '/lessons/wave-management', label: 'Wave Management & Planning' },
        { type: 'lab', link: '/labs/picking-execution', label: 'Execute Picking Tasks' },
        { type: 'scenario', link: '/scenarios/wave-planning', label: 'Wave Planning for Peak Season' },
      ],
      successCriteria: [
        'Create outbound delivery and generate picking tasks',
        'Execute manual and batch picks',
        'Stage goods for shipping',
      ],
    },
    {
      id: 'ewm-step-8',
      stepNumber: 8,
      title: 'Packing & Shipping Operations',
      description: 'Complete packing, staging, and final shipping processes with quality checks.',
      learningStyle: 'hands-on',
      estimatedHours: 6,
      keyObjectives: [
        'Configure packing stations and activities',
        'Execute packing and quality verification',
        'Prepare shipping documents and labels',
        'Post goods issue and shipment confirmation',
      ],
      tCodes: ['/SCWM/SHIP', '/SCWM/PACK', 'VL04', 'VL06i'],
      prerequisites: ['ewm-step-7'],
      resources: [
        { type: 'lesson', link: '/lessons/packing-shipping', label: 'Packing & Shipping Operations' },
        { type: 'lab', link: '/labs/packing-execution', label: 'Pack and Ship Orders' },
        { type: 'scenario', link: '/scenarios/split-shipment', label: 'Handle Split Shipments' },
      ],
      successCriteria: [
        'Execute packing and generate shipping labels',
        'Post goods issue and confirm delivery',
        'Handle split shipments and exceptions',
      ],
    },
    {
      id: 'ewm-step-9',
      stepNumber: 9,
      title: 'RF/Mobile Execution & Warehouse Transactions',
      description: 'Master RF (Radio Frequency) mobile execution and worker-level operations.',
      learningStyle: 'hands-on',
      estimatedHours: 7,
      keyObjectives: [
        'Log on to RF devices and Resource/Resource Group setup',
        'Execute putaway, picking, and packaging on RF screens',
        'Handle RF error messages and exceptions',
        'Monitor RF queue and task execution',
      ],
      tCodes: ['/SCWM/RFUI', '/SCWM/RESOURCE', '/SCWM/QUEUE', '/SCWM/ACTMON'],
      prerequisites: ['ewm-step-4', 'ewm-step-7'],
      resources: [
        { type: 'lesson', link: '/lessons/rf-basics', label: 'RF Basics & Resource Management' },
        { type: 'lab', link: '/labs/rf-simulation', label: 'RF Device Simulation Lab' },
        { type: 'scenario', link: '/scenarios/rf-troubleshooting', label: 'RF Issue Troubleshooting' },
      ],
      successCriteria: [
        'Log on as an RF Resource and execute queue tasks',
        'Complete putaway and picking using RF screens',
        'Navigate RF error messages',
      ],
    },
    {
      id: 'ewm-step-10',
      stepNumber: 10,
      title: 'Warehouse Monitoring & Performance Analytics',
      description: 'Monitor warehouse operations, analyze KPIs, and optimize performance.',
      learningStyle: 'conceptual',
      estimatedHours: 5,
      keyObjectives: [
        'Use warehouse monitoring transactions to track operations',
        'Analyze warehouse orders, tasks, and queue statuses',
        'Understand KPI dashboards and reporting',
        'Identify and resolve operational bottlenecks',
      ],
      tCodes: ['/SCWM/MON', '/SCWM/ACTMON', '/SCWM/BINSTOCK', '/SCWM/BINACT'],
      prerequisites: ['ewm-step-6'],
      resources: [
        { type: 'lesson', link: '/lessons/warehouse-monitoring', label: 'Warehouse Monitoring & KPIs' },
        { type: 'lab', link: '/labs/monitoring-setup', label: 'Set Up Monitoring Dashboard' },
        { type: 'scenario', link: '/scenarios/performance-optimization', label: 'Optimize Warehouse Performance' },
      ],
      successCriteria: [
        'Create monitoring dashboard with key metrics',
        'Identify and resolve open warehouse orders',
        'Analyze picking productivity trends',
      ],
    },
    {
      id: 'ewm-step-11',
      stepNumber: 11,
      title: 'Advanced Strategies: Replenishment & Cross-Docking',
      description: 'Implement advanced warehouse strategies for efficiency and cost optimization.',
      learningStyle: 'scenario-based',
      estimatedHours: 7,
      keyObjectives: [
        'Configure replenishment strategies and rules',
        'Execute cross-docking operations',
        'Manage kit assembly and packaging operations',
        'Optimize inventory turns and reduce holding costs',
      ],
      tCodes: ['/SCWM/REPL_STRAT', '/SCWM/REPL', '/SCWM/XDOCK', 'SPRO'],
      prerequisites: ['ewm-step-10'],
      resources: [
        { type: 'lesson', link: '/lessons/replenishment-strategy', label: 'Replenishment Concepts' },
        { type: 'lesson', link: '/lessons/cross-docking', label: 'Cross-Docking Operations' },
        { type: 'lab', link: '/labs/replenishment-setup', label: 'Configure Replenishment Rules' },
        { type: 'scenario', link: '/scenarios/seasonal-demands', label: 'Manage Seasonal Demand Spikes' },
      ],
      successCriteria: [
        'Configure replenishment for high-velocity items',
        'Execute cross-docking scenario',
        'Measure inventory optimization improvements',
      ],
    },
    {
      id: 'ewm-step-12',
      stepNumber: 12,
      title: 'Capstone: End-to-End Warehouse Scenario',
      description: 'Demonstrate mastery through a comprehensive warehouse operation spanning all processes.',
      learningStyle: 'scenario-based',
      estimatedHours: 9,
      keyObjectives: [
        'Execute complete order-to-delivery cycle',
        'Optimize warehouse strategies for a sample scenario',
        'Monitor operations and troubleshoot exceptions',
        'Present findings and recommendations',
      ],
      tCodes: ['All EWM T-Codes'],
      prerequisites: ['ewm-step-11'],
      resources: [
        { type: 'scenario', link: '/scenarios/capstone', label: 'Capstone Warehouse Scenario' },
        { type: 'lab', link: '/labs/capstone-execution', label: 'Execute & Monitor Capstone' },
      ],
      successCriteria: [
        'Complete order-to-delivery cycle with no manual interventions',
        'Achieve 95%+ picking accuracy and on-time delivery',
        'Present 5+ optimization recommendations with data justification',
      ],
    },
  ],
};

/**
 * Quick Start Path - For learners with existing SAP knowledge
 * Duration: 2-3 weeks
 * Target: SAP professionals new to EWM
 */
export const EWM_QUICK_START_PATH: LearningPath = {
  id: 'ewm-quick-start',
  name: 'EWM Quick Start',
  description: 'Fast-track EWM essentials for SAP professionals with existing S/4HANA knowledge.',
  icon: 'flash_on',
  level: 'intermediate',
  totalHours: 20,
  modules: ['EWM', 'MM'],
  prerequisites: ['Basic SAP knowledge recommended'],
  targetRole: 'SAP User, Logistics Coordinator',
  estimatedCompletionDays: 21,
  progressPercentage: 0,
  completedSteps: 0,
  keyOutcomes: [
    'Understand warehouse structure and organization',
    'Execute inbound goods receipt and putaway',
    'Create and execute picking and shipping',
    'Monitor basic warehouse operations',
  ],
  steps: [
    {
      id: 'quick-step-1',
      stepNumber: 1,
      title: 'EWM Fundamentals (1 day)',
      description: 'High-level overview of EWM structure and core processes.',
      learningStyle: 'conceptual',
      estimatedHours: 3,
      keyObjectives: [
        'Understand warehouse organization and structure',
        'Know key EWM transactions',
        'Grasp basic inbound-outbound flow',
      ],
      resources: [
        { type: 'lesson', link: '/lessons/ewm-overview', label: 'EWM Overview' },
        { type: 'lesson', link: '/lessons/key-tcodes', label: 'Key EWM T-Codes' },
      ],
      successCriteria: [
        'Explain warehouse structure hierarchy',
        'Identify 10 key EWM transactions',
      ],
    },
    {
      id: 'quick-step-2',
      stepNumber: 2,
      title: 'Hands-On: Inbound-to-Outbound (3 days)',
      description: 'Execute a complete goods receipt and delivery cycle.',
      learningStyle: 'hands-on',
      estimatedHours: 8,
      keyObjectives: [
        'Post goods receipt',
        'Execute putaway and picking',
        'Ship delivery',
      ],
      tCodes: ['/SCWM/INDLV', '/SCWM/PRDI', '/SCWM/PICK', '/SCWM/SHIP'],
      prerequisites: ['quick-step-1'],
      resources: [
        { type: 'lab', link: '/labs/quick-inbound', label: 'Inbound Lab (1-2 hours)' },
        { type: 'lab', link: '/labs/quick-outbound', label: 'Outbound Lab (1-2 hours)' },
        { type: 'scenario', link: '/scenarios/quick-cycle', label: 'Complete Cycle Scenario' },
      ],
      successCriteria: [
        'Complete inbound delivery receipt',
        'Execute picking and ship orders',
      ],
    },
    {
      id: 'quick-step-3',
      stepNumber: 3,
      title: 'Monitoring & Next Steps (2 days)',
      description: 'Learn monitoring and identify deeper learning paths.',
      learningStyle: 'conceptual',
      estimatedHours: 4,
      keyObjectives: [
        'Monitor warehouse operations',
        'Understand advanced EWM concepts',
        'Plan next learning phases',
      ],
      tCodes: ['/SCWM/MON'],
      prerequisites: ['quick-step-2'],
      resources: [
        { type: 'lesson', link: '/lessons/monitoring', label: 'Basic Monitoring' },
        { type: 'quiz', link: '/quizzes/ewm-essentials', label: 'EWM Essentials Quiz' },
      ],
      successCriteria: [
        'Create basic monitoring view',
        'Identify bottlenecks in sample scenario',
      ],
    },
  ],
};

/**
 * SAP Foundation Path - For complete SAP newcomers
 * Duration: 4 weeks
 * Target: New learners, non-SAP background
 */
export const SAP_FOUNDATION_PATH: LearningPath = {
  id: 'sap-foundation',
  name: 'SAP Foundation',
  description: 'Build core SAP S/4HANA knowledge from scratch before specializing in EWM.',
  icon: 'foundation',
  level: 'beginner',
  totalHours: 24,
  modules: ['Basis', 'MM', 'FI', 'SD'],
  prerequisites: [],
  targetRole: 'SAP Learner, Logistics Professional',
  estimatedCompletionDays: 28,
  progressPercentage: 20,
  completedSteps: 1,
  keyOutcomes: [
    'Understand SAP S/4HANA architecture and business processes',
    'Navigate SAP GUI and Fiori interfaces',
    'Comprehend organizational structures and master data',
    'Execute basic transactional workflows',
  ],
  steps: [
    {
      id: 'foundation-step-1',
      stepNumber: 1,
      title: 'SAP Basics & System Navigation (1 week)',
      description: 'Foundation of SAP architecture, navigation, and system concepts.',
      learningStyle: 'conceptual',
      estimatedHours: 8,
      keyObjectives: [
        'Understand ERP and SAP S/4HANA evolution',
        'Learn 3-tier architecture and HANA database',
        'Master GUI and Fiori navigation',
        'Use command field and favorites',
      ],
      tCodes: ['SM04', 'SCC4', '/UI2/FLP'],
      resources: [
        { type: 'lesson', link: '/lessons/erp-evolution', label: 'ERP & SAP Evolution' },
        { type: 'lesson', link: '/lessons/sap-architecture', label: 'S/4HANA Architecture' },
        { type: 'lesson', link: '/lessons/navigation-basics', label: 'Navigation Basics' },
        { type: 'lab', link: '/labs/sandbox-setup', label: 'Sandbox Access & Setup' },
      ],
      successCriteria: [
        'Explain 3-tier SAP architecture in your own words',
        'Successfully log in and personalize Launchpad',
        'Use /n, /o, and favorites to navigate',
      ],
    },
    {
      id: 'foundation-step-2',
      stepNumber: 2,
      title: 'Organizational Structure (1 week)',
      description: 'Master SAP organizational hierarchy and company setup.',
      learningStyle: 'mixed',
      estimatedHours: 6,
      keyObjectives: [
        'Understand Company Code, Plant, Warehouse hierarchy',
        'Grasp Sales Area and Purchasing Organization',
        'Learn Chart of Accounts and Controlling Area',
        'Configure organizational master data',
      ],
      tCodes: ['OX15', 'OX02', 'OB13', 'SPRO'],
      prerequisites: ['foundation-step-1'],
      resources: [
        { type: 'lesson', link: '/lessons/org-structure', label: 'Organization Structure' },
        { type: 'lesson', link: '/lessons/company-code', label: 'Company Code Concept' },
        { type: 'lab', link: '/labs/org-assignment', label: 'Assign Organizational Units' },
        { type: 'quiz', link: '/quizzes/org-structure', label: 'Organization Quiz' },
      ],
      successCriteria: [
        'Draw organization hierarchy for a sample company',
        'Explain relationship between Company Code and Plant',
        'Navigate organizational structure transactions',
      ],
    },
    {
      id: 'foundation-step-3',
      stepNumber: 3,
      title: 'Master Data Essentials (1 week)',
      description: 'Create and maintain core business master data.',
      learningStyle: 'hands-on',
      estimatedHours: 6,
      keyObjectives: [
        'Create Material Master records',
        'Set up Business Partners (Vendors/Customers)',
        'Configure General Ledger accounts',
        'Understand data flow across modules',
      ],
      tCodes: ['MM01', 'BP', 'FS00', 'FD01'],
      prerequisites: ['foundation-step-2'],
      resources: [
        { type: 'lesson', link: '/lessons/material-master', label: 'Material Master' },
        { type: 'lesson', link: '/lessons/business-partner', label: 'Business Partner' },
        { type: 'lab', link: '/labs/mm01-creation', label: 'Create Material Master' },
        { type: 'lab', link: '/labs/bp-creation', label: 'Create Business Partner' },
        { type: 'scenario', link: '/scenarios/master-data', label: 'Master Data Scenario' },
      ],
      successCriteria: [
        'Create Material Master with multiple views',
        'Set up Vendor and Customer Business Partners',
        'Explain master data validations',
      ],
    },
    {
      id: 'foundation-step-4',
      stepNumber: 4,
      title: 'Cross-Functional Business Processes (1 week)',
      description: 'Understand how SAP modules work together.',
      learningStyle: 'scenario-based',
      estimatedHours: 4,
      keyObjectives: [
        'Trace Procure-to-Pay (P2P) flow',
        'Trace Order-to-Cash (O2C) flow',
        'Understand MM-FI integration',
        'Identify transaction data flow',
      ],
      tCodes: ['ME51N', 'ME21N', 'MIGO', 'VA01', 'VL01N'],
      prerequisites: ['foundation-step-3'],
      resources: [
        { type: 'lesson', link: '/lessons/p2p-flow', label: 'Procure-to-Pay Process' },
        { type: 'lesson', link: '/lessons/o2c-flow', label: 'Order-to-Cash Process' },
        { type: 'scenario', link: '/scenarios/p2p-flow', label: 'Complete P2P Scenario' },
        { type: 'quiz', link: '/quizzes/processes', label: 'Process Integration Quiz' },
      ],
      successCriteria: [
        'Map P2P process from PO to payment',
        'Map O2C process from Order to Invoice',
        'Identify integration points between modules',
      ],
    },
  ],
};

/**
 * AI & ML Learning Path
 * Duration: 8 weeks (25% of 90-day plan)
 */
export const AIML_LEARNING_PATH: LearningPath = {
  id: 'aiml-learning',
  name: 'AI & Machine Learning Fundamentals',
  description: 'Master machine learning from zero to building production models. 8 weeks, 10 hands-on labs, no math required.',
  icon: 'smart_toy',
  level: 'beginner',
  totalHours: 45,
  modules: ['Python', 'scikit-learn', 'TensorFlow', 'Pandas', 'NumPy'],
  prerequisites: [],
  targetRole: 'AI/ML Practitioner',
  estimatedCompletionDays: 56,
  progressPercentage: 0,
  completedSteps: 0,
  keyOutcomes: [
    'Understand AI/ML fundamentals and real-world applications',
    'Know supervised, unsupervised, and reinforcement learning',
    'Build and evaluate ML models with scikit-learn',
    'Deploy models for real predictions',
    'Handle real datasets and train production models',
  ],
  steps: [
    {
      id: 'aiml-step-1',
      stepNumber: 1,
      title: 'Week 1-2: AI/ML Fundamentals',
      description: 'Learn what AI/ML is with Netflix, Gmail, Google Translate examples.',
      learningStyle: 'conceptual',
      estimatedHours: 6,
      keyObjectives: [
        'Understand AI vs ML vs Deep Learning',
        'Learn key ML terminology (training, features, labels)',
        'Know ML workflow (data → training → evaluation)',
        'Understand overfitting and underfitting',
      ],
      resources: [
        { type: 'lesson', link: 'docs/AI-ML-BEGINNER-COMPLETE.md', label: 'AI/ML Complete Guide - Part 1' },
        { type: 'video', link: 'https://youtube.com', label: 'Andrew Ng ML Course' },
      ],
      successCriteria: [
        'Explain what machine learning is',
        'Know 3 real-world ML applications',
      ],
    },
    {
      id: 'aiml-step-2',
      stepNumber: 2,
      title: 'Week 3-4: Core ML Concepts & Algorithms',
      description: 'Learn Decision Trees, Random Forest, Neural Networks.',
      learningStyle: 'hands-on',
      estimatedHours: 8,
      keyObjectives: [
        'Understand Decision Trees and Random Forest',
        'Know when to use which algorithm',
        'Build first models with scikit-learn',
        'Evaluate model performance',
      ],
      resources: [
        { type: 'lab', link: 'docs/AI-ML-BEGINNER-COMPLETE.md', label: 'Lab 1: House Price Prediction' },
        { type: 'lab', link: 'docs/AI-ML-BEGINNER-COMPLETE.md', label: 'Lab 2: Email Spam Classifier' },
        { type: 'lab', link: 'docs/AI-ML-BEGINNER-COMPLETE.md', label: 'Lab 3: Algorithm Comparison' },
      ],
      successCriteria: [
        'Build decision tree model',
        'Create Random Forest classifier',
        'Compare algorithm performance',
      ],
    },
    {
      id: 'aiml-step-3',
      stepNumber: 3,
      title: 'Week 5-6: Hands-on Model Building',
      description: 'Build real models on actual datasets.',
      learningStyle: 'hands-on',
      estimatedHours: 10,
      keyObjectives: [
        'Handle real datasets with pandas',
        'Create regression and classification models',
        'Train and evaluate on test data',
        'Avoid overfitting through proper validation',
      ],
      resources: [
        { type: 'lab', link: 'docs/AI-ML-BEGINNER-COMPLETE.md', label: 'Lab 4: Complete Spam Detector' },
        { type: 'lab', link: 'docs/AI-ML-BEGINNER-COMPLETE.md', label: 'Lab 5: Regression Model' },
        { type: 'lab', link: 'docs/AI-ML-BEGINNER-COMPLETE.md', label: 'Lab 6: Image Classification' },
      ],
      successCriteria: [
        'Build complete ML project end-to-end',
        'Achieve 90%+ accuracy on test data',
      ],
    },
    {
      id: 'aiml-step-4',
      stepNumber: 4,
      title: 'Week 7-8: Advanced Applications',
      description: 'Build real-world applications: recommendations, NLP, anomaly detection.',
      learningStyle: 'scenario-based',
      estimatedHours: 15,
      keyObjectives: [
        'Build recommendation systems',
        'Perform sentiment analysis and NLP',
        'Detect anomalies in data',
        'Deploy models for predictions',
      ],
      resources: [
        { type: 'lab', link: 'docs/AI-ML-BEGINNER-COMPLETE.md', label: 'Lab 7: Anomaly Detection' },
        { type: 'lab', link: 'docs/AI-ML-BEGINNER-COMPLETE.md', label: 'Lab 8: Time Series' },
        { type: 'lab', link: 'docs/AI-ML-BEGINNER-COMPLETE.md', label: 'Lab 9: NLP' },
        { type: 'lab', link: 'docs/AI-ML-BEGINNER-COMPLETE.md', label: 'Lab 10: Ensemble Models' },
      ],
      successCriteria: [
        'Build 3+ advanced ML applications',
        'Deploy model for real predictions',
      ],
    },
  ],
};

/**
 * Arabic Learning Path
 * Duration: 8 days (8% of 90-day plan)
 */
export const ARABIC_LEARNING_PATH: LearningPath = {
  id: 'arabic-learning',
  name: 'Arabic for Beginners',
  description: 'From zero to conversational Arabic in 8 days. Urdu-speaker optimized with 50+ words and 3 complete conversations.',
  icon: 'language',
  level: 'beginner',
  totalHours: 15,
  modules: ['Arabic', 'Quranic Basics', 'Conversational'],
  prerequisites: [],
  targetRole: 'Arabic Learner',
  estimatedCompletionDays: 8,
  progressPercentage: 0,
  completedSteps: 0,
  keyOutcomes: [
    'Read and write Arabic alphabet (28 letters)',
    'Speak 50+ Arabic words correctly',
    'Have 3 real-world conversations',
    'Understand Quranic phrases',
    'Be confident in Arab countries',
  ],
  steps: [
    {
      id: 'arabic-step-1',
      stepNumber: 1,
      title: 'Day 1-2: Arabic Alphabet',
      description: 'Learn 28-letter Arabic alphabet with pronunciation.',
      learningStyle: 'hands-on',
      estimatedHours: 2,
      keyObjectives: [
        'Learn all 28 Arabic letters',
        'Understand letter forms (standalone, beginning, middle, end)',
        'Practice pronunciation',
      ],
      resources: [
        { type: 'lesson', link: 'docs/ARABIC-BEGINNER-COMPLETE.md', label: 'Part 1: Alphabet' },
        { type: 'video', link: 'https://youtube.com/watch?v=arabic', label: 'Arabic Alphabet Video' },
      ],
      successCriteria: [
        'Write your name in Arabic',
        'Read 10 words correctly',
      ],
    },
    {
      id: 'arabic-step-2',
      stepNumber: 2,
      title: 'Day 3-4: Vocabulary & Greetings',
      description: 'Build 50-word vocabulary with numbers, colors, food, family.',
      learningStyle: 'hands-on',
      estimatedHours: 3,
      keyObjectives: [
        'Learn greetings and polite phrases',
        'Master numbers 0-20',
        'Learn family, food, and color words',
        'Practice pronunciation',
      ],
      resources: [
        { type: 'lesson', link: 'docs/ARABIC-BEGINNER-COMPLETE.md', label: 'Part 2: Vocabulary' },
      ],
      successCriteria: [
        'Recognize 50+ Arabic words',
        'Count to 20 in Arabic',
      ],
    },
    {
      id: 'arabic-step-3',
      stepNumber: 3,
      title: 'Day 5-6: Conversations',
      description: 'Practice 3 real-world conversations.',
      learningStyle: 'scenario-based',
      estimatedHours: 4,
      keyObjectives: [
        'Understand real dialogues',
        'Practice speaking conversational Arabic',
        'Handle meeting, café, and market scenarios',
      ],
      resources: [
        { type: 'lesson', link: 'docs/ARABIC-BEGINNER-COMPLETE.md', label: 'Part 3: Conversations' },
      ],
      successCriteria: [
        'Have 3 complete conversations',
        'Introduce yourself in Arabic',
      ],
    },
    {
      id: 'arabic-step-4',
      stepNumber: 4,
      title: 'Day 7-8: Reading & Quranic Basics',
      description: 'Read simple Arabic text and learn Quranic phrases.',
      learningStyle: 'conceptual',
      estimatedHours: 6,
      keyObjectives: [
        'Read simple Arabic stories',
        'Understand Al-Fatihah',
        'Learn Islamic religious phrases',
        'Complete final introduction video',
      ],
      resources: [
        { type: 'lesson', link: 'docs/ARABIC-BEGINNER-COMPLETE.md', label: 'Part 4: Reading & Quranic' },
      ],
      successCriteria: [
        'Read simple Arabic text aloud',
        'Recite Al-Fatihah',
      ],
    },
  ],
};

/**
 * German Learning Path
 * Duration: 7 days (7% of 90-day plan)
 */
export const GERMAN_LEARNING_PATH: LearningPath = {
  id: 'german-learning',
  name: 'German for Beginners',
  description: 'From complete beginner to conversational German in 7 days. Pronunciation, 50+ words, 3 conversations, grammar basics.',
  icon: 'language',
  level: 'beginner',
  totalHours: 12,
  modules: ['German', 'Grammar', 'Conversational'],
  prerequisites: [],
  targetRole: 'German Learner',
  estimatedCompletionDays: 7,
  progressPercentage: 0,
  completedSteps: 0,
  keyOutcomes: [
    'Master German pronunciation and special letters (Ä Ö Ü ß)',
    'Learn 50+ essential German words',
    'Have 3 real-world conversations',
    'Understand basic German grammar (der/die/das)',
    'Ready for Germany trip',
  ],
  steps: [
    {
      id: 'german-step-1',
      stepNumber: 1,
      title: 'Day 1-2: Pronunciation & Alphabet',
      description: 'Learn German sounds and 4 special letters.',
      learningStyle: 'hands-on',
      estimatedHours: 2,
      keyObjectives: [
        'Pronounce German correctly',
        'Understand Ä, Ö, Ü, ß letters',
        'Learn pronunciation rules',
      ],
      resources: [
        { type: 'lesson', link: 'docs/GERMAN-BEGINNER-COMPLETE.md', label: 'Part 1: Pronunciation' },
      ],
      successCriteria: [
        'Pronounce 10 German words correctly',
        'Understand all special letters',
      ],
    },
    {
      id: 'german-step-2',
      stepNumber: 2,
      title: 'Day 3-4: Vocabulary & Basics',
      description: 'Build 50-word vocabulary and understand basic grammar.',
      learningStyle: 'hands-on',
      estimatedHours: 2,
      keyObjectives: [
        'Learn essential German vocabulary',
        'Understand der/die/das (gender)',
        'Know numbers and days',
      ],
      resources: [
        { type: 'lesson', link: 'docs/GERMAN-BEGINNER-COMPLETE.md', label: 'Part 2: Vocabulary' },
      ],
      successCriteria: [
        'Recognize 50+ German words',
        'Know gender of nouns',
      ],
    },
    {
      id: 'german-step-3',
      stepNumber: 3,
      title: 'Day 5-6: Conversations',
      description: 'Practice 3 real-world conversations.',
      learningStyle: 'scenario-based',
      estimatedHours: 4,
      keyObjectives: [
        'Understand and practice real dialogues',
        'Handle meeting, café, and train station scenarios',
        'Build confidence speaking German',
      ],
      resources: [
        { type: 'lesson', link: 'docs/GERMAN-BEGINNER-COMPLETE.md', label: 'Part 3: Conversations' },
      ],
      successCriteria: [
        'Have 3 complete conversations',
        'Order food in German',
      ],
    },
    {
      id: 'german-step-4',
      stepNumber: 4,
      title: 'Day 7: Review & Cultural Facts',
      description: 'Review everything and learn interesting German facts.',
      learningStyle: 'mixed',
      estimatedHours: 4,
      keyObjectives: [
        'Review all material',
        'Learn German culture and facts',
        'Complete final introduction video',
        'Feel confident for Germany trip',
      ],
      resources: [
        { type: 'lesson', link: 'docs/GERMAN-BEGINNER-COMPLETE.md', label: 'Part 4: Grammar & Culture' },
      ],
      successCriteria: [
        'Know 20+ German cultural facts',
        'Feel confident in German-speaking countries',
      ],
    },
  ],
};

/**
 * Complete 90-Day Learning Path
 * Duration: 90 days (all 4 subjects combined)
 */
export const COMPLETE_90_DAY_PATH: LearningPath = {
  id: 'complete-90-day',
  name: '90-Day Complete Mastery',
  description: 'Master all 4 subjects: SAP/EWM (60%) + AI/ML (25%) + Arabic (8%) + German (7%). Complete transformation in 90 days.',
  icon: 'trending_up',
  level: 'expert',
  totalHours: 180,
  modules: ['SAP', 'EWM', 'AI/ML', 'Arabic', 'German'],
  prerequisites: [],
  targetRole: 'Complete Learner - Multi-Disciplinary',
  estimatedCompletionDays: 90,
  progressPercentage: 0,
  completedSteps: 0,
  keyOutcomes: [
    'Become SAP EWM specialist - ready for consultant role',
    'Master AI/ML fundamentals and build production models',
    'Speak conversational Arabic confidently',
    'Speak conversational German fluently',
    'Transform yourself in just 90 days',
  ],
  steps: [
    {
      id: 'complete-step-1',
      stepNumber: 1,
      title: 'Weeks 1-4: SAP Foundations + Language Basics',
      description: 'Build strong SAP foundation while learning Arabic & German basics.',
      learningStyle: 'mixed',
      estimatedHours: 60,
      keyObjectives: [
        'Master SAP architecture and navigation',
        'Understand warehouse organization',
        'Learn Arabic alphabet and 50 words',
        'Learn German pronunciation and basics',
      ],
      prerequisites: [],
      resources: [
        { type: 'lesson', link: 'docs/EWM-BEGINNER-COMPLETE.md', label: 'EWM Part 1-3' },
        { type: 'lesson', link: 'docs/ARABIC-BEGINNER-COMPLETE.md', label: 'Arabic Part 1-2' },
        { type: 'lesson', link: 'docs/GERMAN-BEGINNER-COMPLETE.md', label: 'German Part 1-2' },
      ],
      successCriteria: [
        'Understand SAP basics completely',
        'Have conversational Arabic/German basics',
      ],
    },
    {
      id: 'complete-step-2',
      stepNumber: 2,
      title: 'Weeks 5-8: Warehouse Logistics + AI/ML Intro',
      description: 'Deep dive into warehouse operations while starting AI/ML and practicing languages.',
      learningStyle: 'mixed',
      estimatedHours: 60,
      keyObjectives: [
        'Execute inbound/outbound warehouse processes',
        'Learn ML fundamentals and build first models',
        'Practice Arabic and German conversations',
      ],
      prerequisites: ['complete-step-1'],
      resources: [
        { type: 'lesson', link: 'docs/EWM-BEGINNER-COMPLETE.md', label: 'EWM Part 4-6' },
        { type: 'lab', link: 'docs/AI-ML-BEGINNER-COMPLETE.md', label: 'AI/ML Week 1-2' },
      ],
      successCriteria: [
        'Execute complete warehouse cycle',
        'Build 3+ ML models',
        'Have Arabic and German conversations',
      ],
    },
    {
      id: 'complete-step-3',
      stepNumber: 3,
      title: 'Weeks 9-12: EWM Mastery + AI/ML Advanced',
      description: 'Master EWM completely, build advanced ML models, achieve language fluency.',
      learningStyle: 'mixed',
      estimatedHours: 60,
      keyObjectives: [
        'Handle complex warehouse scenarios',
        'Deploy production ML models',
        'Become fluent in Arabic and German',
      ],
      prerequisites: ['complete-step-2'],
      resources: [
        { type: 'lesson', link: 'docs/EWM-BEGINNER-COMPLETE.md', label: 'EWM Part 7-8 Labs' },
        { type: 'lab', link: 'docs/AI-ML-BEGINNER-COMPLETE.md', label: 'AI/ML Week 7-8 Advanced' },
      ],
      successCriteria: [
        'Be ready as SAP EWM consultant',
        'Build and deploy real ML application',
        'Converse fluently in Arabic and German',
      ],
    },
  ],
};

/**
 * All available learning paths
 */
export const ALL_LEARNING_PATHS: LearningPath[] = [
  EWM_SPECIALIST_PATH,
  EWM_QUICK_START_PATH,
  SAP_FOUNDATION_PATH,
  AIML_LEARNING_PATH,
  ARABIC_LEARNING_PATH,
  GERMAN_LEARNING_PATH,
  COMPLETE_90_DAY_PATH,
];

/**
 * Get path by ID
 */
export function getPathById(pathId: string): LearningPath | undefined {
  return ALL_LEARNING_PATHS.find((path) => path.id === pathId);
}

/**
 * Get recommended path for user profile
 */
export function getRecommendedPath(profile: {
  sapExperience: 'none' | 'basic' | 'intermediate' | 'advanced';
  ewmExperience: 'none' | 'basic' | 'intermediate';
  timeAvailable: 'low' | 'medium' | 'high';
}): LearningPath {
  if (profile.sapExperience === 'none') {
    return SAP_FOUNDATION_PATH;
  }

  if (profile.ewmExperience === 'none' && profile.timeAvailable === 'low') {
    return EWM_QUICK_START_PATH;
  }

  return EWM_SPECIALIST_PATH;
}
