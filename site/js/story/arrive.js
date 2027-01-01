export default { id: 'arrive', title: 'Out on the prairie', zone: undefined, hour: 'morning', stand: [92, 7], face: -Math.PI / 2, shots: [
  { id: 'air', say: 'Test line one.', min: 5, cam: [[900, 160, 700, 0, 0, 0, 46], [520, 90, 330, -40, 0, -40, 46]] },
  { id: 'door', say: 'Test line two.', min: 5, guide: { walk: [[104, 1.5], [60, 0]] }, cam: [[108, 1.7, 2.4, 60, 2.5, 0, 50], [70, 1.7, 1.6, 48, 2.2, 0, 50]] },
  { id: 'lobby', say: 'Test line three.', min: 5, guide: { at: [47, 0, 1.2] }, cam: [[53, 1.7, 3, 42, 1.6, -1, 52], [50.5, 1.65, 1.6, 44, 1.6, -1, 52]] },
  { id: 'hall', say: 'Test line four.', min: 5, guide: { walk: [[44, -52], [44, -60]] }, cam: [[44.4, 1.7, -49, 44, 1.6, -80, 55], [44.3, 1.7, -55, 44, 1.6, -90, 55]] },
] };
