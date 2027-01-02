import { CAL } from "@/components/v2/content";

type CalApi = Awaited<
  ReturnType<typeof import("@calcom/embed-react")["getCalApi"]>
>;

let calPromise: Promise<CalApi> | null = null;
let calReady = false;

/**
 * Load and configure the Cal.com embed once. Safe to call repeatedly from
 * idle callbacks, hover/focus warmups, or button clicks.
 */
export function preloadCal(): Promise<CalApi> {
  if (!calPromise) {
    calPromise = import("@calcom/embed-react")
      .then(({ getCalApi }) => getCalApi({ namespace: CAL.namespace }))
      .then((cal) => {
        cal("ui", { hideEventTypeDetails: false, layout: "month_view" });
        calReady = true;
        return cal;
      })
      .catch((err) => {
        calPromise = null;
        calReady = false;
        throw err;
      });
  }
  return calPromise;
}

/**
 * Fallback for early taps before Cal's embed.js document click listener has
 * attached. Once loaded, Cal handles `data-cal-link` clicks natively; before
 * that, we await preloadCal() and open the modal imperatively.
 */
export function openCalOnEarlyClick(): void {
  if (calReady) return;
  const config = JSON.parse(CAL.config) as Record<string, string>;
  preloadCal()
    .then((cal) => {
      cal("modal", { calLink: CAL.link, config });
    })
    .catch(() => {});
}
