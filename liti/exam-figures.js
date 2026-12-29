(function () {
  'use strict';

  const register = (id, raw) => window.SphereLab.registerStatic(id, raw);
  const sqrt3 = Math.sqrt(3);
  const sqrt2 = Math.SQRT2;

  register('2007-tianjin-li-12', {
    name: '长方体外接球',
    vertices: [
      ['A', [0, 0, 0]], ['B', [1, 0, 0]], ['C', [1, 2, 0]], ['D', [0, 2, 0]],
      ['A₁', [0, 0, 3]], ['B₁', [1, 0, 3]], ['C₁', [1, 2, 3]], ['D₁', [0, 2, 3]]
    ],
    faceIndices: [[0, 1, 2, 3], [4, 5, 6, 7], [0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7]],
    sphere: { center: [.5, 1, 1.5], R: Math.sqrt(14) / 2, type: 'circum' },
    aux: [{ from: [0, 0, 0], to: [1, 2, 3], label: '2R', labelAt: .22, labelOffset: [8, 8] }],
    centerOffset: [.5, 1, 1.5]
  });

  register('2011-newnational-li-15', {
    name: '球心与矩形构成四棱锥',
    vertices: [
      ['A', [-3, -sqrt3, 0]], ['B', [3, -sqrt3, 0]], ['C', [3, sqrt3, 0]], ['D', [-3, sqrt3, 0]],
      ['O', [0, 0, 2]]
    ],
    helperPoints: [{ name: 'M', p: [0, 0, 0] }],
    faceIndices: [[4, 0, 1], [4, 1, 2], [4, 2, 3], [4, 3, 0], [0, 1, 2, 3]],
    sphere: { center: [0, 0, 2], R: 4, type: 'circum' },
    aux: [
      { from: [0, 0, 2], to: [-3, -sqrt3, 0], label: 'R=4', labelOffset: [-11, -5] },
      { from: [0, 0, 2], to: [0, 0, 0], label: 'h=2', labelOffset: [8, 4] },
      { from: [0, 0, 0], to: [-3, -sqrt3, 0], label: 'r=2√3', labelOffset: [-22, 9] }
    ],
    rightAngles: [{ vertex: [0, 0, 0], a: [0, 0, 2], b: [-3, -sqrt3, 0], size: .34 }],
    labelOffsets: { O: [13, -8], M: [11, 13] },
    centerOffset: [0, 0, 2]
  });

  register('2012-liaoning-li-16', {
    name: '三条侧棱两两垂直的三棱锥与外接球',
    vertices: [['P', [0, 0, 0]], ['A', [2, 0, 0]], ['B', [0, 2, 0]], ['C', [0, 0, 2]]],
    helperPoints: [{ name: 'H', p: [2 / 3, 2 / 3, 2 / 3] }],
    faceIndices: [[0, 1, 2], [0, 2, 3], [0, 3, 1], [1, 2, 3]],
    sphere: { center: [1, 1, 1], R: sqrt3, type: 'circum' },
    aux: [
      { from: [1, 1, 1], to: [0, 0, 0], label: 'R=√3', labelOffset: [-58, 0] },
      { from: [1, 1, 1], to: [2 / 3, 2 / 3, 2 / 3], label: 'd', labelOffset: [25, 9] }
    ],
    rightAngles: [{ vertex: [2 / 3, 2 / 3, 2 / 3], a: [1, 1, 1], b: [2, 0, 0], size: .2 }],
    labelOffsets: { O: [15, -13], H: [-16, 15] },
    centerOffset: [1, 1, 1]
  });

  register('2013-liaoning-li-10', {
    name: '直三棱柱六顶点共球',
    vertices: [
      ['A', [0, 0, 0]], ['B', [3, 0, 0]], ['C', [0, 4, 0]],
      ['A₁', [0, 0, 12]], ['B₁', [3, 0, 12]], ['C₁', [0, 4, 12]]
    ],
    helperPoints: [{ name: 'M', p: [1.5, 2, 0] }],
    faceIndices: [[0, 1, 2], [3, 4, 5], [0, 1, 4, 3], [1, 2, 5, 4], [2, 0, 3, 5]],
    sphere: { center: [1.5, 2, 6], R: 6.5, type: 'circum' },
    aux: [
      { from: [1.5, 2, 6], to: [0, 4, 0], label: 'R=6.5', labelOffset: [34, 13] },
      { from: [1.5, 2, 6], to: [1.5, 2, 0], label: '6', labelOffset: [-17, 4] },
      { from: [1.5, 2, 0], to: [0, 4, 0], label: '2.5', labelOffset: [-10, 25] }
    ],
    rightAngles: [{ vertex: [1.5, 2, 0], a: [1.5, 2, 6], b: [0, 4, 0], size: .22 }],
    labelOffsets: { O: [-14, 17], M: [13, 12] },
    centerOffset: [1.5, 2, 6]
  });

  register('2013-newcurric2-wen-15', {
    name: '以棱锥顶点为球心的球面模型',
    vertices: [
      ['A', [-sqrt3 / 2, -sqrt3 / 2, 0]], ['B', [sqrt3 / 2, -sqrt3 / 2, 0]],
      ['C', [sqrt3 / 2, sqrt3 / 2, 0]], ['D', [-sqrt3 / 2, sqrt3 / 2, 0]],
      ['O', [0, 0, 3 * sqrt2 / 2]]
    ],
    helperPoints: [{ name: 'E', p: [0, 0, 0] }],
    faceIndices: [[4, 0, 1], [4, 1, 2], [4, 2, 3], [4, 3, 0], [0, 1, 2, 3]],
    sphere: { center: [0, 0, 3 * sqrt2 / 2], R: Math.sqrt(6), type: 'circum' },
    aux: [
      { from: [0, 0, 3 * sqrt2 / 2], to: [-sqrt3 / 2, -sqrt3 / 2, 0], label: 'R=√6', labelOffset: [-40, 4] },
      { from: [0, 0, 3 * sqrt2 / 2], to: [0, 0, 0], label: 'h', labelOffset: [10, 3] },
      { from: [0, 0, 0], to: [-sqrt3 / 2, -sqrt3 / 2, 0], label: 'r', labelOffset: [-8, -8] }
    ],
    rightAngles: [{ vertex: [0, 0, 0], a: [0, 0, 3 * sqrt2 / 2], b: [-sqrt3 / 2, -sqrt3 / 2, 0], size: .22 }],
    labelOffsets: { O: [12, -10], E: [13, 14] },
    centerOffset: [0, 0, 3 * sqrt2 / 2]
  });

  register('2015-newnational2-li-9', {
    name: '球面上的三条两两垂直半径',
    vertices: [['O', [0, 0, 0]], ['A', [6, 0, 0]], ['B', [0, 6, 0]], ['C', [0, 0, 6]]],
    faceIndices: [[0, 1, 2], [0, 2, 3], [0, 3, 1], [1, 2, 3]],
    sphere: { center: [0, 0, 0], R: 6, type: 'circum' },
    annotations: [{ p: [3.2, 0, 0], text: 'R', offset: [8, -8] }],
    labelOffsets: { O: [10, 17] },
    centerOffset: [0, 0, 0]
  });

  register('2016-newnational3-li-10', {
    name: '直三棱柱内的最大球',
    vertices: [
      ['A', [6, 0, 0]], ['B', [0, 0, 0]], ['C', [0, 8, 0]],
      ['A₁', [6, 0, 3]], ['B₁', [0, 0, 3]], ['C₁', [0, 8, 3]]
    ],
    helperPoints: [{ name: 'T', p: [1.5, 1.5, 3] }],
    faceIndices: [[0, 1, 2], [3, 4, 5], [0, 1, 4, 3], [1, 2, 5, 4], [0, 2, 5, 3]],
    sphere: { center: [1.5, 1.5, 1.5], R: 1.5, type: 'in' },
    tangents: [
      { p: [1.5, 1.5, 0], face: 0 }, { p: [1.5, 1.5, 3], face: 1 },
      { p: [1.5, 0, 1.5], face: 2 }, { p: [0, 1.5, 1.5], face: 3 }
    ],
    aux: [{ from: [1.5, 1.5, 1.5], to: [1.5, 1.5, 3], label: 'r=3/2', labelOffset: [8, -7] }],
    rightAngles: [{ vertex: [1.5, 1.5, 3], a: [1.5, 1.5, 1.5], b: [6, 0, 3], size: .3 }],
    labelOffsets: { O: [-15, 12], T: [-12, -8] },
    centerOffset: [3, 4, 1.5]
  });

  register('2017-tianjin-li-10', {
    name: '棱长为√3的正方体及其外接球',
    vertices: [
      ['A', [-sqrt3 / 2, -sqrt3 / 2, -sqrt3 / 2]], ['B', [sqrt3 / 2, -sqrt3 / 2, -sqrt3 / 2]],
      ['C', [sqrt3 / 2, sqrt3 / 2, -sqrt3 / 2]], ['D', [-sqrt3 / 2, sqrt3 / 2, -sqrt3 / 2]],
      ['A₁', [-sqrt3 / 2, -sqrt3 / 2, sqrt3 / 2]], ['B₁', [sqrt3 / 2, -sqrt3 / 2, sqrt3 / 2]],
      ['C₁', [sqrt3 / 2, sqrt3 / 2, sqrt3 / 2]], ['D₁', [-sqrt3 / 2, sqrt3 / 2, sqrt3 / 2]]
    ],
    faceIndices: [[0, 1, 2, 3], [4, 5, 6, 7], [0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7]],
    sphere: { center: [0, 0, 0], R: 1.5, type: 'circum' },
    aux: [{ from: [-sqrt3 / 2, -sqrt3 / 2, -sqrt3 / 2], to: [sqrt3 / 2, sqrt3 / 2, sqrt3 / 2], label: '2R=3', labelAt: .78, labelOffset: [10, -7] }],
    rightAngles: [{ vertex: [-sqrt3 / 2, sqrt3 / 2, -sqrt3 / 2], a: [-sqrt3 / 2, -sqrt3 / 2, -sqrt3 / 2], b: [sqrt3 / 2, sqrt3 / 2, sqrt3 / 2], size: .18 }],
    labelOffsets: { O: [11, 14] },
    centerOffset: [0, 0, 0]
  });

  register('2019-newnational1-li-12', {
    name: '可补成正方体的三棱锥及其外接球',
    vertices: [['P', [0, 0, 0]], ['A', [sqrt2, 0, 0]], ['B', [0, sqrt2, 0]], ['C', [0, 0, sqrt2]]],
    helperPoints: [{ name: 'E', p: [sqrt2 / 2, 0, 0] }, { name: 'F', p: [sqrt2 / 2, sqrt2 / 2, 0] }],
    faceIndices: [[0, 1, 2], [0, 2, 3], [0, 3, 1], [1, 2, 3]],
    sphere: { center: [sqrt2 / 2, sqrt2 / 2, sqrt2 / 2], R: Math.sqrt(1.5), type: 'circum' },
    aux: [
      { from: [sqrt2 / 2, 0, 0], to: [sqrt2 / 2, sqrt2 / 2, 0] },
      { from: [0, 0, sqrt2], to: [sqrt2 / 2, 0, 0] },
      { from: [sqrt2 / 2, sqrt2 / 2, sqrt2 / 2], to: [0, 0, 0], label: 'R', labelOffset: [-27, 6] }
    ],
    rightAngles: [{ vertex: [sqrt2 / 2, 0, 0], a: [0, 0, sqrt2], b: [sqrt2 / 2, sqrt2 / 2, 0], size: .17 }],
    labelOffsets: { O: [13, 12], E: [-14, 8] },
    centerOffset: [sqrt2 / 2, sqrt2 / 2, sqrt2 / 2]
  });

  register('2020-national1-li-10', {
    name: '球O与三角形ABC的外接圆O1',
    vertices: [['A', [2, 0, -2 * sqrt3]], ['B', [-1, sqrt3, -2 * sqrt3]], ['C', [-1, -sqrt3, -2 * sqrt3]]],
    helperPoints: [{ name: 'O₁', p: [0, 0, -2 * sqrt3] }],
    faceIndices: [],
    edges: [[0, 1], [1, 2], [2, 0]],
    sphere: { center: [0, 0, 0], R: 4, type: 'outer' },
    aux: [
      { from: [0, 0, 0], to: [2, 0, -2 * sqrt3], label: 'R=4', labelOffset: [8, -7] },
      { from: [0, 0, 0], to: [0, 0, -2 * sqrt3] },
      { from: [0, 0, -2 * sqrt3], to: [2, 0, -2 * sqrt3], label: 'r=2', labelOffset: [6, -3] }
    ],
    rightAngles: [{ vertex: [0, 0, -2 * sqrt3], a: [0, 0, 0], b: [2, 0, -2 * sqrt3], size: .25 }],
    labelOffsets: { O: [10, -8], 'O₁': [-31, 10] },
    centerOffset: [0, 0, 0]
  });

  register('2022-newgaokao2-7', {
    name: '正三棱台及其外接球',
    vertices: [
      ['A', [4, 0, 0]], ['B', [-2, 2 * sqrt3, 0]], ['C', [-2, -2 * sqrt3, 0]],
      ['A₁', [3, 0, 1]], ['B₁', [-1.5, 1.5 * sqrt3, 1]], ['C₁', [-1.5, -1.5 * sqrt3, 1]]
    ],
    helperPoints: [{ name: 'M', p: [0, 0, 0] }],
    faceIndices: [[0, 1, 2], [3, 4, 5], [0, 1, 4, 3], [1, 2, 5, 4], [2, 0, 3, 5]],
    sphere: { center: [0, 0, -3], R: 5, type: 'circum' },
    aux: [
      { from: [0, 0, -3], to: [4, 0, 0], label: 'R=5', labelOffset: [7, 12] },
      { from: [0, 0, -3], to: [0, 0, 0], label: '3', labelOffset: [-16, 9] },
      { from: [0, 0, 0], to: [4, 0, 0], label: '4', labelOffset: [1, 19] }
    ],
    rightAngles: [{ vertex: [0, 0, 0], a: [0, 0, -3], b: [4, 0, 0], size: .3 }],
    labelOffsets: { O: [12, 15], M: [-14, -8] },
    centerOffset: [0, 0, -3]
  });

  register('2022-newgaokao1-8', {
    name: '外接球半径为3时体积最大的正四棱锥',
    vertices: [['A', [-2, -2, -1]], ['B', [2, -2, -1]], ['C', [2, 2, -1]], ['D', [-2, 2, -1]], ['P', [0, 0, 3]]],
    helperPoints: [{ name: 'M', p: [0, 0, -1] }],
    faceIndices: [[4, 0, 1], [4, 1, 2], [4, 2, 3], [4, 3, 0], [0, 1, 2, 3]],
    sphere: { center: [0, 0, 0], R: 3, type: 'circum' },
    aux: [
      { from: [0, 0, 0], to: [2, -2, -1], label: 'R=3', labelOffset: [5, -15] },
      { from: [0, 0, 0], to: [0, 0, -1], label: '1', labelOffset: [-17, 10] },
      { from: [0, 0, -1], to: [2, -2, -1], label: 'ρ=2√2', labelOffset: [4, 16] }
    ],
    rightAngles: [{ vertex: [0, 0, -1], a: [0, 0, 0], b: [2, -2, -1], size: .24 }],
    labelOffsets: { O: [-13, -9], M: [-14, 13] },
    centerOffset: [0, 0, 0]
  });
})();
