/** Lazy browser storage adapter; failures leave the caller free to use session state. */
export function createJsonStorage(
  key,
  getStorage = () => globalThis.localStorage,
) {
  return {
    read() {
      let raw;
      try {
        raw = getStorage().getItem(key);
      } catch {
        return { value: null, available: false };
      }
      try {
        return { value: JSON.parse(raw), available: true };
      } catch {
        return { value: null, available: true };
      }
    },
    write(value) {
      try {
        getStorage().setItem(key, JSON.stringify(value));
        return true;
      } catch {
        return false;
      }
    },
  };
}
