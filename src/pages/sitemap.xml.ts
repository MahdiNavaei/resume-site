import type { APIRoute } from 'astro';
import { local } from '../site';

const pages = [
  '', 'fa/', 'fa/work/', 'fa/research/', 'work/', 'work/llm-gateway/', 'work/hybrid-recommender/',
  'research/', 'research/hospital-acquired-infection/', 'research/pm25-forecasting/',
  'writing/', 'writing/rare-event-evaluation/', 'cv/', 'contact/',
];

export const GET: APIRoute = ({ site }) => {
  const urls = pages.map((path) => '<url><loc>' + new URL(local(path), site) + '</loc></url>');
  return new Response(
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + urls.join('') + '</urlset>\n',
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
};
