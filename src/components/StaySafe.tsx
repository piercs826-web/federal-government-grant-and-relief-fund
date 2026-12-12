import { CheckCircle2, ShieldAlert, XCircle } from 'lucide-react';
import { HelpLineButton } from './HelpLineButton';

const THREE_CHECKS = [
  'It comes from ALAT, MoMo or NairaGram — the only official senders.',
  'It only asks you to reply YES or dial your provider\u2019s own code.',
  'It never asks for money, your PIN, your OTP, or for you to click a link.',
];

const WARNINGS = [
  'Nobody will ever ask you for money to "release" your support.',
  'Never share your PIN, OTP or password — not even with an agent or an official.',
  'Messages only come from the three providers. Ignore any other sender.',
  'You never need to register, pay, or visit an office to be selected.',
];

export default function StaySafe() {
  return (
    <section className="bg-emerald-50 py-16 sm:py-20" id="check">
      <div className="mx-auto max-w-6xl px-4">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">Stay safe</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            This programme is free. Protect yourself.
          </h2>
          <p className="mt-4 leading-relaxed text-gray-600">
            If something feels wrong, stop. Call the help line first — before
            you reply, dial, or share anything.
          </p>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
            <h3 className="text-lg font-bold text-gray-900">
              Is your message real? Check three things
            </h3>
            <ul className="mt-5 space-y-4">
              {THREE_CHECKS.map((check, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />
                  <span className="text-sm leading-relaxed text-gray-700">{check}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 rounded-xl bg-emerald-50 p-4 text-sm leading-relaxed text-emerald-900">
              If any of the three is not true, don't reply. Call the help line
              and ask first.
            </p>
          </div>

          <div className="rounded-2xl border border-red-100 bg-white p-6 shadow-sm sm:p-8">
            <h3 className="flex items-center gap-2 text-lg font-bold text-gray-900">
              <ShieldAlert className="h-5 w-5 text-red-600" aria-hidden="true" />
              Never forget
            </h3>
            <ul className="mt-5 space-y-4">
              {WARNINGS.map((warning, i) => (
                <li key={i} className="flex items-start gap-3">
                  <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-500" aria-hidden="true" />
                  <span className="text-sm leading-relaxed text-gray-700">{warning}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start gap-4 rounded-2xl bg-emerald-900 p-6 text-emerald-50 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <p className="text-sm leading-relaxed">
            Not sure about a message, a call, or an agent? Stop and ask us
            first. It costs nothing.
          </p>
          <HelpLineButton />
        </div>
      </div>
    </section>
  );
}
