import { spawn } from 'node:child_process';
import assert from 'node:assert/strict';
import { once } from 'node:events';
const port = process.env.TEST_PORT || '4210';
const server = spawn(process.execPath, ['dist/veincare/server/server.mjs'], {
  env: { ...process.env, PORT: port },
  stdio: ['ignore', 'pipe', 'inherit'],
});
try {
  await once(server.stdout, 'data', { signal: AbortSignal.timeout(10000) });
  const get = (path) => fetch('http://localhost:' + port + path, { redirect: 'manual' });
  for (const lang of ['ar', 'en']) {
    const res = await get('/' + lang);
    assert.equal(res.status, 200);
    const html = await res.text();
    for (const token of [
      'lang="' + lang + '"',
      lang === 'ar' ? 'مستشفاك بالكامل' : 'Your entire hospital',
      'rel="canonical"',
      'hreflang="x-default"',
      'https://hmssys.com/' + lang,
      'application/ld+json',
      'og:image',
      'twitter:card',
      'campus.webp',
    ])
      assert.ok(html.includes(token), token);
    assert.equal((html.match(/<h1/g) || []).length, 1);
    for (const page of ['modules', 'tour', 'integrations', 'faq', 'demo']) {
      const path = '/' + lang + '/' + page;
      const response = await get(path);
      assert.equal(response.status, 200);
      const content = await response.text();
      assert.equal((content.match(/<h1/g) || []).length, 1);
      assert.ok(content.includes('href="https://hmssys.com' + path + '"'), path);
      assert.ok(content.includes('hreflang="x-default"'));
      if (page === 'modules') assert.equal((content.match(/class="module"/g) || []).length, 18);
    }
    assert.equal((await get('/' + lang + '/home')).headers.get('location'), '/' + lang);
  }
  assert.equal((await get('/')).headers.get('location'), '/ar');
  assert.equal((await get('/missing')).status, 404);
  assert.match(await (await get('/robots.txt')).text(), /sitemap.xml/);
  assert.match(await (await get('/sitemap.xml')).text(), /hmssys.com\/en/);
  console.log('SSR and SEO checks passed');
} finally {
  server.kill();
}
