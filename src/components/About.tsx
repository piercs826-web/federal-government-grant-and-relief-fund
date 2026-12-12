import { HandHeart, Landmark, ShieldCheck, Smartphone } from 'lucide-react';

const PILLARS = [
  {
    icon: HandHeart,
    title: 'Relief',
    text: 'Cash in hand when it matters most — during shocks and hard times.',
  },
  {
    icon: Smartphone,
    title: 'Reach',
    text: 'Support delivered through mobile phones, so help finds you wherever you are.',
  },
  {
    icon: ShieldCheck,
    title: 'Integrity',
    text: 'Only verified, consenting beneficiaries are paid. Nothing moves without your YES.',
  },
  {
    icon: Landmark,
    title: 'Proof',
    text: 'Independent checks on every payment cycle confirm the money reached the right person.',
  },
];

export default function About() {
  return (
    <section className="bg-white py-16 sm:py-20" id="about">
      <div className="mx-auto max-w-6xl px-4">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
            About the programme
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Support when households need it most
          </h2>
          <p className="mt-4 leading-relaxed text-gray-600">
            The Humanitarian Assistance Programme is the Federal Government's
            shock-responsive cash transfer for poor and vulnerable Nigerian
            households. Through NERSI, support is delivered straight to a mobile
            wallet — quickly, transparently, and at no cost to the household.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition hover:shadow-md"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-base font-bold text-gray-900">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-600">{text}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-2xl bg-emerald-900 px-6 py-8 text-emerald-50 sm:px-10">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-emerald-300">
            Our promise
          </h3>
          <ul className="mt-4 grid gap-3 sm:grid-cols-3">
            <li className="flex items-start gap-2 text-sm">
              <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" aria-hidden="true" />
              Nothing is paid without your consent.
            </li>
            <li className="flex items-start gap-2 text-sm">
              <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" aria-hidden="true" />
              Nothing is taken from your support — it arrives whole.
            </li>
            <li className="flex items-start gap-2 text-sm">
              <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" aria-hidden="true" />
              Nobody can sell you a place on the list.
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
