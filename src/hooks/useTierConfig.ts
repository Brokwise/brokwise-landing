"use client";

import { useEffect, useState } from "react";

export type TierConfigResponse = {
  data?: {
    publicPromoBanner?: { enabled?: boolean; label?: string };
  };
};

export type TierConfigState = {
  data: TierConfigResponse | null;
  loading: boolean;
};

// Module-level cache: one request per page load, shared by every caller.
let inflight: Promise<TierConfigState> | null = null;
let resolved: TierConfigState | null = null;

function fetchTierConfig(): Promise<TierConfigState> {
  if (resolved) return Promise.resolve(resolved);
  if (inflight) return inflight;

  const base = process.env.NEXT_PUBLIC_API_BASE_URL;
  inflight = (
    base
      ? fetch(`${base}/admin/tier-config`).then((res) =>
          res.ok ? (res.json() as Promise<TierConfigResponse>) : null,
        )
      : Promise.resolve(null)
  )
    .catch(() => null)
    .then((data) => (resolved = { data, loading: false }));

  return inflight;
}

export function useTierConfig(): TierConfigState {
  const [state, setState] = useState<TierConfigState>(
    () => resolved ?? { data: null, loading: true },
  );

  useEffect(() => {
    let cancelled = false;
    fetchTierConfig().then((result) => {
      if (!cancelled) setState(result);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return state;
}
