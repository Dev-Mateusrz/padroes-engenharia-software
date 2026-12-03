const KEY = 'kaizen-prototype-v12-preferences';
export function createPreferences(getStorage = () => globalThis.localStorage) {
  return {
    loadAreaView() {
      try {
        return JSON.parse(getStorage().getItem(KEY))?.areaView === 'table'
          ? 'table'
          : 'grid';
      } catch {
        return 'grid';
      }
    },
    saveAreaView(areaView) {
      try {
        getStorage().setItem(
          KEY,
          JSON.stringify({ areaView: areaView === 'table' ? 'table' : 'grid' }),
        );
      } catch {
        /* The choice still works for this session. */
      }
    },
  };
}
