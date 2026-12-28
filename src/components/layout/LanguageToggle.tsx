"use client";

export function LanguageToggle() {
  function toggle() {
    const next = document.documentElement.dataset.lang === "sw" ? "en" : "sw";
    document.documentElement.dataset.lang = next;
    try {
      localStorage.setItem("kypher-lang", next);
    } catch {}
  }

  return (
    <button type="button" onClick={toggle} className="rounded-md border border-white/50 px-2 py-1 text-sm font-semibold sm:order-last sm:ml-3">
      <span className="lang-en">Kiswahili</span>
      <span className="lang-sw">English</span>
    </button>
  );
}
