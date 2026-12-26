import { persistentAtom } from '@nanostores/persistent';

// used to store value for easter egg
export const easterEgg = persistentAtom('easter-egg', false, {
  encode: JSON.stringify,
  decode: JSON.parse,
});

