import React, { useState } from "react";
import { Copy, Check } from "lucide-react";

interface Props {
  code: string;
  title?: string;
  editable?: boolean;
  onChange?: (val: string) => void;
  actionButton?: React.ReactNode;
  allowCopy?: boolean;
}

export function MacCodeWindow({
  code,
  title = "code.cpp",
  editable = false,
  onChange,
  actionButton,
  allowCopy = false, // Default to false based on user requirement
}: Props) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (!allowCopy) {
      alert("عذراً، نسخ الكود غير مسموح لضمان التعلم الفعال.");
      return;
    }
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-slate-900 rounded-2xl overflow-hidden flex flex-col border border-slate-700 shadow-xl w-full h-full min-w-0">
      {/* Header */}
      <div className="bg-slate-800 px-4 py-3 flex items-center justify-between border-b border-slate-700 shrink-0">
        <div className="flex gap-2 items-center z-10 pt-1">
          <div className="w-3 h-3 rounded-full bg-[#ff5f56]"></div>
          <div className="w-3 h-3 rounded-full bg-[#ffbd2e]"></div>
          <div className="w-3 h-3 rounded-full bg-[#27c93f]"></div>
        </div>
        <div
          className="text-slate-400 font-mono text-xs absolute left-1/2 -translate-x-1/2 line-clamp-1 max-w-[40%] text-center"
          dir="ltr"
        >
          {title}
        </div>
        <div className="flex items-center gap-2 z-10 w-fit">
          {actionButton}
          {(!editable && allowCopy) && (
            <button
              onClick={handleCopy}
              className="text-slate-400 hover:text-white transition gap-1 text-xs bg-slate-700/50 hover:bg-slate-600 px-2.5 py-1.5 rounded-md flex items-center"
            >
              {copied ? (
                <Check className="w-3.5 h-3.5 text-emerald-400" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
              <span className="hidden sm:inline">
                {copied ? "مكتمل" : "نسخ"}
              </span>
            </button>
          )}
        </div>
      </div>
      {/* Body */}
      {editable ? (
        <textarea
          className="flex-1 w-full bg-slate-900 text-blue-100 p-4 sm:p-6 font-mono text-sm leading-relaxed resize-none outline-none focus:ring-1 focus:ring-inset focus:ring-blue-500 transition min-h-[250px]"
          dir="ltr"
          value={code}
          onChange={(e) => onChange?.(e.target.value)}
          spellCheck={false}
        />
      ) : (
        <div className="p-4 sm:p-6 overflow-x-auto text-left flex-1" dir="ltr">
          <pre className="text-blue-100/90 font-mono text-[13px] leading-relaxed">
            <code>{code}</code>
          </pre>
        </div>
      )}
    </div>
  );
}
