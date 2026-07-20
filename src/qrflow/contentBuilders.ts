import type { QRTypeDef, QRTypeKey, FieldValues } from "./types";

function formatICSDate(value?: string): string {
  if (!value) return "";
  return value.replace(/[-:]/g, "").slice(0, 15) + "00Z";
}

export const QR_TYPES: Record<QRTypeKey, QRTypeDef> = {
  website: {
    key: "website",
    label: "Website",
    icon: "🌐",
    fields: [{ id: "url", label: "URL", placeholder: "https://example.com", type: "url", required: true }],
    build: (d) => d.url || "https://example.com",
  },
  text: {
    key: "text",
    label: "Text",
    icon: "📝",
    fields: [{ id: "text", label: "Text", placeholder: "Any text", type: "textarea", required: true }],
    build: (d) => d.text || "Hello from QRFlow",
  },
  email: {
    key: "email",
    label: "Email",
    icon: "✉️",
    fields: [
      { id: "to", label: "Email address", placeholder: "name@example.com", type: "email", required: true },
      { id: "subject", label: "Subject", placeholder: "Subject", type: "text" },
      { id: "body", label: "Message", placeholder: "Message", type: "textarea" },
    ],
    build: (d) =>
      `mailto:${d.to || ""}?subject=${encodeURIComponent(d.subject || "")}&body=${encodeURIComponent(d.body || "")}`,
  },
  phone: {
    key: "phone",
    label: "Phone",
    icon: "📞",
    fields: [{ id: "phone", label: "Phone number", placeholder: "+1 555 123 4567", type: "tel", required: true }],
    build: (d) => `tel:${(d.phone || "").replace(/\s+/g, "")}`,
  },
  sms: {
    key: "sms",
    label: "SMS",
    icon: "💬",
    fields: [
      { id: "phone", label: "Phone number", placeholder: "+1 555 123 4567", type: "tel", required: true },
      { id: "msg", label: "Message", placeholder: "Message", type: "textarea" },
    ],
    build: (d) =>
      `sms:${(d.phone || "").replace(/\s+/g, "")}?body=${encodeURIComponent(d.msg || "")}`,
  },
  whatsapp: {
    key: "whatsapp",
    label: "WhatsApp",
    icon: "🟢",
    fields: [
      { id: "phone", label: "Phone (with country code)", placeholder: "15551234567", type: "tel", required: true },
      { id: "msg", label: "Message", placeholder: "Message", type: "textarea" },
    ],
    build: (d) =>
      `https://wa.me/${(d.phone || "").replace(/\D/g, "")}?text=${encodeURIComponent(d.msg || "")}`,
  },
  wifi: {
    key: "wifi",
    label: "Wi-Fi",
    icon: "📶",
    fields: [
      { id: "ssid", label: "Network name (SSID)", placeholder: "MyWiFi", type: "text", required: true },
      { id: "pass", label: "Password", placeholder: "Password", type: "text" },
      { id: "enc", label: "Encryption", type: "select", options: ["WPA", "WEP", "nopass"] },
    ],
    build: (d) => `WIFI:T:${d.enc || "WPA"};S:${d.ssid || ""};P:${d.enc === "nopass" ? "" : d.pass || ""};;`,
  },
  contact: {
    key: "contact",
    label: "Contact",
    icon: "👤",
    fields: [
      { id: "name", label: "Full name", placeholder: "Jane Doe", type: "text", required: true },
      { id: "org", label: "Organization", placeholder: "Company", type: "text" },
      { id: "phone", label: "Phone", placeholder: "+1 555 123 4567", type: "tel" },
      { id: "email", label: "Email", placeholder: "jane@example.com", type: "email" },
    ],
    build: (d) =>
      `BEGIN:VCARD\nVERSION:3.0\nFN:${d.name || ""}\nORG:${d.org || ""}\nTEL:${d.phone || ""}\nEMAIL:${d.email || ""}\nEND:VCARD`,
  },
  maps: {
    key: "maps",
    label: "Maps",
    icon: "📍",
    fields: [{ id: "q", label: "Address or place", placeholder: "1600 Amphitheatre Pkwy", type: "text", required: true }],
    build: (d) => `https://maps.google.com/?q=${encodeURIComponent(d.q || "")}`,
  },
  event: {
    key: "event",
    label: "Event",
    icon: "📅",
    fields: [
      { id: "title", label: "Event title", placeholder: "Product Launch", type: "text", required: true },
      { id: "location", label: "Location", placeholder: "San Francisco, CA", type: "text" },
      { id: "start", label: "Start", type: "datetime-local" },
      { id: "end", label: "End", type: "datetime-local" },
    ],
    build: (d) =>
      `BEGIN:VEVENT\nSUMMARY:${d.title || ""}\nLOCATION:${d.location || ""}\nDTSTART:${formatICSDate(d.start)}\nDTEND:${formatICSDate(d.end)}\nEND:VEVENT`,
  },
  upi: {
    key: "upi",
    label: "UPI",
    icon: "💳",
    fields: [
      { id: "pa", label: "UPI ID", placeholder: "name@bank", type: "text", required: true },
      { id: "pn", label: "Payee name", placeholder: "Jane Doe", type: "text" },
      { id: "am", label: "Amount", placeholder: "0.00", type: "number" },
    ],
    build: (d) =>
      `upi://pay?pa=${encodeURIComponent(d.pa || "")}&pn=${encodeURIComponent(d.pn || "")}&am=${encodeURIComponent(d.am || "")}&cu=INR`,
  },
  social: {
    key: "social",
    label: "Social",
    icon: "🔗",
    fields: [{ id: "url", label: "Profile URL", placeholder: "https://instagram.com/you", type: "url", required: true }],
    build: (d) => d.url || "https://instagram.com",
  },
};

export function buildContent(type: QRTypeKey, data: FieldValues): string {
  return QR_TYPES[type].build(data);
}

export function qualityFor(
  text: string,
  level: string,
): { label: string; tone: "success" | "warning" | "danger" } {
  const len = text.length;
  if ((level === "H" && len < 400) || len < 500) return { label: "Excellent", tone: "success" };
  if (len < 900) return { label: "Good", tone: "warning" };
  return { label: "Dense — test before printing", tone: "danger" };
}