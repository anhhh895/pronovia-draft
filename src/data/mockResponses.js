import mockDocuments from './mockDocuments'

/**
 * Pool of information-extraction responses (text + sources).
 */
const textResponses = [
    {
        type: 'text',
        content:
            'Based on the current QMS documentation, the organization follows a process-based approach aligned with **ISO 9001:2015**. Key elements include:\n\n• **Quality Policy** — Commitment to continuous improvement and customer satisfaction\n• **Risk-based thinking** — Integrated into process planning and operational controls\n• **Document control** — All controlled documents follow a standardized review and approval cycle\n• **Internal audits** — Conducted quarterly with findings tracked through the CAPA system\n\nThe latest revision (v4.2) was approved in January 2026 and is valid through end of year.',
        sources: [
            { id: 'doc-001', label: 'QMS Manual v4.2', documentId: 'doc-001' },
            { id: 'doc-004', label: 'Corrective Action Procedure', documentId: 'doc-004' },
        ],
    },
    {
        type: 'text',
        content:
            'The supplier qualification process involves three main stages:\n\n1. **Initial assessment** — Suppliers complete a self-assessment questionnaire covering quality systems, capacity, and financial stability\n2. **On-site audit** — For critical suppliers, a cross-functional team conducts a facility audit using the standardized checklist\n3. **Approval decision** — The procurement committee reviews findings and assigns a qualification status (Approved, Conditional, or Rejected)\n\nRe-qualification is required every 24 months or after a significant non-conformance event.',
        sources: [
            { id: 'doc-003', label: 'Supplier Qualification Process', documentId: 'doc-003' },
            { id: 'doc-001', label: 'QMS Manual v4.2', documentId: 'doc-001' },
            { id: 'doc-005', label: 'Environmental Compliance Guidelines', documentId: 'doc-005' },
        ],
    },
    {
        type: 'text',
        content:
            'The corrective action procedure follows the **8D methodology**:\n\n• D1 – Team formation\n• D2 – Problem description\n• D3 – Interim containment\n• D4 – Root cause analysis (using Ishikawa / 5-Why)\n• D5 – Permanent corrective action\n• D6 – Implementation & validation\n• D7 – Prevention of recurrence\n• D8 – Team recognition\n\nAll CAPA records must be completed within **30 business days** of initiation. Overdue items are escalated to the Quality Director.',
        sources: [
            { id: 'doc-004', label: 'Corrective Action Procedure', documentId: 'doc-004' },
        ],
    },
]

/**
 * Pool of document-list responses.
 */
const documentListResponses = [
    {
        type: 'documents',
        intro: 'Here are the documents matching your request:',
        documents: mockDocuments.slice(0, 4),
    },
    {
        type: 'documents',
        intro: 'I found the following relevant documents:',
        documents: mockDocuments.slice(2, 6),
    },
    {
        type: 'documents',
        intro: 'These documents are relevant to your query:',
        documents: mockDocuments,
    },
]

/** Keywords that trigger a document-list response. */
const DOCUMENT_KEYWORDS = ['find', 'list', 'show', 'search', 'get', 'documents']

let textIndex = 0
let docIndex = 0

/**
 * Returns a mock AI response based on the user's input text.
 * Uses keyword matching to simulate intent detection.
 */
export function getMockResponse(userInput) {
    const lower = userInput.toLowerCase()
    const isDocumentIntent = DOCUMENT_KEYWORDS.some((kw) => lower.includes(kw))

    if (isDocumentIntent) {
        const response = documentListResponses[docIndex % documentListResponses.length]
        docIndex++
        return response
    } else {
        const response = textResponses[textIndex % textResponses.length]
        textIndex++
        return response
    }
}

/**
 * Reset the response counters (used when starting a new interaction).
 */
export function resetResponseCounters() {
    textIndex = 0
    docIndex = 0
}
