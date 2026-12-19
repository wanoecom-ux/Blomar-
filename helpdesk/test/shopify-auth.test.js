// Client credentials sign-in: one token request, cached, renewed after a 401.
process.env.DB_FILE = ':memory:';
process.env.NODE_ENV = 'test';
process.env.SHOPIFY_STORE_DOMAIN = 'test-shop.myshopify.com';
process.env.SHOPIFY_CLIENT_ID = 'cid';
process.env.SHOPIFY_CLIENT_SECRET = 'secret';
delete process.env.SHOPIFY_ADMIN_TOKEN;
const { test } = await import('node:test');
const assert = (await import('node:assert/strict')).default;
const shopify = await import('../server/shopify.js');

test('exchanges credentials once, reuses the token, renews after 401', async () => {
  const calls = []; let tokens = 0, reject = false;
  globalThis.fetch = async (url, opts) => {
    calls.push(url);
    if (url.endsWith('/admin/oauth/access_token')) {
      const body = new URLSearchParams(opts.body);
      assert.equal(body.get('grant_type'), 'client_credentials');
      assert.equal(body.get('client_secret'), 'secret');
      return new Response(JSON.stringify({ access_token: `tok${++tokens}`, expires_in: 86399 }), { status: 200 });
    }
    if (reject) { reject = false; return new Response('{}', { status: 401 }); }
    assert.equal(opts.headers['X-Shopify-Access-Token'], `tok${tokens}`);
    return new Response(JSON.stringify({ data: { shop: { name: 'Blomar' } } }), { status: 200 });
  };
  assert.ok(shopify.shopifyConfigured());
  assert.equal((await shopify.gql('{ shop { name } }')).shop.name, 'Blomar');
  await shopify.gql('{ shop { name } }');
  assert.equal(tokens, 1);
  reject = true;
  await shopify.gql('{ shop { name } }');
  assert.equal(tokens, 2);
});

test('a bad secret gives a clear error', async () => {
  globalThis.fetch = async () => new Response(JSON.stringify({ error: 'invalid_client' }), { status: 400 });
  const fresh = await import(`../server/shopify.js?again=${Date.now()}`);
  await assert.rejects(fresh.gql('{ shop { name } }'), /Shopify sign-in failed \(400\): invalid_client/);
});
