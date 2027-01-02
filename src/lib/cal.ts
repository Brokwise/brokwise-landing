import { CAL } from "@/components/v2/content";

type CalApi = Awaited<
  ReturnType<typeof import("@calcom/embed-react")["getCalApi"]>
>;

let calPromise: Promise<CalApi> | null = null;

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
        return cal;
      })
      .catch((err) => {
        calPromise = null;
        throw err;
      });
  }
  return calPromise;
}

/**
 * Always open the Cal.com booking modal imperatively (buttons omit data-cal-*
 * attributes so Cal's document click listener never opens a duplicate modal).
 * Cal's queue stub buffers this call even if embed.js is still downloading.
 */
export function openCalModal(): void {
  const config = JSON.parse(CAL.config) as Record<string, string>;
  preloadCal()
    .then((cal) => {
      cal("modal", { calLink: CAL.link, config });
    })
    .catch(() => {});
}
