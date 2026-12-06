import { useEffect } from 'react';

/**
 * Legitimate escape hatch for one-time external system synchronization on mount.
 * Follows the react-no-use-effect policy.
 */
export function useMountEffect(effect: () => void | (() => void)) {
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(effect, []);
}
