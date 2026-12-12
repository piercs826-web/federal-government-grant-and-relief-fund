import { BadgeCheck, HandCoins, ShieldCheck } from 'lucide-react';
import { PartnerLogo } from './Logos';

const TRUST_BADGES = [
  { icon: HandCoins, label: 'Free to receive' },
  { icon: ShieldCheck, label: 'Consent comes first' },
  { icon: BadgeCheck, label: 'Payments independently verified' },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-emerald-50 via-white to-white">
      <div
        className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-emerald-100 blur-3xl"
        aria-hidden="true"
      />
      <div className="mx-auto max-w-6xl px-4 py-14 sm:py-20">
        <div className="max-w-3xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-emerald-800">
            Federal Government of Nigeria
          </p>
          <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight text-gray-900 sm:text-5xl">
            Relief that reaches{' '}
            <span className="text-emerald-600">every home.</span>
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-gray-600">
            ₦50,000 support for poor and vulnerable households, sent straight to
            your phone. No fees. No middlemen.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#how"
              className="rounded-xl bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700"
            >
              See how it works
            </a>
            <a
              href="#check"
              className="rounded-xl border border-emerald-600 px-6 py-3 text-sm font-semibold text-emerald-700 transition hover:bg-emerald-50"
            >
              How to spot a real message
            </a>
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
            {TRUST_BADGES.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-2 text-sm font-medium text-gray-700">
                <Icon className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                {label}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-14">
          <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">
            In partnership with
          </p>
          <div className="mt-3 flex flex-wrap gap-3">
            <PartnerLogo name="ALAT" sub="Wema Bank" tone="bg-emerald-700" />
            <PartnerLogo name="MoMo" sub="MoMo PSB" tone="bg-amber-500" />
            <PartnerLogo name="NairaGram" sub="Mobile wallet" tone="bg-sky-700" />
          </div>
        </div>
      </div>

    </section>
  );
}
