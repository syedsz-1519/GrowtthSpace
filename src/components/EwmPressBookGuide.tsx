import { useEffect, useState } from 'react';
import { BookOpen, ExternalLink, FileUp, FileText } from 'lucide-react';

const chapters = [
  {
    number: 2,
    title: 'Organizational Structure',
    page: 37,
    focus: 'Relate the enterprise structure used by ERP to the warehouse organization used by EWM, and identify which organizational assignments define the scope of warehouse operations.',
    practice: 'Sketch the plant, storage location, and warehouse assignments for a site, then list the questions you would confirm with the system owner.',
  },
  {
    number: 3,
    title: 'The Warehouse Structure',
    page: 55,
    focus: 'Build a mental model of warehouse numbers, storage types, sections, bins, activity areas, doors, staging areas, and work centers as connected layout elements.',
    practice: 'Trace a product location from the warehouse down to a bin and explain where a door, staging area, or work center fits into a physical process.',
  },
  {
    number: 4,
    title: 'Product Master Data',
    page: 117,
    focus: 'Understand how product master information and warehouse-specific attributes inform storage, execution, and handling decisions.',
    practice: 'For a fast-moving packaged product, identify the master-data questions that could affect putaway, picking, and handling.',
  },
  {
    number: 5,
    title: 'Other Warehouse Master Data',
    page: 175,
    focus: 'Review the supporting master data that warehouse processes rely on, and distinguish reusable reference data from transaction documents.',
    practice: 'Choose one warehouse process and map the business partners, packaging, resource, or other reference data it needs before execution.',
  },
  {
    number: 6,
    title: 'Warehouse Stock Management',
    page: 229,
    focus: 'Study how EWM represents warehouse stock and the identifiers and attributes operators use to distinguish stock during execution.',
    practice: 'Describe what information an operator needs to verify before moving a handling unit to a new bin.',
  },
  {
    number: 7,
    title: 'Warehouse Document Types',
    page: 307,
    focus: 'Connect warehouse requests and execution documents to the business steps they represent, from planned work through confirmed work.',
    practice: 'Draw the document sequence for one inbound movement and mark which step creates executable warehouse work.',
  },
  {
    number: 8,
    title: 'Integration from ERP to EWM',
    page: 327,
    focus: 'Follow how master and transactional information crosses the ERP–EWM boundary, and where confirmations and monitoring matter.',
    practice: 'For an inbound delivery, list the information that must arrive in EWM and the status changes that should be sent back.',
  },
  {
    number: 9,
    title: 'Inbound Processing',
    page: 343,
    focus: 'Understand receiving as a sequence that can include arrival, unloading, goods receipt, checks, and directed putaway.',
    practice: 'Map an inbound pallet from arrival to final bin, noting where an exception or inspection could interrupt the normal flow.',
  },
  {
    number: 10,
    title: 'Outbound Processing',
    page: 411,
    focus: 'Connect outbound demand with warehouse task creation, picking, packing, staging, and goods issue.',
    practice: 'Design a simple outbound flow for two orders and explain how picking completion is verified before shipment.',
  },
  {
    number: 11,
    title: 'Production Supply',
    page: 469,
    focus: 'Explore how warehouse execution supports production by making required components available at the appropriate supply point.',
    practice: 'Outline replenishment and staging checks for a production line that consumes a component throughout a shift.',
  },
  {
    number: 12,
    title: 'Internal Warehouse Movements',
    page: 483,
    focus: 'Compare common internal stock movements, such as replenishment, rearrangement, and stock transfer, by their trigger and destination.',
    practice: 'Choose a replenishment scenario and identify the source stock, destination, execution confirmation, and monitoring check.',
  },
  {
    number: 13,
    title: 'Configuring Multistep Warehouse Movements',
    page: 517,
    focus: 'Understand why a warehouse movement may require intermediate steps and how process control can represent those steps.',
    practice: 'Break a move through a quality or consolidation area into explicit steps and identify the confirmation required at each point.',
  },
  {
    number: 14,
    title: 'Physical Inventory',
    page: 531,
    focus: 'Review the inventory-count lifecycle: define scope, count stock, record results, investigate differences, and reconcile according to policy.',
    practice: 'Create a count checklist for one storage area, including how to handle a recount and an unresolved difference.',
  },
  {
    number: 15,
    title: 'Warehouse Monitoring and Reporting',
    page: 555,
    focus: 'Use operational monitoring to understand stock, open work, workload, and process exceptions instead of relying only on end-of-day totals.',
    practice: 'Select three operational signals for a delayed outbound wave and state what action each signal should prompt.',
  },
  {
    number: 16,
    title: 'Exception Handling',
    page: 585,
    focus: 'Treat short picks, quantity differences, blocked bins, and execution errors as controlled process outcomes that require resolution and traceability.',
    practice: 'For a short pick, write the operator action, supervisor follow-up, and downstream status check.',
  },
  {
    number: 17,
    title: 'Cross-Docking',
    page: 607,
    focus: 'Learn how eligible inbound goods can be directed toward outbound demand with less storage time, subject to matching and timing rules.',
    practice: 'Compare a direct-flow option with putaway for an inbound shipment whose quantities partially match open outbound demand.',
  },
  {
    number: 18,
    title: 'Yard Management',
    page: 631,
    focus: 'Model the coordination of arriving vehicles, yard locations, doors, and warehouse activities as a connected movement process.',
    practice: 'Map the checkpoints for a vehicle arriving, waiting in the yard, docking, and departing, and identify where status can become stale.',
  },
  {
    number: 19,
    title: 'Value-Added Services',
    page: 649,
    focus: 'Understand how extra warehouse work, such as labeling or repacking, can be planned and executed as part of a product flow.',
    practice: 'Add a labeling step to an outbound process and identify its work location, completion evidence, and effect on the next step.',
  },
  {
    number: 20,
    title: 'Kitting',
    page: 667,
    focus: 'Study how component items can be assembled or disassembled into kits and how warehouse execution must preserve component traceability.',
    practice: 'Specify the component checks and stock updates needed to assemble a kit for a customer order.',
  },
  {
    number: 21,
    title: 'Labor Management',
    page: 687,
    focus: 'Explore how planned effort, measured execution, and workload information can support resource planning and operational improvement.',
    practice: 'Choose a recurring warehouse task and define what start, finish, and exception data would make its workload measurable.',
  },
  {
    number: 22,
    title: 'Data Capture and Resource Optimization',
    page: 713,
    focus: 'Consider how warehouse data capture and resource assignment can improve execution visibility while remaining aligned with the actual process.',
    practice: 'Compare a paper-based confirmation with a scanned confirmation and identify the data-quality and usability trade-offs.',
  },
  {
    number: 23,
    title: 'Integration with Other Applications',
    page: 755,
    focus: 'Map the purpose and boundaries of integrations between EWM, connected SAP applications, automation, and external systems.',
    practice: 'Draw a context diagram for an automated conveyor handoff and label the business event, system boundary, and failure signal.',
  },
  {
    number: 24,
    title: 'Post-Processing Framework and Form Printing',
    page: 781,
    focus: 'Review how document output and follow-up actions can be determined from business conditions, while recognizing that setup depends on release and design.',
    practice: 'List the conditions that should trigger a warehouse label and how an operator would detect a missing or incorrect print.',
  },
  {
    number: 25,
    title: 'Authorizations, Roles, and Data Archiving',
    page: 789,
    focus: 'Understand the operational need for role-appropriate access and a governed approach to retaining or archiving warehouse data.',
    practice: 'Separate the access needed by a picker, a supervisor, and a configuration specialist; identify one sensitive action for review.',
  },
  {
    number: 26,
    title: 'Deploying Extended Warehouse Management',
    page: 797,
    focus: 'Compare deployment considerations at a conceptual level and identify the integration, operations, and lifecycle questions that affect an EWM design.',
    practice: 'Prepare a deployment decision checklist covering ERP integration, warehouse availability, operations ownership, and upgrade planning.',
  },
] as const;

