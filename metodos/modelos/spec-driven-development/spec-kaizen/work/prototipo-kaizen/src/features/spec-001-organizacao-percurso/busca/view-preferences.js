import { createJsonStorage } from '@/lib/json-storage.js';
const KEY = 'kaizen-prototype-v12-preferences';
export function createPreferences(getStorage) {
  const storage = createJsonStorage(KEY, getStorage);
  return {
    loadAreaView: () =>
      storage.read().value?.areaView === 'table' ? 'table' : 'grid',
    saveAreaView: (areaView) =>
      storage.write({ areaView: areaView === 'table' ? 'table' : 'grid' }),
  };
}
