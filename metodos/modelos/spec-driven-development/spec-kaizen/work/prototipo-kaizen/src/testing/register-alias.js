import { registerHooks } from 'node:module';
const sourceRoot = new URL('../', import.meta.url);
registerHooks({
  resolve(specifier, context, nextResolve) {
    return nextResolve(
      specifier.startsWith('@/')
        ? new URL(specifier.slice(2), sourceRoot).href
        : specifier,
      context,
    );
  },
});
