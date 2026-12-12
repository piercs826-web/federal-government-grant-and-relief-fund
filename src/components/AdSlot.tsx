import AdBanner from './AdBanner';

const BANNER_SRC = 'https://bauval.org/21/f9799c9c9f8023b5dfd67290535c94ea';
const BANNER_CONTAINER_ID = 'container-f9799c9c9f8023b5dfd67290535c94ea';
const TALL_BANNER_CONFIG = `atOptions = {
  'key' : 'dbf758c066f19244d950001b5c9e4793',
  'format' : 'iframe',
  'height' : 300,
  'width' : 160,
  'params' : {}
};`;
const TALL_BANNER_SRC =
  'https://bauval.org/22/dbf758c066f19244d950001b5c9e4793';

export default function AdSlot() {
  return (
    <section className="bg-gray-50 py-14 sm:py-16" id="notices">
      <div className="mx-auto max-w-6xl px-4 text-center">
        <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
          Advertisement
        </p>
        <div className="mt-5 flex min-h-40 flex-wrap items-center justify-center gap-6">
          <AdBanner
            src={BANNER_SRC}
            containerId={BANNER_CONTAINER_ID}
            label="Advertisement banner"
          />
          <AdBanner
            src={TALL_BANNER_SRC}
            config={TALL_BANNER_CONFIG}
            label="Advertisement banner"
          />
        </div>
      </div>
    </section>
  );
}
