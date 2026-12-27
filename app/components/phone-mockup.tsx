import Image from "next/image";
import { IconType } from "react-icons";

/**
 * Stylised phone frame that presents a mobile app by its icon, name, and
 * real feature list. Used where no store screenshots are bundled with the site.
 */
export function PhoneMockup({
  icon,
  name,
  subtitle,
  features,
  dark = true,
}: {
  icon: string;
  name: string;
  subtitle: string;
  features: { Icon: IconType; label: string }[];
  dark?: boolean;
}) {
  return (
    <div className="relative mx-auto w-[224px]">
      <div className="absolute -inset-6 rounded-[3rem] bg-gradient-to-tr from-navy-700/20 to-apricot-500/15 blur-2xl pointer-events-none" />
      <div
        className={`relative rounded-[2.4rem] p-2 shadow-[0_28px_60px_-20px_rgba(17,24,39,0.3)] ${
          dark ? "bg-ink-950 ring-1 ring-ink-950/10" : "bg-ink-900"
        }`}
      >
        <div className="relative rounded-[2rem] overflow-hidden bg-gradient-to-b from-pearl to-white aspect-[9/19]">
          <div className="absolute top-2 left-1/2 -translate-x-1/2 w-20 h-5 rounded-full bg-ink-950" />
          <div className="pt-12 px-4 flex flex-col items-center text-center">
            <div className="w-14 h-14 rounded-2xl bg-white shadow-md border border-ink-950/[0.08] flex items-center justify-center p-1.5 mb-3">
              <Image src={icon} alt={`${name} app icon`} width={44} height={44} />
            </div>
            <div className="font-display text-[13px] font-bold text-ink-950 leading-tight">{name}</div>
            <div className="text-[10px] text-ink-500 mt-0.5 mb-4">{subtitle}</div>
            <div className="w-full space-y-1.5">
              {features.map(({ Icon, label }) => (
                <div
                  key={label}
                  className="flex items-center gap-2 rounded-xl bg-white border border-ink-950/[0.07] px-2.5 py-2 text-left"
                >
                  <span className="w-6 h-6 rounded-lg bg-peach text-apricot-600 flex items-center justify-center shrink-0">
                    <Icon className="w-3.5 h-3.5" />
                  </span>
                  <span className="text-[10.5px] font-medium text-ink-700 leading-tight">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
