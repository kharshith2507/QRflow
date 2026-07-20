import { useRef, useState, type DragEvent } from "react";
import { Upload, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface Props {
  logo: string | null;
  onChange: (dataUrl: string | null) => void;
}

export function LogoUpload({ logo, onChange }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragOver, setDragOver] = useState(false);
  const [fileName, setFileName] = useState("");

  function handleFile(file?: File | null) {
    if (!file || !file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = () => {
      onChange(reader.result as string);
      setFileName(file.name);
    };
    reader.readAsDataURL(file);
  }

  function onDrop(e: DragEvent<HTMLDivElement>) {
    e.preventDefault();
    setDragOver(false);
    handleFile(e.dataTransfer.files[0]);
  }

  return (
    <div>
      <label className="text-[13px] font-medium text-ink block mb-2">Logo</label>
      <div
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={onDrop}
        className={cn(
          "border border-dashed rounded-xl px-4 py-3 text-[13px] flex items-center gap-2.5 cursor-pointer transition-all duration-200",
          dragOver
            ? "border-brand bg-brand-soft"
            : "border-line bg-surface-2 hover:border-brand/40 hover:bg-hover",
        )}
      >
        <Upload className="w-4 h-4 text-muted-ink flex-shrink-0" strokeWidth={1.75} />
        <span className="truncate flex-1 text-muted-ink">
          {logo ? fileName || "Logo uploaded" : "Drop image or click to upload"}
        </span>
        {logo && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onChange(null);
              setFileName("");
              if (inputRef.current) inputRef.current.value = "";
            }}
            className="text-danger hover:opacity-70"
            aria-label="Remove logo"
          >
            <X className="w-4 h-4" strokeWidth={1.75} />
          </button>
        )}
      </div>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => handleFile(e.target.files?.[0])}
      />
    </div>
  );
}