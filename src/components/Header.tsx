import { useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { MinistryLogo, NersiLogo } from './Logos';

const NAV_LINKS = [
  { label: 'How it works', href: '#how' },
  { label: 'Stay safe', href: '#check' },
  { label: 'Other grants', href: '#grants' },
  { label: 'Questions', href: '#faq' },
  { label: 'Help', href: '#help' },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40" id="top">
      <div className="bg-emerald-950 text-emerald-50">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-2 text-xs sm:text-sm">
          <p className="flex items-center gap-2">
            <Phone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>
              Need help? Call{' '}
              <a href="tel:07000222222" className="font-semibold underline underline-offset-2 hover:text-white">
                0700-022-2222
              </a>
            </span>
          </p>
          <p className="hidden text-emerald-200 sm:block">
            National Emergency Relief and Stabilisation Intervention
          </p>
        </div>
      </div>

      <div className="border-b border-gray-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
          <a href="#top" className="flex items-center gap-3">
            <NersiLogo />
            <span className="hidden leading-tight sm:block">
              <span className="block text-sm font-bold text-gray-900">NERSI</span>
              <span className="block max-w-[16rem] text-[0.7rem] text-gray-500">
                Federal Ministry of Humanitarian Affairs and Poverty Reduction
              </span>
            </span>
          </a>

          <nav className="hidden items-center gap-6 md:flex" aria-label="Main">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-gray-600 transition-colors hover:text-emerald-700"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#help"
              className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-emerald-700"
            >
              Get help
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex items-center justify-center rounded-lg border border-gray-300 p-2 text-gray-700 md:hidden"
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {open && (
          <nav className="border-t border-gray-100 bg-white px-4 py-3 md:hidden" aria-label="Mobile">
            <ul className="space-y-1">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-lg px-3 py-2 text-sm font-medium text-gray-700 hover:bg-emerald-50 hover:text-emerald-800"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#help"
                  onClick={() => setOpen(false)}
                  className="mt-2 block rounded-lg bg-emerald-600 px-3 py-2 text-center text-sm font-semibold text-white"
                >
                  Get help
                </a>
              </li>
            </ul>
          </nav>
        )}
      </div>
    </header>
  );
}
