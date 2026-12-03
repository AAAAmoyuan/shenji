import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const html = await readFile('dist/index.html', 'utf8');
for (const marker of ['class="hero"', 'class="metrics"', 'class="products-section"', 'class="solutions"', 'class="process-section"', 'class="about-overview"']) {
  assert.ok(html.includes(marker), `homepage missing ${marker}`);
}
assert.equal((html.match(/<h1\b/g) ?? []).length, 1, 'homepage must have one h1');
for (const href of ['/products/', '/solutions/', '/technology/', '/about/']) {
  assert.ok(html.includes(`href="${href}"`), `homepage missing ${href}`);
}
assert.ok(html.includes('global-footer'), 'homepage missing GlobalFooter');
console.log('Unified homepage structure passed.');
