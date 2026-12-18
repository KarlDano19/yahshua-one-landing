// How YAHSHUA HRIS and YAHSHUA One Payroll are priced together. One source for /hris, /pricing and their FAQs,
// so the wording cannot drift between pages. Management supplied these five rules on 2026-12-16.
// Do not add an amount for the Payroll setup fee. The standard price has none; a one-off fee exists only if a signed client agreement says so.

export const SALES_CALENDLY_URL =
  "https://calendly.com/clientrelations-abba/presentation?utm_source=website&utm_medium=web&utm_campaign=yahshuaone";

export interface PricingRule {
  key: string;
  label: string;
  title: string;
  text: string;
}

export const HRIS_PRICING_RULES: PricingRule[] = [
  {
    key: "with-payroll",
    label: "With Payroll",
    title: "Complimentary with YAHSHUA One Payroll",
    text: "HRIS is complimentary for companies that subscribe to YAHSHUA One Payroll (Y1P).",
  },
  {
    key: "hris-only",
    label: "HRIS only",
    title: "HRIS-only subscription",
    text: "For companies that already have a payroll system and only need HRIS, the subscription fee is ₱7,000 a month for up to 100 employees, with no setup fee.",
  },
  {
    key: "hris-to-payroll",
    label: "HRIS, then Payroll",
    title: "Moving from HRIS to Payroll",
    text: "If a company on HRIS only later subscribes to YAHSHUA One Payroll, no additional monthly HRIS subscription fee applies. Any applicable Payroll setup fee is charged as set out in your client agreement.",
  },
  {
    key: "both",
    label: "Both together",
    title: "HRIS and Payroll together",
    text: "Companies that subscribe to both HRIS and YAHSHUA One Payroll are covered by the first case above: HRIS is provided at no additional monthly subscription cost.",
  },
];

export const PRICING_INQUIRY_TEXT =
  "For more information or clarification about our pricing, schedule a presentation meeting with one of our Sales Consultants.";

// Plain text for FAQ answers, schema and llms.txt. Keep in step with HRIS_PRICING_RULES above.
export const HRIS_PRICING_SUMMARY =
  "YAHSHUA HRIS is complimentary for companies that subscribe to YAHSHUA One Payroll. A company that only needs HRIS, for example because it already has a payroll system, pays ₱7,000 a month for up to 100 employees, then ₱60 for each additional employee, with no setup fee. If an HRIS-only company later subscribes to YAHSHUA One Payroll, no additional monthly HRIS subscription fee applies, and any applicable Payroll setup fee is charged as set out in the client agreement. A company that subscribes to both pays nothing extra each month for HRIS. Plan prices exclude VAT.";
