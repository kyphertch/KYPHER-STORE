// Both languages are in the page; CSS shows the chosen one, so pages stay static.
export function T({ en, sw }: { en: React.ReactNode; sw: React.ReactNode }) {
  return (
    <>
      <span className="lang-en">{en}</span>
      <span className="lang-sw" lang="sw">{sw}</span>
    </>
  );
}
