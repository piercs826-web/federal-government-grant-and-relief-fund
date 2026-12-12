import { Phone } from 'lucide-react';
import { MinistryLogo, NersiLogo } from './Logos';

export default function Footer() {
  return (
    <footer className="bg-emerald-950 py-12 text-emerald-200">
      <div className="mx-auto max-w-6xl px-4">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <NersiLogo />
            <div className="leading-tight">
              <p className="text-sm font-bold text-white">NERSI</p>
              <p className="text-xs">National Emergency Relief and Stabilisation Intervention</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <MinistryLogo />
            <p className="max-w-[16rem] text-xs leading-snug">
              Federal Ministry of Humanitarian Affairs and Poverty Reduction
            </p>
          </div>
        </div>

        <nav className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm" aria-label="Footer">
          <a href="#about" className="hover:text-white">About</a>
          <a href="#how" className="hover:text-white">How it works</a>
          <a href="#check" className="hover:text-white">Stay safe</a>
          <a href="#faq" className="hover:text-white">Questions</a>
          <a href="#help" className="hover:text-white">Help</a>
        </nav>

        <a
          href="tel:07000222222"
          className="mt-8 inline-flex items-center gap-2 rounded-lg border border-emerald-800 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-900"
        >
          <Phone className="h-4 w-4" aria-hidden="true" />
          Help line: 0700-022-2222
        </a>

        <div className="mt-8 border-t border-emerald-900 pt-6 text-xs text-emerald-400">
          <p>
            NERSI is free. No official will ever ask for money, your PIN or your
            OTP. Report anything that looks wrong to the help line.
          </p>
        </div>
      </div>
    </footer>
  );
}
