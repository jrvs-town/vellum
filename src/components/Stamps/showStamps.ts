import { isInsideObs } from '../SetupWizard/obs';

/** Inside the OBS source a link would replace the overlay, so there are no stamps there. */
export function showStamps(): boolean {
  return !isInsideObs();
}
