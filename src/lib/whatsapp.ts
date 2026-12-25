export const WHATSAPP_NUMBER = "919994448869";

export interface WhatsAppEnquiryParams {
  product?: string;
  curcuminSpec?: string;
  quantity?: string;
  name?: string;
  company?: string;
  phone?: string;
  email?: string;
  message?: string;
}

export function buildWhatsAppUrl(params: WhatsAppEnquiryParams = {}): string {
  const {
    product,
    curcuminSpec,
    quantity,
    name,
    company,
    phone,
    email,
    message,
  } = params;

  const lines: string[] = [
    "Hello VSS Team,",
    "I am interested in your turmeric products.",
  ];

  if (product) {
    lines.push(`Product: ${product}`);
  }
  if (curcuminSpec && curcuminSpec !== "Not Applicable / To Be Discussed") {
    lines.push(`Curcumin Specification: ${curcuminSpec}`);
  } else if (curcuminSpec) {
    lines.push(`Curcumin Specification: ${curcuminSpec}`);
  }
  if (quantity) {
    lines.push(`Required Quantity: ${quantity}`);
  }
  if (name) {
    lines.push(`Name: ${name}`);
  }
  if (company) {
    lines.push(`Company: ${company}`);
  }
  if (phone) {
    lines.push(`Phone: ${phone}`);
  }
  if (email) {
    lines.push(`Email: ${email}`);
  }
  if (message) {
    lines.push(`Additional Requirements: ${message}`);
  }

  lines.push("Please share the product details and pricing.");
  lines.push("Thank you.");

  const text = encodeURIComponent(lines.join("\n"));
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
}

export function buildMailtoUrl(params: WhatsAppEnquiryParams): string {
  const subject = encodeURIComponent(
    `Bulk Enquiry${params.product ? ` – ${params.product}` : ""} | ${
      params.company || params.name || "B2B Buyer"
    }`
  );
  const bodyLines = [
    "Hello Valarmathi Spices and Seasonings Team,",
    "",
    "Please find our bulk enquiry details below:",
    params.name ? `Full Name: ${params.name}` : "",
    params.company ? `Company Name: ${params.company}` : "",
    params.phone ? `Mobile Number: ${params.phone}` : "",
    params.email ? `Email Address: ${params.email}` : "",
    params.product ? `Product Interested In: ${params.product}` : "",
    params.curcuminSpec
      ? `Required Curcumin Specification: ${params.curcuminSpec}`
      : "",
    params.quantity ? `Approximate Quantity: ${params.quantity}` : "",
    params.message ? `Message / Additional Requirements: ${params.message}` : "",
    "",
    "Thank you.",
  ].filter(Boolean);

  return `mailto:valarmathispices@gmail.com?subject=${subject}&body=${encodeURIComponent(
    bodyLines.join("\n")
  )}`;
}
