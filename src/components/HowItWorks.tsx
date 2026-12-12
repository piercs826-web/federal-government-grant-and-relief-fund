import { MessageSquareText, PhoneCall, Smartphone, Wallet } from 'lucide-react';
import { HelpLineButton } from './HelpLineButton';

const STEPS = [
  {
    icon: MessageSquareText,
    title: 'You get an SMS',
    text: 'A message arrives from ALAT, MoMo or NairaGram letting you know you were selected.',
  },
  {
    icon: PhoneCall,
    title: 'Reply YES',
    text: 'You consent to take part by dialling the code in the message. Nothing is paid without it.',
  },
  {
    icon: Smartphone,
    title: 'Your wallet opens',
    text: 'A mobile wallet is opened in your name, linked to your phone number and NIN.',
  },
  {
    icon: Wallet,
    title: 'Collect your cash',
    text: '₦50,000 is credited to the wallet. Cash out at a POS agent, at a bank, or spend it from the wallet.',
  },
];

export default function HowItWorks() {
  return (
    <section className="bg-emerald-50 py-16 sm:py-20" id="how">
      <div className="mx-auto max-w-6xl px-4">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
            How it works
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Four simple steps
          </h2>
        </div>

        <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map(({ icon: Icon, title, text }, i) => (
            <li
              key={title}
              className="relative rounded-2xl border border-emerald-100 bg-white p-6 shadow-sm"
            >
              <span
                className="absolute -top-3 left-6 flex h-7 w-7 items-center justify-center rounded-full bg-emerald-600 text-xs font-bold text-white"
                aria-hidden="true"
              >
                {i + 1}
              </span>
              <div className="mt-2 flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-base font-bold text-gray-900">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-600">{text}</p>
            </li>
          ))}
        </ol>

        <div className="mt-10 flex flex-col items-start gap-4 rounded-2xl border border-emerald-200 bg-white p-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm leading-relaxed text-gray-700">
            Missed the message or not sure what to do? Call the help line —
            support is free and confidential.
          </p>
          <HelpLineButton />
        </div>
      </div>
    </section>
  );
}
