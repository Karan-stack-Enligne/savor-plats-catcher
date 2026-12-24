/**
 * The only place that registers the service worker (/sw.js, generated at build time
 * by vite-plugin-pwa). It runs on the real deployed site only: in development and in
 * editor previews a service worker would keep serving old files, so there it is
 * skipped and any worker left over from before is removed.
 */

const SERVICE_WORKER_PATH = "/sw.js";
const PREVIEW_PARENT_DOMAINS = [".lovable.app", ".gpt-eng.com", ".gptengineer.run"];
const PREVIEW_LABEL = /^(?:id-preview|preview)(?:-[a-z0-9]+)?--.+$/;
const DEV_PROJECT_LABEL = /^project--.+-dev$/;
const PREVIEW_ONLY_DOMAINS = ["lovableproject.com", "lovableproject-dev.com", "beta.lovable.dev"];

function isPreviewHost(hostname: string): boolean {
  const parent = PREVIEW_PARENT_DOMAINS.find((domain) => hostname.endsWith(domain));
  if (parent) {
    const firstLabel = hostname.split(".")[0] ?? "";
    if (PREVIEW_LABEL.test(firstLabel) || DEV_PROJECT_LABEL.test(firstLabel)) return true;
  }
  return PREVIEW_ONLY_DOMAINS.some(
    (domain) => hostname === domain || hostname.endsWith(`.${domain}`),
  );
}

function isInsideIframe(): boolean {
  try {
    return window.self !== window.top;
  } catch {
    return true;
  }
}

async function unregisterAppServiceWorkers(): Promise<void> {
  const registrations = await navigator.serviceWorker.getRegistrations();
  await Promise.all(
    registrations
      .filter((registration) => {
        const worker = registration.active ?? registration.waiting ?? registration.installing;
        return worker ? new URL(worker.scriptURL).pathname === SERVICE_WORKER_PATH : false;
      })
      .map((registration) => registration.unregister()),
  );
}

export async function registerServiceWorker(): Promise<void> {
  if (!("serviceWorker" in navigator)) return;

  const hostname = window.location.hostname.toLowerCase();
  const switchedOff = new URLSearchParams(window.location.search).get("sw") === "off";

  if (!import.meta.env.PROD || isInsideIframe() || isPreviewHost(hostname) || switchedOff) {
    await unregisterAppServiceWorkers();
    return;
  }

  const registration = await navigator.serviceWorker.register(SERVICE_WORKER_PATH);

  // Keep a copy of the current page so the app can still open without a connection.
  try {
    const cache = await caches.open(`workbox-runtime-${registration.scope}`);
    const path = window.location.pathname;
    if (!(await cache.match(path))) await cache.add(path);
  } catch {
    // Not critical: the page is cached on a later visit instead.
  }
}
