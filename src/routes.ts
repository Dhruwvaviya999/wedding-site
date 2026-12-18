import { lazy } from 'react';

// Code-split pages. Only the card (Page 1) is in the first download.
const loadDetails = () => import('./pages/DetailsPage');

export const DetailsPage = lazy(loadDetails);
export const PrintPage = lazy(() => import('./pages/PrintPage'));
export const InviteLinkPage = lazy(() => import('./pages/InviteLinkPage'));

/** Warm the details page while the card animation plays. */
export function prefetchDetails(): Promise<unknown> {
  return loadDetails().catch(() => undefined);
}
