import Image from "next/image";

/**
 * Stylised browser window naming a website project by its URL and monogram or logo.
 * Used where no screenshot is bundled with the site yet.
 */
export function BrowserMockup({
  url,
  name,
  tagline,
  monogram,
  logo,
  surfaceClass,
}: {
  url: string;
  name: string;
  tagline: string;
  monogram: string;
  logo?: string;
  surfaceClass?: string;
}) {
  return (
    <div className="relative mx-auto w-full max-w-md">
      <div className="absolute -inset-5 rounded-[2rem] bg-gradient-to-tr from-navy-700/15 to-apricot-500/15 blur-2xl pointer-events-none" />
      <div className="relative rounded-2xl overflow-hidden bg-white border border-ink-950/10 shadow-[0_24px_54px_-22px_rgba(17,24,39,0.22)]">
        <div className="flex items-center gap-2 px-4 py-3 bg-pearl border-b border-ink-950/[0.08]">
          <span className="w-2.5 h-2.5 rounded-full bg-ink-950/15" />
          <span className="w-2.5 h-2.5 rounded-full bg-ink-950/15" />
          <span className="w-2.5 h-2.5 rounded-full bg-ink-950/15" />
          <span className="ml-3 flex-1 truncate rounded-md bg-white px-3 py-1 text-[11px] font-mono text-ink-500 border border-ink-950/[0.08]">
            {url}
          </span>
        </div>
        <div
          className={`aspect-[16/10] flex flex-col items-center justify-center text-center px-8 ${
            surfaceClass ?? "bg-gradient-to-br from-rose-50 via-white to-sand/60"
          }`}
        >
          {logo ? (
            <div className="w-16 h-16 rounded-2xl overflow-hidden shadow-lg border border-ink-950/10 mb-4">
              <Image src={logo} alt={name} width={64} height={64} className="w-full h-full object-cover" />
            </div>
          ) : (
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-rose-500 to-apricot-500 text-white font-display text-2xl font-bold flex items-center justify-center shadow-lg mb-4">
              {monogram}
            </div>
          )}
          <div className="font-display text-lg font-bold text-ink-950">{name}</div>
          <div className="text-xs text-ink-500 mt-1 max-w-xs">{tagline}</div>
        </div>
      </div>
    </div>
  );
}
