import { AlertTriangle, Banknote } from 'lucide-react';

const PROVIDERS = [
  {
    name: 'ALAT',
    detail: 'Digital bank by Wema Bank',
    code: '*945*23#',
    tone: 'bg-emerald-700',
    withdraw: 'Dial *945*23*Account Number*Amount# from your registered phone, or visit any Wema Bank branch.',
  },
  {
    name: 'MoMo',
    detail: 'MoMo PSB — mobile money',
    code: '*671*0#',
    tone: 'bg-amber-500',
    withdraw: 'Visit any MoMo or POS agent, dial *671*0#, or use the official MoMo NG App.',
  },
  {
    name: 'NairaGram',
    detail: 'Mobile wallet',
    code: '*726*00#',
    tone: 'bg-sky-700',
    withdraw: 'Dial *726*00# and follow the steps to cash out.',
  },
];

export default function Providers() {
  return (
    <section className="bg-white py-16 sm:py-20" id="collect">
      <div className="mx-auto max-w-6xl px-4">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
            Collecting your money
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Getting your ₦50,000
          </h2>
          <p className="mt-4 leading-relaxed text-gray-600">
            When your wallet is credited, your payment provider sends you an SMS
            with simple instructions. Use the code for the provider named in
            your message.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {PROVIDERS.map((p) => (
            <div
              key={p.name}
              className="flex flex-col rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition hover:shadow-md"
            >
              <div className="flex items-center gap-3">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-lg ${p.tone} font-bold text-white`}
                  aria-hidden="true"
                >
                  {p.name.charAt(0)}
                </div>
                <div className="leading-tight">
                  <p className="font-bold text-gray-900">{p.name}</p>
                  <p className="text-xs text-gray-500">{p.detail}</p>
                </div>
              </div>

              <div className="mt-5 rounded-xl bg-gray-900 px-4 py-3 text-center">
                <p className="text-[0.65rem] uppercase tracking-wide text-gray-400">Dial to accept</p>
                <a
                  href={`tel:${p.code.replace(/#/g, '%23').replace(/\*/g, '*')}`}
                  className="mt-0.5 block font-mono text-lg font-bold text-emerald-400"
                >
                  {p.code}
                </a>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-gray-600">
                <span className="font-semibold text-gray-800">To withdraw: </span>
                {p.withdraw}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-5">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" aria-hidden="true" />
          <p className="text-sm leading-relaxed text-amber-900">
            <span className="font-semibold">
              <Banknote className="mr-1 inline h-4 w-4" aria-hidden="true" />
              Agents may only charge their normal cash-out fee.
            </span>{' '}
            Report anyone who asks for more — the programme never takes a cut.
          </p>
        </div>
      </div>
    </section>
  );
}
