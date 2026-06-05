import React from "react";

// Social pill button — used in hero + contact.
export function SealLink({ href, label, icon: Icon, light = false }) {
  if (light) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noreferrer noopener"
        className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-navy-900/20 bg-white hover:bg-navy-900 hover:text-white transition focus-ring"
        aria-label={label}
      >
        <Icon className="w-4 h-4" aria-hidden="true" />
        <span className="text-sm font-semibold tracking-wide">{label}</span>
      </a>
    );
  }
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer noopener"
      className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/60 bg-white/8 hover:bg-white hover:text-navy-900 text-white transition focus-ring"
      style={{ background: "rgba(255,255,255,0.08)" }}
      aria-label={label}
    >
      <Icon className="w-4 h-4" aria-hidden="true" />
      <span className="text-sm font-semibold tracking-wide">{label}</span>
    </a>
  );
}
