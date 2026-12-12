import { Headset, Phone, ShieldCheck } from 'lucide-react';
import { MinistryLogo, NersiLogo, PartnerLogo } from './Logos';

const CONTACTS = [
  { name: 'ALAT by Wema', number: '0803 900 3700', href: 'tel:08039003700' },
  { name: 'MoMo PSB', number: '671 or 0803 106 7100', href: 'tel:08031067100' },
  { name: 'NairaGram', number: '0201 330 0880 / 0881', href: 'tel:02013300880' },
];

export default function Help() {
  return (
    <section className="bg-emerald-50 py-16 sm:py-20" id="help">
      <div className="mx-auto max-w-6xl px-4">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
            We're here to help
          </p>
          <h2 className="mx-auto mt-2 max-w-2xl text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Questions about your money? Talk to us.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-gray-600">
            For wallet and payment questions, contact your provider. For
            questions about the programme itself, call the NERSI help line.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CONTACTS.map((c) => (
            <a
              key={c.name}
              href={c.href}
              className="flex items-center gap-4 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition hover:border-emerald-300 hover:shadow-md"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                <Phone className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="leading-tight">
                <p className="font-bold text-gray-900">{c.name}</p>
                <p className="mt-1 text-sm text-emerald-700 underline underline-offset-2">{c.number}</p>
              </div>
            </a>
          ))}
        </div>

        <a
          href="tel:07000222222"
          className="mt-8 flex flex-col items-center gap-4 rounded-2xl bg-emerald-900 p-8 text-center text-emerald-50 sm:flex-row sm:text-left"
        >
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-800">
            <Headset className="h-6 w-6 text-emerald-300" aria-hidden="true" />
          </div>
          <div>
            <p className="text-lg font-bold">NERSI programme help line</p>
            <p className="mt-1 text-sm text-emerald-200">
              Call <span className="font-mono font-bold text-white underline underline-offset-2">0700-022-2222</span> — free, confidential, and open to every question or complaint.
            </p>
          </div>
        </a>

        <div className="mt-14 rounded-3xl border border-gray-200 bg-white p-8 shadow-sm sm:p-10">
          <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
            Who delivers it
          </p>
          <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center">
            <MinistryLogo className="h-14 w-14 shrink-0" />
            <h3 className="max-w-xl text-xl font-bold leading-snug text-gray-900 sm:text-2xl">
              Delivered with the Federal Ministry of Humanitarian Affairs and
              Poverty Reduction
            </h3>
          </div>
          <p className="mt-4 max-w-3xl leading-relaxed text-gray-600">
            The Ministry leads the programme on behalf of the Federal
            Government: it oversees beneficiary selection from verified national
            records, works with licensed payment providers to deliver support to
            mobile wallets, partners with an independent verification agent to
            confirm every payment reaches the right person, and runs a dedicated
            contact centre for questions and complaints.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <PartnerLogo name="ALAT" sub="Wema Bank" tone="bg-emerald-700" />
            <PartnerLogo name="MoMo" sub="MoMo PSB" tone="bg-amber-500" />
            <PartnerLogo name="NairaGram" sub="Mobile wallet" tone="bg-sky-700" />
            <div className="flex items-center gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3">
              <ShieldCheck className="h-5 w-5 text-emerald-700" aria-hidden="true" />
              <p className="text-sm font-semibold text-emerald-900">
                Independent verification on every payment
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
