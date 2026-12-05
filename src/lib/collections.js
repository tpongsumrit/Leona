import { demoCollections } from './demo.js';

// Only this generated local catalog can override the public demo.
const local = import.meta.glob('./generated/albums.json', { eager: true, import: 'default' });
export const collections = local['./generated/albums.json'] ?? demoCollections;
