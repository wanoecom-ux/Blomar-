import { manualProvider } from './manual.js';
import { shopifyProvider } from './shopify.js';
import { httpProvider } from './http.js';

export function createProvider(config) {
  switch (config.provider) {
    case 'manual':
      return manualProvider();
    case 'shopify':
      return shopifyProvider(config.shopify);
    case 'http':
      return httpProvider(config);
    default:
      throw new Error(`unknown PROVIDER "${config.provider}" (use manual | shopify | http)`);
  }
}
