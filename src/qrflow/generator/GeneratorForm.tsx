import type { ChangeEvent } from "react";
import { QR_TYPES } from "../contentBuilders";
import type { FieldDef, FieldValues, QRTypeKey } from "../types";

interface Props {
  type: QRTypeKey;
  values: FieldValues;
  onChange: (id: string, value: string) => void;
}

const inputCls =
  "w-full bg-surface-2 border border-transparent rounded-xl px-4 py-3 text-[14px] text-ink placeholder:text-subtle transition-all duration-200 focus:bg-surface focus:border-brand focus:ring-4 focus:ring-brand/10 focus:outline-none";

function Field({
  field,
  value,
  onChange,
}: {
  field: FieldDef;
  value: string;
  onChange: (v: string) => void;
}) {
  const id = `f_${field.id}`;
  const commonProps = {
    id,
    value,
    onChange: (
      e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
    ) => onChange(e.target.value),
    className: inputCls,
  };

  return (
    <div>
      <label htmlFor={id} className="text-[13px] font-medium text-ink block mb-2">
        {field.label}
        {field.required && <span className="text-danger ml-0.5">*</span>}
      </label>
      {field.type === "textarea" ? (
        <textarea rows={3} placeholder={field.placeholder} {...commonProps} />
      ) : field.type === "select" ? (
        <select {...commonProps}>
          {field.options?.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      ) : (
        <input type={field.type} placeholder={field.placeholder} {...commonProps} />
      )}
    </div>
  );
}

export function GeneratorForm({ type, values, onChange }: Props) {
  const def = QR_TYPES[type];
  return (
    <div className="space-y-4">
      {def.fields.map((field) => (
        <Field
          key={field.id}
          field={field}
          value={values[field.id] ?? ""}
          onChange={(v) => onChange(field.id, v)}
        />
      ))}
    </div>
  );
}