import { error } from '@sveltejs/kit';
import { art, studies } from '../../../lib/art.js';

export const entries = () => art.map(({ id }) => ({ id }));

export function GET({ params }) {
  const index = studies.findIndex(([id]) => id === params.id);
  if (index < 0) error(404, 'Unknown study');
  const [, , ink, middle, light] = studies[index];
  const height = art[index].height;
  const x = 160 + index * 47;
  const y = Math.round(height * .35);
  const lines = Array.from({ length: 14 }, (_, i) => {
    const row = height * .64 + i * 16;
    return '<path d="M-40 ' + row + ' Q230 ' + (row - 220 + index * 12) + ' 430 ' + row + ' T780 ' + (row - 15) + '"/>';
  }).join('');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 ${height}" width="720" height="${height}">
    <rect width="720" height="${height}" fill="${middle}"/>
    <circle cx="${x}" cy="${y}" r="112" fill="${light}"/>
    <path d="M0 ${y+140} Q260 ${y-15} 455 ${y+148} T720 ${y+82} V${height} H0Z" fill="${ink}"/>
    <g fill="none" stroke="${middle}" opacity=".55" stroke-width="2">${lines}</g></svg>`;
  return new Response(svg, { headers: { 'content-type': 'image/svg+xml' } });
}
