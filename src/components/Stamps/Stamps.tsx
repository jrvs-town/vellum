import './Stamps.css';
import rollsBy from '../../../docs/branding/rolls-by-randsum.svg?raw';
import { JrvsWorksStamp } from '@srdtown/ui/react/jrvs-works-stamp';
import { showStamps } from './showStamps';

/**
 * The family stamps on every setup screen: JRVS.works (from @srdtown/ui) and
 * Rolls by RANDSUM, since Vellum's dice roll through RANDSUM. They sit in the
 * setup bar, so they take no room of their own. Plain links: nothing loads
 * from the network. Each opens in a new tab, so setup and the camera stay
 * put; inside the OBS source, where a link would replace the overlay, they
 * are left out.
 */
export function Stamps() {
  if (!showStamps()) return null;
  return (
    <div className="stamps">
      <JrvsWorksStamp target="_blank" />
      <RollsByRandsum />
    </div>
  );
}

/** The Rolls by RANDSUM stamp, inked in currentColor. Swap for <randsum-rolls-by> once @randsum/ui ships it. */
function RollsByRandsum() {
  return (
    <a
      className="stamps__rolls-by"
      href="https://randsum.dev"
      target="_blank"
      rel="noopener"
      dangerouslySetInnerHTML={{ __html: rollsBy }}
    />
  );
}
