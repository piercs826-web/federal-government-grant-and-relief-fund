interface AdBannerProps {
  src: string;
  config?: string;
  containerId?: string;
  label?: string;
}

let configuredAdScriptQueue = Promise.resolve();

export default function AdBanner({
  src,
  config,
  containerId,
  label = 'Advertisement',
}: AdBannerProps) {
  return (
    <div
      className="flex max-w-full items-center justify-center overflow-x-auto"
      aria-label={label}
      ref={(node) => {
        if (!node || node.dataset.injected === 'true') return;
        node.dataset.injected = 'true';

        if (config) {
          configuredAdScriptQueue = configuredAdScriptQueue.then(
            () =>
              new Promise<void>((resolve) => {
                const configScript = document.createElement('script');
                configScript.text = config;
                node.appendChild(configScript);

                const loaderScript = document.createElement('script');
                loaderScript.src = src;
                loaderScript.setAttribute('data-cfasync', 'false');
                loaderScript.onload = () => resolve();
                loaderScript.onerror = () => {
                  console.error(`Failed to load advertisement script: ${src}`);
                  resolve();
                };
                node.appendChild(loaderScript);
              }),
          );
          return;
        }

        if (containerId) {
          const adContainer = document.createElement('div');
          adContainer.id = containerId;
          node.appendChild(adContainer);
        }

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
