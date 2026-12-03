import { defineEngine } from 'e2e/engine';

// An engine that opens nothing: these tests only use value matchers and never read the screen.
export default {
  targets: [
    {
      name: 'none',
      platform: 'custom',
      engine: defineEngine({
        name: 'none',
        version: '1',
        spiVersion: 1,
        observe: async () => {
          throw new Error('these tests never read the screen');
        },
      }),
    },
  ],
  cache: 'off',
};
