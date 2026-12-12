import { ClipboardCheck, Info, Users } from 'lucide-react';

const GOOD_TO_KNOW = [
  'You cannot apply, and you cannot pay, to be added to the list.',
  'Not everyone is included in the first group — payments go out in phases.',
  'Your data is used only for this programme.',
];

export default function Eligibility() {
  return (
    <section className="bg-white py-16 sm:py-20" id="eligibility">
      <div className="mx-auto max-w-6xl px-4">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
              Who is eligible
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              How beneficiaries are selected
            </h2>
            <p className="mt-4 leading-relaxed text-gray-600">
              Households are selected from verified national identity records
              and the national social register, and screened so support reaches
              poor and vulnerable households first.
            </p>
            <div className="mt-6 flex items-start gap-3 rounded-2xl border border-emerald-100 bg-emerald-50 p-5">
              <ClipboardCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" aria-hidden="true" />
              <p className="text-sm leading-relaxed text-emerald-900">
                If you are selected, an SMS from one of the three payment
                providers tells you. There is no other route onto the list.
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-gray-50 p-6 sm:p-8">
            <h3 className="flex items-center gap-2 text-lg font-bold text-gray-900">
              <Info className="h-5 w-5 text-emerald-700" aria-hidden="true" />
              Good to know
            </h3>
            <ul className="mt-5 space-y-4">
              {GOOD_TO_KNOW.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <Users className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                  <span className="text-sm leading-relaxed text-gray-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
