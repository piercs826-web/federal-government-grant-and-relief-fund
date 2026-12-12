interface LogoProps {
  className?: string;
}

export function NersiLogo({ className = 'h-10 w-10' }: LogoProps) {
  return (
    <div
      className={`${className} rounded-full bg-emerald-600 flex items-center justify-center text-white font-bold tracking-tight shadow-sm`}
      aria-hidden="true"
    >
      <span className="text-[0.65rem] leading-none">NERSI</span>
    </div>
  );
}

export function MinistryLogo({ className = 'h-10 w-10' }: LogoProps) {
  return (
    <div
      className={`${className} rounded-full border-2 border-emerald-700 bg-white flex flex-col items-center justify-center text-emerald-800`}
      aria-hidden="true"
    >
      <span className="text-[0.5rem] font-bold leading-none">FGN</span>
      <span className="text-[0.4rem] leading-none mt-0.5">FMHAPR</span>
    </div>
  );
}

interface PartnerLogoProps {
  name: string;
  sub: string;
  tone: string;
}

export function PartnerLogo({ name, sub, tone }: PartnerLogoProps) {
  return (
    <div className="flex items-center gap-2.5 rounded-xl border border-gray-200 bg-white px-4 py-3 shadow-sm">
      <div
        className={`h-9 w-9 shrink-0 rounded-lg ${tone} flex items-center justify-center text-white font-bold text-sm`}
        aria-hidden="true"
      >
        {name.charAt(0)}
      </div>
      <div className="leading-tight">
        <p className="text-sm font-bold text-gray-900">{name}</p>
        <p className="text-xs text-gray-500">{sub}</p>
      </div>
    </div>
  );
}
