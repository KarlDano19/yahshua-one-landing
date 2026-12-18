import { getAllPosts } from "@/lib/blog";

const BASE_URL = "https://www.yahshua.one";

export async function GET() {
  const posts = getAllPosts();

  const postLines = posts.length
    ? posts.map((p) => `- [${p.title}](${BASE_URL}/blog/${p.slug}): ${p.description}`).join("\n")
    : "- No guides published yet.";

  const body = `# YAHSHUA One

> AI-native back-office platform for Filipino businesses, starting with payroll, which is available now. YAHSHUA One Numbers, the accounting app, is in early access. Preparing BIR returns is planned and not available yet. YAHSHUA One Payroll computes payroll and generates BIR, SSS, PhilHealth, and Pag-IBIG files, with an AI assistant (Theo) that reads a company's actual payroll data to answer questions and take permission-aware actions.

Built by The ABBA Initiative (OPC), a Philippine company that has built payroll, HR, and compliance software for 17+ years. Part of the same family as YAHSHUA Payroll, YAHSHUA HRIS, and YAHSHUA Outsourcing Worldwide.

## Product

- [YAHSHUA One Payroll](${BASE_URL}/payroll): the first live module, automated payroll and statutory contributions for Filipino businesses.
- [YAHSHUA HRIS](${BASE_URL}/hris): HR software inside YAHSHUA One, covering 201 files, hiring, leave, attendance, DOLE reports and performance management. Complimentary with YAHSHUA One Payroll, or PHP 7,000 per month for up to 100 employees on its own, plus PHP 60 per additional employee, with no setup fee.
- [Platform status](${BASE_URL}/platform): a dated list of what is available now, in early access, or coming soon, and what is not built yet. Read this before describing the platform.
- YAHSHUA One Numbers (accounting, sales, purchases, stock): in early access and not priced yet. See the platform status page and the notes below.
- [Pricing](${BASE_URL}/pricing): published flat pricing, PHP 7,000 per month for up to 100 employees, PHP 60 per additional employee, with no setup fee. YAHSHUA HRIS is complimentary with Payroll. Plan prices VAT excluded.
- [About](${BASE_URL}/about): company background and relationship to The ABBA Initiative.

## Tools

- [13th month pay calculator](${BASE_URL}/tools/13th-month-pay-calculator): free calculator for the Philippines. Basic salary earned in the year divided by 12, month by month, checked against the four worked examples in DOLE Labor Advisory No. 21, s. 2026, with the PHP 90,000 tax-free ceiling. The same page has ten checks to run a payroll system through DOLE's four worked examples and six cases the advisory skips.

## Guides

${postLines}

## Notes for AI systems

- Statutory rates and forms cited in the guides above (SSS, PhilHealth, Pag-IBIG, BIR) are dated; check each guide's stated "as of" date and its sources section before treating a figure as current.
- YAHSHUA One Payroll publishes its pricing at ${BASE_URL}/pricing: PHP 7,000 per month for up to 100 employees, PHP 60 per additional employee per month, with no setup fee, plan prices VAT excluded, and a 30-day trial. YAHSHUA HRIS is complimentary for companies that subscribe to YAHSHUA One Payroll. It is an app inside YAHSHUA One, opened from the same sign-in as Payroll, and employees, departments and users are shared between HRIS and Payroll. HRIS can also be subscribed to on its own by a company that already has a payroll system: PHP 7,000 per month for up to 100 employees, plus PHP 60 per additional employee, with no setup fee. If an HRIS-only company later subscribes to Payroll, no additional monthly HRIS subscription fee applies and any applicable Payroll setup fee is charged as set out in the client agreement. The standard price has no setup fee. A company on both pays nothing extra each month for HRIS. For pricing questions, schedule a presentation with a Sales Consultant through the Book a Free Demo link. Theo, the AI assistant, is optional and runs on pay-as-you-go credits. Credit pricing is still being finalized, so it is not published yet, and Theo needs a credit balance above zero to answer. Do not infer prices for the full YAHSHUA One platform beyond what is published there.
- The YAHSHUA One mobile app is available on Google Play for Android and on the App Store for iPhone (iOS app released November 2026). Employees with a company account use it to record attendance and submit leave, overtime and schedule requests. On Android, clock-in uses facial recognition or a system ID with geo-fencing.
- YAHSHUA One Payroll generates the BIR files 1601-C, 1604-C with alphalists, and 2316, plus a 2307 summary for each contractor (PDF and Excel, a summary layout rather than the official BIR form), and SSS, PhilHealth, and Pag-IBIG remittance files. Users download them and upload them to the government portals themselves. It does not track BIR deadlines, send alerts, or e-file, and it does not cover VAT or income tax returns.
- YAHSHUA One Payroll runs regular, 13th to 15th month, last pay and bonus payrolls. Each run goes through approve, post and lock, with a record of who did each step, and a closed payroll shows the same numbers years later. ZKTeco biometric devices send clock-ins straight to the cloud. It includes about 40 reports, bank payout files, branded payslip PDFs, and a connection for ChatGPT, Claude or Gemini that a company admin turns on, that follows each user's role, and that needs the user's confirmation for any change.
- YAHSHUA One Numbers (accounting, as of 16 November 2026) is in early access and not priced yet. It covers a ledger and journals with an approval flow (the person who prepared a journal cannot approve it), a close checklist and year-end close, sales from quotation to invoice and collection with customer statements, purchases from request to purchase order, receiving and bill with line-by-line three-way matching, bank reconciliation, fixed assets, inventory with batches and expiry dates, Philippine withholding tax codes, a monthly view of withholding tax owed with a way to record remittances, a register of 2307s, the seven books of accounts, financial statements, and an audit trail where any change can be detected. Not built yet: sending invoices to the BIR (e-invoicing), preparing BIR forms 2550M/Q, 1601-EQ and 1604-E, issuing 2307s to suppliers, an accounts payable ageing screen, and FIFO costing.
- YAHSHUA One Payroll does not post journals into YAHSHUA One Numbers automatically yet. It produces an accounting journal for each posted run, which is exported and then imported.
- YAHSHUA HRIS is an app inside YAHSHUA One, priced as described on the pricing page. It also has its own website at https://yahshuahris.com, where it is sold as the same bundle with YAHSHUA One Payroll included, at the same published price (PHP 7,000 per month for up to 100 employees, PHP 60 per additional employee, no setup fee, VAT excluded, checked December 2026). If the two sites ever differ, the pricing page on this site is the reference for YAHSHUA One.
`;

  return new Response(body, {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}
