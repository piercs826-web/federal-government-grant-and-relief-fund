interface AdBannerProps {
  src: string;
  config?: string;
  label?: string;
}

// Injects the ad network's scripts into a container so the ad renders in place.
export default function AdBanner({ src, config, label = 'Advertisement' }: AdBannerProps) {
  return (
    <div
      className="flex items-center justify-center"
      aria-label={label}
      ref={(node) => {
        if (!node || node.dataset.injected === 'true') return;
        node.dataset.injected = 'true';

        if (config) {
          const configScript = document.createElement('script');
          configScript.text = config;
          node.appendChild(configScript);
        }

        const loaderScript = document.createElement('script');
        loaderScript.src = src;
        loaderScript.async = true;
        loaderScript.setAttribute('data-cfasync', 'false');
        node.appendChild(loaderScript);
      }}
    />
  );
}
