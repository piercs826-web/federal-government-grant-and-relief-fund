interface AdBannerProps {
  src: string;
  containerId: string;
  label?: string;
}

export default function AdBanner({
  src,
  containerId,
  label = 'Advertisement',
}: AdBannerProps) {
  return (
    <div
      className="flex items-center justify-center"
      aria-label={label}
      ref={(node) => {
        if (!node || node.dataset.injected === 'true') return;
        node.dataset.injected = 'true';

        const adContainer = document.createElement('div');
        adContainer.id = containerId;
        node.appendChild(adContainer);

        const loaderScript = document.createElement('script');
        loaderScript.src = src;
        loaderScript.async = true;
        loaderScript.setAttribute('fetchpriority', 'high');
        loaderScript.setAttribute('data-cfasync', 'false');
        node.appendChild(loaderScript);
      }}
    />
  );
}
