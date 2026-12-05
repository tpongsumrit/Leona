import { error } from '@sveltejs/kit';
import { collections } from '../../../lib/collections.js';

export const entries = () => collections.map(({ slug }) => ({ folder: slug }));
export function load({ params }) {
  const album = collections.find(album => album.slug === params.folder);
  if (!album) error(404, 'Unknown collection');
  return { album };
}
