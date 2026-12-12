import { ArrowUpRight, Megaphone } from 'lucide-react';
import AdBanner from './AdBanner';

interface Ad {
  title: string;
  text: string;
  cta: string;
  tone: string;
}

const ADS: Ad[] = [
  {
    title: 'Farm input support for rural households',
    text: 'Seedlings and fertiliser support for smallholder farmers ahead of the planting season.',
    cta: 'Learn more',
    tone: 'bg-lime-50 border-lime-200',
  },
  {
    title: 'Skills and trade training for young people',
    text: 'Free vocational training and starter toolkits for Nigerians aged 18–35.',
    cta: 'Learn more',
    tone: 'bg-sky-50 border-sky-200',
  },
  {
    title: 'Health insurance for vulnerable families',
    text: 'Low-cost coverage for basic care under the national health insurance initiative.',
    cta: 'Learn more',
    tone: 'bg-amber-50 border-amber-200',
  },
];

// 160x300 iframe banners
const BANNER_CONFIG = `atOptions = {
  'key' : '691fd76ffde9bd6fc93f2e4c89c36682',
  'format' : 'iframe',
  'height' : 300,
  'width' : 160,
  'params' : {}
};`;
const BANNER_SRC = 'https://bauval.org/22/691fd76ffde9bd6fc93f2e4c89c36682';

// Standalone pop/banner scripts (no atOptions config needed)
const WIDE_BANNER_SRC = 'https://bauval.org/14/2c5d8d21026357ec1bb58af939ccbd4c';
const EXTRA_BANNER_SRC = 'https://araplhn.org/4/1e95a5cad2e0507a84f6263c7f090354';

export default function AdSlot() {
  return (
    <section className="bg-gray-50 py-14 sm:py-16" id="notices">
      <div className="mx-auto max-w-6xl px-4">
        <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-gray-500">
          <Megaphone className="h-4 w-4" aria-hidden="true" />
          Notices and opportunities
        </p>
        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {ADS.map((ad) => (
            <article
              key={ad.title}
              className={`rounded-2xl border ${ad.tone} p-6 transition hover:shadow-md`}
            >
              <h3 className="text-base font-bold text-gray-900">{ad.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-600">{ad.text}</p>
              <a
                href="#help"
                className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-emerald-700 hover:text-emerald-800"
              >
                {ad.cta}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-6">
          <AdBanner src={BANNER_SRC} config={BANNER_CONFIG} />
          <AdBanner src={BANNER_SRC} config={BANNER_CONFIG} />
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-6">
          <AdBanner src={WIDE_BANNER_SRC} label="Advertisement banner" />
          <AdBanner src={EXTRA_BANNER_SRC} label="Advertisement banner" />
        </div>

        <p className="mt-4 text-xs text-gray-400">Sponsored notices</p>
      </div>
    </section>
  );
}
