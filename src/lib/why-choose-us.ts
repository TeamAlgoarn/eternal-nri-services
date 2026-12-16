/**
 * Client-approved Why Choose Eternal NRI Service content.
 * Keep the 16+ year claim tied to historical group experience, not the age of ENS.
 */
export type WhyIconName =
  | "experience"
  | "services"
  | "coordination"
  | "support"
  | "transparency"
  | "assistance"
  | "technology"
  | "customers";

export type WhyBenefit = {
  number: string;
  title: string;
  label: string;
  short: string;
  description: string;
  icon: WhyIconName;
};

export const whyBenefits: readonly WhyBenefit[] = [
  {
    number: "01",
    title: "More Than 16 Years of Experience",
    label: "Proven experience",
    short: "Practical experience supporting documentation and university coordination.",
    description:
      "Our foundation is supported by over 16 years of experience in educational documentation, university coordination and customer service. This experience helps us understand the practical challenges customers face while completing procedures in India.",
    icon: "experience",
  },
  {
    number: "02",
    title: "Multiple Services Under One Roof",
    label: "One point of contact",
    short: "Multiple India-based services, brought together under one platform.",
    description:
      "You don't need to search for a different contact for every requirement. We bring together educational documentation, property assistance, banking coordination, loan assistance, shopping, shipping and other NRI-related services under one platform.",
    icon: "services",
  },
  {
    number: "03",
    title: "Reliable India-Based Coordination",
    label: "Here in India",
    short: "Local coordination with relevant institutions and service providers.",
    description:
      "When you are living abroad, managing work in India can be difficult. Our team helps coordinate with relevant institutions, service providers and local contacts wherever applicable, reducing the burden of repeated follow-ups.",
    icon: "coordination",
  },
  {
    number: "04",
    title: "International Customer Support",
    label: "Across time zones",
    short: "Flexible conversations that consider international time zones.",
    description:
      "We understand that our customers are spread across different countries and time zones. Our support approach is designed to accommodate international customers through flexible communication and discussion schedules.",
    icon: "support",
  },
  {
    number: "05",
    title: "Transparent Communication",
    label: "Clarity at every step",
    short: "Clear processes, documentation requirements and applicable charges.",
    description:
      "We believe customers should understand the process before proceeding. We aim to explain service requirements, documentation, applicable charges, estimated timelines and any additional requirements clearly.",
    icon: "transparency",
  },
  {
    number: "06",
    title: "End-to-End Assistance",
    label: "From enquiry to closure",
    short: "Guidance and coordination throughout applicable service stages.",
    description:
      "Depending on the service, our support can include initial consultation, requirement collection, documentation coordination, communication with relevant parties, progress updates and completion confirmation.",
    icon: "assistance",
  },
  {
    number: "07",
    title: "Technology-Enabled Service Experience",
    label: "Continuously improving",
    short: "A commitment to improving digital communication and service processes.",
    description:
      "We continuously work towards improving our customer experience through digital communication, online enquiries, service updates and automation.",
    icon: "technology",
  },
  {
    number: "08",
    title: "Customer-Centric Approach",
    label: "People first",
    short: "Guidance shaped around each customer's actual requirement.",
    description:
      "Every customer requirement is different. We take time to understand your needs and guide you towards the appropriate service or service provider.",
    icon: "customers",
  },
] as const;

export const whyPromise =
  "Your requirements in India deserve attention, coordination and care. We aim to make that process easier while you focus on your life abroad.";
