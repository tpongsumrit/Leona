import { art } from './art.js';

const groups = [
  ['horizons', 'Horizons', ['orchard', 'tide', 'dusk']],
  ['pigments', 'Pigments', ['solstice', 'clay', 'ochre']],
  ['surfaces', 'Surfaces', ['lichen', 'chalk', 'lagoon']]
];

export const demoCollections = groups.map(([slug, title, ids]) => {
  const items = ids.map(id => art.find(item => item.id === id));
  return { slug, title, cover: items[0].img, items };
});
