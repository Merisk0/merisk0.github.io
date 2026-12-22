import type { APIRoute } from 'astro';
import { getPosts, postUrl } from '../utils';
import { SITE } from '../site';
import { getCollection } from 'astro:content';
import { postSlug } from '../utils';

const STATIC_PATHS = [
  '/',
  '/posts.html',
  '/tools/mirror-symmetry/',
  '/tools/gta-v-map/',
  '/years.html',
  '/map.html',
  '/search.html',
  '/archive.html',
  '/tags.html',
  '/status.html',
  '/pages.html',
  '/projects.html',
  '/series.html',
  '/links.html',
  '/now.html',
  '/uses.html',
  '/AboutMe.html',
];

export const GET: APIRoute = async () => {
  const posts = await getPosts();
  const translations = new Set((await getCollection('postsEn')).map(entry => entry.id));
  const pairs = [
    ...STATIC_PATHS.filter(url=>!url.startsWith('/tools/')).map(url=>[url,url==='/'?'/en.html':'/en'+url]),
    ...posts.filter(post => !post.data.protected && (translations.has(postSlug(post)) || translations.has(post.id)))
      .map(post => [postUrl(post), postUrl(post, 'en')]),
  ];
  const urls = [...new Set([...STATIC_PATHS, ...posts.map(post => postUrl(post)), ...pairs.flat()])];
  const escapeXml = (value: string) => value.replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' }[char]!));
  const absolute = (url: string) => escapeXml(new URL(url, SITE.url).href);
  const body = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...urls.map((url) => {
      const pair = pairs.find(items => items.includes(url));
      const alternates = pair ? `<xhtml:link rel="alternate" hreflang="zh-CN" href="${absolute(pair[0])}"/><xhtml:link rel="alternate" hreflang="en" href="${absolute(pair[1])}"/>` : '';
      return `  <url><loc>${absolute(url)}</loc>${alternates}</url>`;
    }),
    '</urlset>',
    '',
  ].join('\n');
  return new Response(body, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