export const EWM_PRESS_BOOK_CHAPTER_COUNT = chapters.length;

export function EwmPressBookGuide() {
  const [selectedPdf, setSelectedPdf] = useState<File | null>(null);
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);
  const [fileError, setFileError] = useState('');

  useEffect(() => {
    if (!selectedPdf) {
      setPdfUrl(null);
      return;
    }

    const url = URL.createObjectURL(selectedPdf);
    setPdfUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [selectedPdf]);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    setFileError('');

    if (!file) return;
    if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
      setSelectedPdf(null);
      setFileError('Choose a PDF file to open the book in the reader.');
      event.target.value = '';
      return;
    }

    setSelectedPdf(file);
  };

  return (
    <div className="flex flex-col gap-5">
      <section className="bg-surface-container-lowest rounded-xl shadow-sm p-6 flex flex-col gap-3">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-lg bg-primary-fixed text-primary flex items-center justify-center shrink-0">
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-[18px] font-bold text-on-surface">EWM Press Book Study Guide</h2>
            <p className="text-[13px] text-on-surface-variant mt-1 leading-relaxed">
              An original, EWM-only companion to the supplied book: chapter map, study focus, and
              practical prompts. Author-related material is excluded. Treat this older edition as
              conceptual background, not current configuration authority.
            </p>
          </div>
        </div>
        <p className="text-[12px] text-on-surface-variant border-l-2 border-primary pl-3">
          Chapter and PDF page references point to the supplied PDF. Check current release-specific
          behavior in SAP Help before applying a process or configuration.
        </p>
      </section>

      <section className="bg-surface-container-lowest rounded-xl shadow-sm p-6 flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h3 className="text-[16px] font-bold text-on-surface">Read your local PDF copy</h3>
            <p className="text-[12px] text-on-surface-variant mt-1">
              Select the PDF from your device. It is opened in this browser and is not uploaded.
            </p>
          </div>
          <label className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary-container hover:bg-primary px-4 py-2.5 text-[13px] font-semibold text-on-primary cursor-pointer transition-colors shrink-0">
            <FileUp className="w-4 h-4" />
            <span>{selectedPdf ? 'Choose another PDF' : 'Choose PDF'}</span>
            <input
              type="file"
              accept="application/pdf,.pdf"
              onChange={handleFileChange}
              className="sr-only"
              aria-label="Choose a local EWM book PDF"
            />
          </label>
        </div>
        {fileError && (
          <p role="alert" className="text-[13px] text-error">
            {fileError}
          </p>
        )}
        {selectedPdf && pdfUrl ? (
          <>
            <div className="flex flex-wrap items-center justify-between gap-2 text-[12px] text-on-surface-variant">
              <span className="inline-flex items-center gap-1.5 min-w-0">
                <FileText className="w-4 h-4 shrink-0" />
                <span className="truncate">{selectedPdf.name}</span>
              </span>
              <a
                href={pdfUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-primary hover:underline"
              >
                Open full screen <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
            <iframe
              src={pdfUrl}
              title={`PDF reader for ${selectedPdf.name}`}
              className="w-full h-[min(75vh,900px)] min-h-[480px] rounded-lg border border-outline-variant bg-surface-container-low"
            />
          </>
        ) : (
          <div className="rounded-lg bg-surface-container-low p-5 text-[13px] text-on-surface-variant">
            Choose the PDF file saved on your device to open the browser&apos;s built-in PDF reader.
            This app does not host or transmit the book.
          </div>
        )}
      </section>

      <section aria-label="EWM book chapter study prompts" className="flex flex-col gap-3">
        {chapters.map((chapter) => (
          <details
            key={chapter.number}
            className="group bg-surface-container-lowest rounded-xl shadow-sm overflow-hidden"
          >
            <summary className="list-none cursor-pointer p-4 flex items-center gap-3 [&::-webkit-details-marker]:hidden">
              <span className="w-9 h-9 rounded-lg bg-surface-container text-primary font-bold text-[13px] flex items-center justify-center shrink-0">
                {chapter.number}
              </span>
              <span className="flex-1 min-w-0">
                <span className="block text-[14px] font-semibold text-on-surface">{chapter.title}</span>
                <span className="block text-[11px] text-on-surface-variant mt-0.5">
                  Supplied PDF · page {chapter.page}
                </span>
              </span>
              <span className="text-[12px] text-primary font-semibold group-open:hidden">Study</span>
              <span className="text-[12px] text-primary font-semibold hidden group-open:inline">Close</span>
            </summary>
            <div className="px-4 pb-4 pl-16 flex flex-col gap-3">
              <div>
                <h4 className="text-[11px] font-bold uppercase tracking-wide text-secondary">Study focus</h4>
                <p className="text-[13px] text-on-surface-variant leading-relaxed mt-1">{chapter.focus}</p>
              </div>
              <div className="rounded-lg bg-surface-container-low p-3">
                <h4 className="text-[11px] font-bold uppercase tracking-wide text-primary">Apply it</h4>
                <p className="text-[13px] text-on-surface leading-relaxed mt-1">{chapter.practice}</p>
              </div>
            </div>
          </details>
        ))}
      </section>
    </div>
  );
}
