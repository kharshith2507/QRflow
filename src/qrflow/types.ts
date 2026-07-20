export type QRTypeKey =
  | "website"
  | "text"
  | "email"
  | "phone"
  | "sms"
  | "whatsapp"
  | "wifi"
  | "contact"
  | "maps"
  | "event"
  | "upi"
  | "social";

export type ErrorCorrectionLevel = "L" | "M" | "Q" | "H";

export type FieldType =
  | "text"
  | "url"
  | "email"
  | "tel"
  | "number"
  | "textarea"
  | "select"
  | "datetime-local";

export interface FieldDef {
  id: string;
  label: string;
  placeholder?: string;
  type: FieldType;
  required?: boolean;
  options?: string[];
}

export type FieldValues = Record<string, string>;

export interface QRTypeDef {
  key: QRTypeKey;
  label: string;
  icon: string;
  fields: FieldDef[];
  build: (data: FieldValues) => string;
}

export interface QRCustomization {
  fgColor: string;
  bgColor: string;
  transparent: boolean;
  size: number;
  margin: number;
  errorLevel: ErrorCorrectionLevel;
  logo: string | null;
}

export interface QRHistoryItem {
  id: string;
  type: QRTypeKey;
  thumbnail: string;
  createdAt: number;
}

export interface Template {
  id: string;
  name: string;
  icon: string;
  type: QRTypeKey;
  data: FieldValues;
}