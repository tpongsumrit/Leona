// Original geometric studies. Coordinates and colors are intentionally independent of any photographs.
export const studies = [
  ['orchard', 'Orchard', '#192c28', '#78896b', '#e3bc80'],
  ['solstice', 'Solstice', '#482f28', '#be7950', '#ecce94'],
  ['tide', 'Tide', '#24333f', '#557685', '#cad8bd'],
  ['clay', 'Clay', '#483732', '#b98a73', '#f1d2ad'],
  ['lichen', 'Lichen', '#30372c', '#81916d', '#d5d29e'],
  ['dusk', 'Dusk', '#36303f', '#79677b', '#d6b8af'],
  ['chalk', 'Chalk', '#464842', '#b4afa2', '#e8dfc9'],
  ['ochre', 'Ochre', '#473727', '#ad8954', '#efd08d'],
  ['lagoon', 'Lagoon', '#1e3d3b', '#58887e', '#ced6a3']
];

export const art = studies.map(([id, title], i) => ({
  id, title, img: '/art/' + id, alt: title + ', abstract landscape study',
  width: 720, height: 840 + (i % 3) * 120
}));
