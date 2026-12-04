import { createJsonStorage } from '@/lib/json-storage.js';
import { isState } from './state-validation.js';
export const STORAGE_KEY = 'kaizen-prototype-v12';

export function createRepository(getStorage) {
  const storage = createJsonStorage(STORAGE_KEY, getStorage);
  return {
    load() {
      const { value, available } = storage.read();
      return { state: isState(value) ? value : null, available };
    },
    save: (state) => storage.write(state),
  };
}
