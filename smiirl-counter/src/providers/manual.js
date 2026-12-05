/**
 * Manual provider: the number is whatever you last set via the admin API
 * (POST /admin/number) or the scripts/set-number.sh helper. The server never
 * overwrites it on its own, so this is the right choice for a hand-driven sign
 * or while you wire up a real data source.
 */
export function manualProvider() {
  return {
    name: 'manual',
    needsRefresh: false,
    async fetchNumber() {
      return null; // never overrides the stored value
    },
  };
}
