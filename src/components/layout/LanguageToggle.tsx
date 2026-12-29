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
    <button type="button" onClick={toggle} aria-label="Change language / Badili lugha" className="ml-auto mr-1 flex size-9 shrink-0 items-center justify-center rounded-full border border-white/40 text-xs font-bold sm:order-last sm:ml-3 sm:mr-0">
      <span className="lang-en">SW</span>
      <span className="lang-sw">EN</span>
    </button>
  );
}
