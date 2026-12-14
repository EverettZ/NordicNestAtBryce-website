import assert from 'node:assert/strict';
import { access, readFile } from 'node:fs/promises';
import { activities, bedrooms, photos, property, recommendations, soundtrack } from '../src/content';

assert.equal(property.bookingUrl, 'https://www.airbnb.com/rooms/1680455604549877304');
assert.equal(bedrooms.length, 4);
const required = ['exterior', 'living', 'deck', 'kitchen', 'library', 'game-room', 'theater', 'lake', ...bedrooms.map(room => room.id)];
for (const id of required) assert(photos.some(photo => photo.id === id), `Required photo missing: ${id}`);
assert.equal(new Set(photos.map(photo => photo.id)).size, photos.length, 'Duplicate photo IDs');
for (const photo of photos) {
  assert(photo.alt && photo.caption && photo.width > 0 && photo.height > 0, `Photo metadata incomplete: ${photo.id}`);
  await access(`public/${photo.src.replace(/^\.\//, '')}`);
  for (const source of photo.srcSet.split(',')) {
    const asset = source.trim().split(' ')[0];
    await access(`public/${asset.replace(/^\.\//, '')}`);
  }
}
for (const item of [...activities, ...recommendations]) assert.equal(new URL(item.url).protocol, 'https:');
const soundPath = soundtrack.src.replace(/^\.\//, '');
await access(`public/${soundPath}`);
await access(`dist/${soundPath}`);
const html = await readFile('dist/index.html', 'utf8');
assert(/<audio\b[^>]*preload="none"/.test(html), 'Soundtrack must use preload=none before playback is attempted');
assert(!/<audio\b[^>]*autoplay/.test(html), 'Autoplay must be coordinated in JavaScript so gain and rejected permission are handled');
assert(html.includes('For your ') && html.includes('whole circle.'), 'Production HTML must contain prerendered page content');
for (const id of ['the-home', 'at-home', 'your-stay', 'photos', 'explore', 'lake-laura']) assert(html.includes(`id="${id}"`), `Missing section: ${id}`);
assert(html.includes('private movie theater') && html.includes('separate apartment'));
assert(!/hero-postcard|adventure-landscape|whimsical-site/.test(html), 'The redesign must use its own visual identity');
assert(!html.includes('<!--app-html-->'));
assert(!html.includes('Original photography coming soon'), 'Production must not contain missing-photo placeholders');
assert.equal((html.match(/<h1[ >]/g) || []).length, 1, 'Exactly one primary heading');
assert(!html.includes('google-site-verification'), 'Do not reuse another property’s Search Console verification');
assert(!/Basecamp|Sara|putting green|planned.*sauna/i.test(html), 'Do not publish the source property’s identity or amenities');
assert(html.includes('14 guests') && html.includes('The Nordic Nest'));
for (const placement of ['header', 'hero', 'closing', 'mobile']) assert(html.includes(`data-booking-placement="${placement}"`));
if (process.env.SITE_URL) {
  const site = new URL(process.env.SITE_URL.endsWith('/') ? process.env.SITE_URL : `${process.env.SITE_URL}/`);
  assert((await readFile('dist/sitemap.xml', 'utf8')).includes(`<loc>${site.href}</loc>`));
  assert((await readFile('dist/robots.txt', 'utf8')).includes(new URL('sitemap.xml', site).href));
  assert(html.includes(`rel="canonical" href="${site.href}"`));
}
assert(!html.includes('adsbygoogle'), 'This site promotes the rental and must not load AdSense');
console.log(`Content and production checks passed: ${photos.length} photos, 4 bedrooms, ${activities.length + recommendations.length} activity links.`);
