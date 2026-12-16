/**
 * Eternal NRI Service's approved public-facing service descriptions.
 * These are coordination and assistance services, not guaranteed outcomes.
 */
export type ServiceIcon = "graduation" | "home" | "package" | "bank" | "receipt" | "globe" | "document";

export type NriService = {
  slug: string;
  number: string;
  title: string;
  tagline: string;
  icon: ServiceIcon;
  intro: readonly string[];
  items: readonly string[];
  supportText?: string;
  conclusion?: string;
  note?: string;
  labels: readonly [string, string, string];
  flow?: readonly { title: string; description: string }[];
};

export const nriServices: readonly NriService[] = [
  {
    slug: "educational-documentation",
    number: "01",
    title: "Educational Documentation Services",
    tagline: "Your Educational Documentation Requirements, Managed from India.",
    icon: "graduation",
    intro: [
      "Obtaining academic documents from Indian universities while living abroad can be time-consuming. University procedures, document verification, institutional communication and dispatch requirements can make the process complicated.",
      "Through our associated business, Eternal Transcripts, we assist customers with educational documentation requirements.",
    ],
    items: [
      "Academic transcripts.",
      "Medium of Instruction (MOI) certificates.",
      "Duplicate certificates and marksheets.",
      "Consolidated marksheets.",
      "Degree and provisional certificate assistance.",
      "Name correction and documentation assistance.",
      "Syllabus and academic records.",
      "University application coordination.",
      "Sealed document dispatch and international courier coordination.",
      "Educational credential evaluation documentation support.",
    ],
    supportText: "We assist with documentation requirements for credential evaluation organisations, higher education, immigration and professional registration, subject to the relevant institution's procedures.",
    conclusion: "Our objective is to simplify your educational documentation process while you are overseas.",
    labels: ["University records", "Document support", "International dispatch"],
  },
  {
    slug: "property-management",
    number: "02",
    title: "Property Management Assistance",
    tagline: "Manage Your Property in India Even When You Are Abroad.",
    icon: "home",
    intro: [
      "Owning property in India while living overseas can involve several responsibilities. Regular monitoring, maintenance, tenant coordination and local follow-ups may become difficult from another country.",
      "Eternal NRI Service helps NRIs coordinate property-related requirements through suitable local service providers.",
    ],
    items: [
      "Property inspection coordination.",
      "House and apartment maintenance coordination.",
      "Tenant-related coordination.",
      "Rental management assistance.",
      "Property documentation coordination.",
      "Property tax payment assistance.",
      "Utility bill coordination.",
      "Repair and renovation coordination.",
      "Sale and purchase process coordination.",
      "Local vendor and service-provider coordination.",
    ],
    supportText: "Whether you own a residential property, apartment, independent house or commercial property, we aim to make managing your property in India more convenient.",
    conclusion: "Your property in India deserves attention, even when you are thousands of miles away.",
    note: "Property transactions, legal opinions, brokerage and other regulated activities are subject to the involvement of appropriately authorised professionals where required.",
    labels: ["Inspections", "Maintenance", "Local coordination"],
  },
  {
    slug: "shopping-international-shipping",
    number: "03",
    title: "Shopping & International Shipping",
    tagline: "Shop in India. We Help Bring It to Your Doorstep.",
    icon: "package",
    intro: [
      "Living abroad should not stop you from purchasing products from India.",
      "Through our associated business, Eternal Global Express, we help customers coordinate shopping, product collection, packing and international shipping.",
    ],
    items: [
      "Shopping assistance from Indian stores.",
      "Shopping through video calls.",
      "Sarees, clothing and traditional products.",
      "Gifts and personal purchases.",
      "Product collection from Indian locations.",
      "Packing and repacking.",
      "International courier coordination.",
      "Shipment tracking and delivery updates.",
    ],
    supportText: "Whether you want to purchase traditional Indian sarees, gifts, household products or other eligible items, our team can help coordinate the process.",
    conclusion: "You choose what you want. We help coordinate the rest from India.",
    note: "Shipping is subject to destination-country customs rules, carrier restrictions, product eligibility and applicable charges.",
    labels: ["Personal shopping", "Careful packing", "Courier coordination"],
  },
  {
    slug: "banking-financial-assistance",
    number: "04",
    title: "Banking & Financial Assistance",
    tagline: "Stay Connected with Your Banking Requirements in India.",
    icon: "bank",
    intro: [
      "Managing banking-related requirements while living overseas may involve documentation, communication and coordination with different financial institutions.",
      "We help NRIs understand and coordinate common banking-related requirements through relevant institutions and authorised service providers.",
    ],
    items: [
      "NRE and NRO account-related coordination.",
      "Banking documentation assistance.",
      "Account opening process guidance.",
      "KYC documentation coordination.",
      "Banking enquiry coordination.",
      "Loan documentation assistance.",
      "Communication with relevant financial institutions.",
      "Assistance in understanding applicable procedures.",
    ],
    supportText: "Our team helps you identify the appropriate process and coordinate the next steps based on your requirements.",
    note: "Banking decisions, account opening, financial products and approvals are solely subject to the respective bank's policies and regulatory requirements.",
    labels: ["NRE / NRO enquiries", "KYC documents", "Bank coordination"],
  },
  {
    slug: "nri-loan-assistance",
    number: "05",
    title: "NRI Loan Assistance",
    tagline: "Looking for a Loan in India While Living Abroad?",
    icon: "bank",
    intro: [
      "Whether you are planning to purchase a property, construct a home or explore financial options against an existing property, understanding loan requirements in India can be challenging when you are overseas.",
      "Eternal NRI Service helps NRIs explore suitable loan options and coordinate with relevant banks and financial institutions.",
    ],
    items: [
      "NRI home loan enquiries.",
      "Property purchase loan coordination.",
      "Home construction loan enquiries.",
      "Loan against property enquiries.",
      "Loan eligibility documentation guidance.",
      "Income and employment document coordination.",
      "NRI-specific loan requirement guidance.",
      "Application process coordination with financial institutions.",
    ],
    flow: [
      { title: "Understand Your Requirement", description: "Share your loan requirement, country of residence, employment details and intended purpose." },
      { title: "Initial Guidance", description: "Our team helps identify the relevant loan category and typical documentation requirements." },
      { title: "Documentation Coordination", description: "We help you organise the required documents for discussion with the concerned financial institution." },
      { title: "Bank Coordination", description: "We coordinate your enquiry and application communication with the relevant bank or authorised lending partner, where available." },
      { title: "Application Follow-Up", description: "We assist with coordination and status follow-ups as permitted by the financial institution." },
    ],
    note: "Loan eligibility, interest rates, terms, approval and disbursement are determined exclusively by the respective bank or financial institution. Eternal NRI Service does not independently guarantee loan approval or provide lending services unless separately authorised.",
    labels: ["Loan enquiries", "Document guidance", "Lender coordination"],
  },
  {
    slug: "tax-filing-taxation",
    number: "06",
    title: "Tax Filing & Taxation Assistance",
    tagline: "Understand and Coordinate Your Tax Requirements in India.",
    icon: "receipt",
    intro: [
      "NRIs may have tax-related responsibilities in India depending on their income, residential status, property ownership and financial transactions.",
      "Understanding the applicable requirements and deadlines is important.",
      "We help customers connect with appropriate tax professionals and coordinate tax-related documentation and assistance.",
    ],
    items: [
      "Income tax return filing coordination.",
      "NRI taxation enquiries.",
      "Rental income documentation.",
      "Capital gains tax-related coordination.",
      "Property sale documentation coordination.",
      "PAN-related assistance.",
      "Tax documentation collection.",
      "Communication with qualified tax professionals.",
    ],
    supportText: "Our objective is to help you connect with the right professional and organise your tax-related requirements.",
    note: "Tax advice and filing services are provided through appropriately qualified professionals wherever required.",
    labels: ["ITR coordination", "PAN documentation", "Tax professionals"],
  },
  {
    slug: "immigration-credential-evaluation",
    number: "07",
    title: "Immigration & Credential Evaluation Assistance",
    tagline: "Supporting Your Global Education and Professional Journey.",
    icon: "globe",
    intro: [
      "Whether you are planning higher education, professional registration, employment or immigration, educational credential evaluation and supporting documentation can be important parts of the process.",
      "Through our experience in educational documentation, we assist customers with relevant document requirements and coordination.",
    ],
    items: [
      "WES Educational Credential Assessment (ECA) documentation.",
      "IQAS, ICAS and CES documentation coordination.",
      "NASBA and professional credential evaluation documentation.",
      "NNAS and CAPR documentation support.",
      "ECCTIS-related educational documentation.",
      "Document verification and university coordination.",
      "Sealed-envelope and direct university dispatch.",
      "Immigration-related supporting document coordination.",
    ],
    supportText: "We help customers understand the educational documentation requirements and coordinate with the relevant institutions.",
    note: "Credential evaluation decisions, immigration advice and visa decisions remain with the respective authorised organisations and professionals.",
    labels: ["WES / ECA support", "Document verification", "Institutional coordination"],
  },
  {
    slug: "legal-documentation",
    number: "08",
    title: "Legal Documentation Assistance",
    tagline: "Documentation Support for Your Requirements in India.",
    icon: "document",
    intro: [
      "Certain personal, educational and property-related requirements may involve affidavits, declarations, notarisation and other legal documentation.",
      "We help customers coordinate the preparation and processing of relevant documents through appropriate legal professionals and authorised service providers.",
    ],
    items: [
      "Affidavit coordination.",
      "Notarisation assistance.",
      "Name change documentation coordination.",
      "Name correction supporting documents.",
      "Declaration and undertaking preparation coordination.",
      "Power of Attorney documentation coordination.",
      "Document attestation assistance.",
      "Legal document collection and dispatch coordination.",
    ],
    supportText: "Our team helps you understand the documentation process and coordinate with the appropriate professionals.",
    note: "Legal opinions, representation and regulated legal services are provided only by appropriately authorised legal professionals.",
    labels: ["Affidavits", "Attestation", "Professional coordination"],
  },
];

export function getNriService(slug: string): NriService | undefined {
  return nriServices.find((service) => service.slug === slug);
}
