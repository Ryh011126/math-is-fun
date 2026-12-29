(function (global) {
  'use strict';

  const TAU = Math.PI * 2;
  const EPS = 1e-9;
  const WIDTH = 680;
  const HEIGHT = 480;
  const add = (a, b) => a.map((value, i) => value + b[i]);
  const sub = (a, b) => a.map((value, i) => value - b[i]);
  const scale = (a, k) => a.map(value => value * k);
  const dot = (a, b) => a.reduce((sum, value, i) => sum + value * b[i], 0);
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const length = a => Math.sqrt(dot(a, a));
  const normalize = a => scale(a, 1 / length(a));
  const average = points => scale(points.reduce((sum, point) => add(sum, point), [0, 0, 0]), 1 / points.length);
  const fixed = (value, digits = 2) => (Math.abs(value) < 5e-3 ? 0 : value).toFixed(digits);

  const MODELS = [
    { id: 'prism-circum', group: '棱柱', name: '正三棱柱 · 外接球', short: '正三棱柱外接球', sphereType: 'circum', adjustable: true, defaultHeight: 2.4, min: 1.2, max: 4.6, step: 0.05 },
    { id: 'prism-in', group: '棱柱', name: '正三棱柱 · 内切球', short: '正三棱柱内切球', sphereType: 'in', adjustable: false },
    { id: 'cube-circum', group: '棱柱', name: '正方体 · 外接球', short: '正方体外接球', sphereType: 'circum', adjustable: false },
    { id: 'cube-in', group: '棱柱', name: '正方体 · 内切球', short: '正方体内切球', sphereType: 'in', adjustable: false },
    { id: 'pyramid-circum', group: '棱锥', name: '正四棱锥 · 外接球', short: '正四棱锥外接球', sphereType: 'circum', adjustable: true, defaultHeight: 2.5, min: 1.0, max: 4.6, step: 0.05 },
    { id: 'pyramid-in', group: '棱锥', name: '正四棱锥 · 内切球', short: '正四棱锥内切球', sphereType: 'in', adjustable: true, defaultHeight: 2.5, min: 1.0, max: 4.6, step: 0.05 },
    { id: 'tetra-circum', group: '棱锥', name: '正四面体 · 外接球', short: '正四面体外接球', sphereType: 'circum', adjustable: false },
    { id: 'tetra-in', group: '棱锥', name: '正四面体 · 内切球', short: '正四面体内切球', sphereType: 'in', adjustable: false }
  ];

  function vertex(name, p) { return { name, p }; }

  function prismBase(radius, z, phase = Math.PI / 2) {
    return [0, 1, 2].map(i => [radius * Math.cos(phase + i * TAU / 3), radius * Math.sin(phase + i * TAU / 3), z]);
  }

  function prismFaces() {
    return [[0, 1, 2], [3, 4, 5], [0, 1, 4, 3], [1, 2, 5, 4], [2, 0, 3, 5]];
  }

  function buildPrismCircum(h) {
    const a = 2;
    const rho = a / Math.sqrt(3);
    const R = Math.sqrt(a * a / 3 + h * h / 4);
    const bottom = prismBase(rho, -h / 2);
    const top = prismBase(rho, h / 2);
    const vertices = [
      ...bottom.map((p, i) => vertex('ABC'[i], p)),
      ...top.map((p, i) => vertex(['A₁', 'B₁', 'C₁'][i], p))
    ];
    const center = [0, 0, 0];
    const baseCenter = [0, 0, -h / 2];
    return {
      vertices, faces: prismFaces(), centerOffset: [0, 0, 0],
      sphere: { center, R, type: 'circum' }, tangents: [],
      helperPoints: [{ name: 'O₁', p: baseCenter }],
      aux: [
        { from: center, to: bottom[0], label: 'R', labelOffset: [11, 8] },
        { from: baseCenter, to: bottom[0], label: 'ρ', labelOffset: [5, 14] },
        { from: baseCenter, to: center, label: 'h/2', labelOffset: [9, 9] }
      ],
      rightAngles: [{ vertex: baseCenter, a: center, b: bottom[0], size: .14 }],
      bounds: [...bottom, ...top, [R, 0, 0], [-R, 0, 0], [0, R, 0], [0, -R, 0], [0, 0, R], [0, 0, -R]],
      meta: { relation: '6 个顶点都在球面上', formula: 'R = √(a²/3 + h²/4)', values: `a = ${fixed(a)}，h = ${fixed(h)} → R = ${fixed(R)}`, note: '在轴截面内构造直角三角形：O₁ 是下底面外心，O₁A=ρ=a/√3，OO₁=h/2，OA=R，满足 R² = ρ² + (h/2)²。' }
    };
  }

  function buildPrismIn() {
    const a = 2;
    const rho = a / Math.sqrt(3);
    const r = a / (2 * Math.sqrt(3));
    const topPoints = prismBase(rho, r);
    const bottomPoints = prismBase(rho, -r);
    const vertices = [
      ...bottomPoints.map((p, i) => vertex('ABC'[i], p)),
      ...topPoints.map((p, i) => vertex(['A₁', 'B₁', 'C₁'][i], p))
    ];
    const center = [0, 0, 0];
    const sideFoots = [0, 1, 2].map(i => {
      const midpoint = scale(add(bottomPoints[i], bottomPoints[(i + 1) % 3]), .5);
      return [midpoint[0], midpoint[1], 0];
    });
    const tangents = [
      { p: [0, 0, -r], face: 0 }, { p: [0, 0, r], face: 1 },
      ...sideFoots.map((p, i) => ({ p, face: i + 2 }))
    ];
    const bottomCenter = [0, 0, -r];
    const topCenter = [0, 0, r];
    const edgeMidpoint = [sideFoots[0][0], sideFoots[0][1], -r];
    return {
      vertices, faces: prismFaces(), centerOffset: [0, 0, 0],
      sphere: { center, R: r, type: 'in' }, tangents,
      helperPoints: [{ name: 'M', p: bottomCenter }, { name: 'E', p: edgeMidpoint }],
      aux: [
        { from: bottomCenter, to: topCenter, label: 'h=2r', labelAt: .93, labelOffset: [9, 11] },
        { from: bottomCenter, to: edgeMidpoint, label: 'r', labelOffset: [-3, 17] },
        { from: center, to: sideFoots[1], label: 'r', labelOffset: [8, 10] }
      ],
      rightAngles: [{ vertex: bottomCenter, a: topCenter, b: edgeMidpoint, size: .13 }],
      bounds: [...bottomPoints, ...topPoints, [r, 0, 0], [-r, 0, 0], [0, r, 0], [0, -r, 0], [0, 0, r], [0, 0, -r]],
      meta: { relation: '同时与 5 个面相切', formula: 'r = a√3/6，且必须满足 h = 2r = a√3/3', values: `a = ${fixed(a)}，h = ${fixed(2 * r)} → r = ${fixed(r)}`, note: '内切球半径 r 等于底面内切圆半径 ME=a√3/6；高必须等于内切球直径，即 h=2r，球才会同时与上下底面及三个侧面相切。' }
    };
  }

  function buildSquarePyramidBase() {
    return [[-1, -1, 0], [1, -1, 0], [1, 1, 0], [-1, 1, 0]];
  }

  function pyramidFaces() {
    return [[0, 1, 2, 3], [4, 0, 1], [4, 1, 2], [4, 2, 3], [4, 3, 0]];
  }

  function buildPyramidCircum(h) {
    const a = 2;
    const rho = a / Math.SQRT2;
    const zO = (h * h - rho * rho) / (2 * h);
    const R = (h * h + rho * rho) / (2 * h);
    const base = buildSquarePyramidBase();
    const apex = [0, 0, h];
    const vertices = [...base.map((p, i) => vertex('ABCD'[i], p)), vertex('P', apex)];
    const center = [0, 0, zO];
    const extrema = [[R, 0, 0], [-R, 0, 0], [0, R, 0], [0, -R, 0], [0, 0, R], [0, 0, -R]].map(p => add(center, p));
    const sideText = zO < -1e-7 ? '球心在底面下方、棱锥外部；' : '球心在对称轴上；';
    const baseCenter = [0, 0, 0];
    const radiusVertex = base[1];
    const showTriangle = Math.abs(zO) > .32;
    const helperPoints = showTriangle ? [{ name: 'M', p: baseCenter }] : [];
    const aux = [{ from: center, to: radiusVertex, label: 'R', labelAt: .42, labelOffset: [17, 5] }];
    if (showTriangle) {
      aux.push(
        { from: baseCenter, to: radiusVertex, label: 'ρ', labelAt: .62, labelOffset: [6, 17] },
        { from: baseCenter, to: center, label: '|h−R|', labelOffset: zO > 0 ? [-32, 5] : [11, 5] }
      );
    }
    return {
      vertices, faces: pyramidFaces(), centerOffset: [0, 0, h / 2],
      sphere: { center, R, type: 'circum' }, tangents: [], labelOffsets: { O: zO > 0 ? [14, 13] : [-17, 13], M: [-14, 15], A: [-48, 10] },
      helperPoints,
      aux,
      rightAngles: showTriangle ? [{ vertex: baseCenter, a: center, b: radiusVertex, size: .15 }] : [],
      bounds: [...base, apex, ...extrema],
      meta: { relation: '5 个顶点都在球面上', formula: 'R = (h² + ρ²)/(2h)，ρ = a/√2', values: `a = ${fixed(a)}，h = ${fixed(h)} → R = ${fixed(R)}，z₀ = ${fixed(zO)}`, note: `${sideText}在直角三角形 OMA 中，MA=ρ=a/√2，OM=|h−R|，OA=R，由 R²=ρ²+(h−R)² 解出 R=(h²+ρ²)/(2h)。` }
    };
  }

  function buildPyramidIn(h) {
    const a = 2;
    const l = Math.sqrt(h * h + (a / 2) ** 2);
    const r = a * h / (a + 2 * l);
    const base = buildSquarePyramidBase();
    const apex = [0, 0, h];
    const vertices = [...base.map((p, i) => vertex('ABCD'[i], p)), vertex('P', apex)];
    const center = [0, 0, r];
    const outwards = [[0, -1], [1, 0], [0, 1], [-1, 0]];
    const lateralTangents = outwards.map((outward, i) => ({
      p: [h * (h - r) * outward[0] / (h * h + 1), h * (h - r) * outward[1] / (h * h + 1), r + (h - r) / (h * h + 1)],
      face: i + 1
    }));
    const tangents = [{ p: [0, 0, 0], face: 0 }, ...lateralTangents];
    const baseCenter = [0, 0, 0];
    const edgeMid = [0, -1, 0];
    const oppositeMid = [0, 1, 0];
    const sideFoot = lateralTangents[0].p;
    return {
      vertices, faces: pyramidFaces(), centerOffset: [0, 0, h / 2],
      sphere: { center, R: r, type: 'in' }, tangents,
      labelOffsets: { O: [14, 10], M: [-13, 17], E: [0, 18], 'E′': [0, -11], T: [-13, -7], A: [-62, -15] },
      helperPoints: [{ name: 'M', p: baseCenter }, { name: 'E', p: edgeMid }, { name: 'E′', p: oppositeMid }, { name: 'T', p: sideFoot }],
      aux: [
        { from: edgeMid, to: apex, label: 'l', labelOffset: [18, -12] },
        { from: oppositeMid, to: apex, label: '' },
        { from: center, to: baseCenter, label: 'r', labelOffset: [9, 6] },
        { from: center, to: sideFoot, label: 'r', labelOffset: [8, 12] }
      ],
      rightAngles: [
        { vertex: baseCenter, a: center, b: edgeMid, size: .14 },
        { vertex: sideFoot, a: center, b: edgeMid, size: .13 }
      ],
      bounds: [...base, apex, [r, 0, 0], [-r, 0, 0], [0, r, 0], [0, -r, 0], [0, 0, r], [0, 0, -r]].map((p, i) => i < 5 ? p : add(center, p)),
      meta: { relation: '与 5 个面相切', formula: 'r = ah / [a + 2√(h² + (a/2)²)]', values: `a = ${fixed(a)}，h = ${fixed(h)} → r = ${fixed(r)}`, note: '作过顶点与对边中点的轴截面，得到等腰三角形 PEE′；球心 O 是其内心。OM⊥EE′、OT⊥PE，两条垂线段 OM=OT=r；由三角形面积或等面积法即可解出 r。' }
    };
  }

  function tetraData() {
    const a = 2;
    const s = a / (2 * Math.sqrt(2));
    const points = [[s, s, s], [s, -s, -s], [-s, s, -s], [-s, -s, s]];
    const vertices = points.map((p, i) => vertex(['P', 'A', 'B', 'C'][i], p));
    const faces = [[0, 1, 2], [0, 1, 3], [0, 2, 3], [1, 2, 3]];
    const R = Math.sqrt(3) * s;
    const R_in = R / 3;
    return { a, s, points, vertices, faces, R, R_in };
  }

  function buildTetraCircum() {
    const { a, points, vertices, faces, R } = tetraData();
    const center = [0, 0, 0];
    const baseCenter = average([points[1], points[2], points[3]]);
    return {
      vertices, faces, centerOffset: [0, 0, 0], sphere: { center, R, type: 'circum' }, tangents: [],
      helperPoints: [{ name: 'M', p: baseCenter }], helperOffsets: { M: 18 },
      labelOffsets: { O: [14, 10] },
      aux: [
        { from: center, to: points[0], label: 'R', labelAt: .45, labelOffset: [-20, -3] },
        { from: baseCenter, to: points[1], label: 'ρ', labelOffset: [-13, 10] },
        { from: center, to: baseCenter, label: 'R/3', labelOffset: [-18, 22] }
      ],
      rightAngles: [{ vertex: baseCenter, a: center, b: points[1], size: .13 }],
      bounds: [...points, [R, 0, 0], [-R, 0, 0], [0, R, 0], [0, -R, 0], [0, 0, R], [0, 0, -R]],
      meta: { relation: '4 个顶点都在球面上', formula: 'R = √6/4 · a', values: `a = ${fixed(a)} → R = ${fixed(R)}`, note: 'M 是底面中心，OM=R/3，MA=ρ=√3a/3。在直角三角形 OMA 中，R²=(R/3)²+(√3a/3)²，解得 R=√6a/4。' }
    };
  }

  function buildTetraIn() {
    const { a, points, vertices, faces, R, R_in } = tetraData();
    const center = [0, 0, 0];
    const tangents = points.map((point, vertexIndex) => ({ p: scale(point, -1 / 3), face: [3, 2, 1, 0][vertexIndex] }));
    const contact = tangents[0].p;
    return {
      vertices, faces, centerOffset: [0, 0, 0], sphere: { center, R: R_in, type: 'in' }, tangents, labelOffsets: { O: [13, 14], T: [-14, 10] },
      helperPoints: [{ name: 'T', p: contact }],
      aux: [
        { from: points[0], to: center, label: 'R=3r', labelOffset: [8, 2] },
        { from: center, to: contact, label: 'r', labelOffset: [8, 8] }
      ],
      rightAngles: [{ vertex: contact, a: center, b: points[1], size: .12 }],
      bounds: [...points, [R_in, 0, 0], [-R_in, 0, 0], [0, R_in, 0], [0, -R_in, 0], [0, 0, R_in], [0, 0, -R_in]],
      meta: { relation: '与 4 个面相切', formula: 'r = √6/12 · a，R = 3r', values: `a = ${fixed(a)} → r = ${fixed(R_in)}，R = ${fixed(R)}`, note: 'O 是正四面体中心，也是高 PT 上的四等分点：PO=R=3r，OT=r，且 OT⊥面 ABC。由 PO:OT=3:1 得 R=3r，再结合 R=√6a/4 得 r=√6a/12。' }
    };
  }

  function cubeData() {
    const s = 1;
    const points = [[-s, -s, -s], [s, -s, -s], [s, s, -s], [-s, s, -s], [-s, -s, s], [s, -s, s], [s, s, s], [-s, s, s]];
    const names = ['A', 'B', 'C', 'D', 'A₁', 'B₁', 'C₁', 'D₁'];
    const faces = [[0, 1, 2, 3], [4, 5, 6, 7], [0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7]];
    return { a: 2, s, points, vertices: points.map((p, i) => vertex(names[i], p)), faces };
  }

  function buildCubeCircum() {
    const { a, s, points, vertices, faces } = cubeData();
    const R = Math.sqrt(3) * s;
    const center = [0, 0, 0];
    return {
      vertices, faces, centerOffset: [0, 0, 0], sphere: { center, R, type: 'circum' }, tangents: [],
      aux: [
        { from: points[0], to: points[2], label: '√2a', labelOffset: [2, 16] },
        { from: points[0], to: points[6], label: '2R=√3a', labelAt: .86, labelOffset: [12, -7] }
      ],
      rightAngles: [{ vertex: points[2], a: points[0], b: points[6], size: .17 }],
      bounds: [...points, [R, 0, 0], [-R, 0, 0], [0, R, 0], [0, -R, 0], [0, 0, R], [0, 0, -R]],
      meta: { relation: '8 个顶点都在球面上', formula: 'R = √3/2 · a', values: `a = ${fixed(a)} → R = ${fixed(R)}`, note: '在直角三角形 ACC₁ 中，AC=√2a，CC₁=a，体对角线 AC₁=2R=√(2a²+a²)=√3a，所以 R=√3a/2。' }
    };
  }

  function buildCubeIn() {
    const { a, s, points, vertices, faces } = cubeData();
    const r = s;
    const center = [0, 0, 0];
    const tangents = [
      { p: [0, 0, -r], face: 0 }, { p: [0, 0, r], face: 1 },
      { p: [0, -r, 0], face: 2 }, { p: [r, 0, 0], face: 3 },
      { p: [0, r, 0], face: 4 }, { p: [-r, 0, 0], face: 5 }
    ];
    return {
      vertices, faces, centerOffset: [0, 0, 0], sphere: { center, R: r, type: 'in' }, tangents,
      helperPoints: [{ name: 'T', p: [0, 0, r] }],
      aux: [
        { from: [0, 0, -r], to: [0, 0, r], label: '2r=a', labelAt: .27, labelOffset: [9, 2] },
        { from: center, to: [r, 0, 0], label: 'r', labelOffset: [3, -7] }
      ],
      rightAngles: [{ vertex: [0, 0, r], a: center, b: points[5], size: .15 }],
      bounds: [...points, [r, 0, 0], [-r, 0, 0], [0, r, 0], [0, -r, 0], [0, 0, r], [0, 0, -r]],
      meta: { relation: '与 6 个面相切', formula: 'r = a/2', values: `a = ${fixed(a)} → r = ${fixed(r)}`, note: '相对两个面的距离等于棱长 a，也就是内切球直径 2r；因此 2r=a，r=a/2。OT 垂直于上底面，T 为上底面中心。' }
    };
  }

  const BUILDERS = {
    'prism-circum': buildPrismCircum,
    'prism-in': buildPrismIn,
    'cube-circum': buildCubeCircum,
    'cube-in': buildCubeIn,
    'pyramid-circum': buildPyramidCircum,
    'pyramid-in': buildPyramidIn,
    'tetra-circum': buildTetraCircum,
    'tetra-in': buildTetraIn
  };

  function sphereWireLoops(sphere) {
    const loops = [];
    [0, 1, 2, 3].forEach(latIndex => {
      const latitude = (-60 + latIndex * 30) * Math.PI / 180;
      const loop = [];
      for (let i = 0; i < 44; i++) {
        const angle = i * TAU / 44;
        loop.push(add(sphere.center, [sphere.R * Math.cos(latitude) * Math.cos(angle), sphere.R * Math.cos(latitude) * Math.sin(angle), sphere.R * Math.sin(latitude)]));
      }
      loops.push(loop);
    });
    [0, 1, 2, 3, 4, 5].forEach(lonIndex => {
      const longitude = lonIndex * Math.PI / 6;
      const loop = [];
      for (let i = 0; i < 44; i++) {
        const angle = i * TAU / 44;
        loop.push(add(sphere.center, [sphere.R * Math.cos(angle) * Math.cos(longitude), sphere.R * Math.cos(angle) * Math.sin(longitude), sphere.R * Math.sin(angle)]));
      }
      loops.push(loop);
    });
    return loops;
  }

  function buildModel(id, height) {
    const definition = MODELS.find(model => model.id === id);
    if (!definition) throw new Error(`未知模型：${id}`);
    const raw = BUILDERS[id](definition.adjustable ? (height ?? definition.defaultHeight) : undefined);
    const centroid = average(raw.vertices.map(item => item.p));
    const faces = raw.faces.map((indices, index) => {
      const points = indices.map(i => raw.vertices[i].p);
      const center = average(points);
      let normal = normalize(cross(sub(points[1], points[0]), sub(points[2], points[0])));
      if (dot(normal, sub(center, centroid)) < 0) normal = scale(normal, -1);
      return { indices, points, center, normal, index };
    });
    const edgeMap = new Map();
    faces.forEach(face => {
      face.indices.forEach((a, i) => {
        const b = face.indices[(i + 1) % face.indices.length];
        const key = a < b ? `${a}-${b}` : `${b}-${a}`;
        if (!edgeMap.has(key)) edgeMap.set(key, { a: Math.min(a, b), b: Math.max(a, b), faces: [] });
        edgeMap.get(key).faces.push(face.index);
      });
    });
    const sphere = raw.sphere;
    const loops = sphereWireLoops(sphere);
    return { ...raw, definition, centroid, faces, edges: [...edgeMap.values()], loops };
  }

  function buildCustom(raw) {
    const vertices = raw.vertices.map(item => Array.isArray(item) ? { name: item[0], p: item[1] } : item);
    const sphere = raw.sphere;
    const centroid = average(vertices.map(item => item.p));
    const faces = (raw.faceIndices || []).map((indices, index) => {
      const points = indices.map(i => vertices[i].p);
      const center = average(points);
      let normal = normalize(cross(sub(points[1], points[0]), sub(points[2], points[0])));
      if (dot(normal, sub(center, centroid)) < 0) normal = scale(normal, -1);
      return { indices, points, center, normal, index };
    });
    const edgeMap = new Map();
    faces.forEach(face => {
      face.indices.forEach((a, i) => {
        const b = face.indices[(i + 1) % face.indices.length];
        const key = a < b ? `${a}-${b}` : `${b}-${a}`;
        if (!edgeMap.has(key)) edgeMap.set(key, { a: Math.min(a, b), b: Math.max(a, b), faces: [] });
        edgeMap.get(key).faces.push(face.index);
      });
    });
    (raw.edges || []).forEach(([a, b]) => {
      const key = a < b ? `${a}-${b}` : `${b}-${a}`;
      if (!edgeMap.has(key)) edgeMap.set(key, { a, b, faces: [] });
    });
    const extrema = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]].map(axis => add(sphere.center, scale(axis, sphere.R)));
    const offset = raw.centerOffset || centroid;
    return {
      ...raw, vertices, definition: { name: raw.name || '静态球模型' }, centroid, faces, edges: [...edgeMap.values()],
      loops: sphereWireLoops(sphere), centerOffset: offset, bounds: vertices.map(item => item.p).concat(extrema)
    };
  }

  function verifyModel(model) {
    const { sphere, vertices, faces, tangents } = model;
    const vertexError = sphere.type === 'circum' ? Math.max(...vertices.map(item => Math.abs(length(sub(item.p, sphere.center)) - sphere.R))) : 0;
    const faceError = sphere.type === 'in' ? Math.max(...faces.map(face => Math.abs(-dot(face.normal, sub(sphere.center, face.points[0])) - sphere.R))) : 0;
    const tangentDistanceError = Math.max(0, ...tangents.map(item => Math.abs(length(sub(item.p, sphere.center)) - sphere.R)));
    const tangentFaceError = Math.max(0, ...tangents.map(item => Math.abs(dot(faces[item.face].normal, sub(item.p, faces[item.face].points[0])))));
    return { ok: Math.max(vertexError, faceError, tangentDistanceError, tangentFaceError) < 1e-7, vertexError, faceError, tangentDistanceError, tangentFaceError };
  }

  function pointString(a, b) { return `${a[0].toFixed(2)},${a[1].toFixed(2)}`; }

  function wirePath(loops, map, center, camera, front) {
    let d = '';
    loops.forEach(loop => {
      for (let i = 0; i < loop.length; i++) {
        const a = loop[i], b = loop[(i + 1) % loop.length];
        const mid = scale(add(a, b), .5);
        if ((dot(sub(mid, center), camera) >= 0) !== front) continue;
        const pa = map(a), pb = map(b);
        d += `M${pa[0].toFixed(1)},${pa[1].toFixed(1)}L${pb[0].toFixed(1)},${pb[1].toFixed(1)}`;
      }
    });
    return d;
  }

  function buildSvg(model, view, showAux) {
    const width = view.compact ? 520 : WIDTH;
    const height = view.compact ? 460 : HEIGHT;
    const basis = global.Geo.projectionBasis({ azimuth: view.azimuth * 180 / Math.PI, elevation: view.elevation * 180 / Math.PI });
    const camera = basis.depth;
    const offset = model.centerOffset;
    const radiusExtent = Math.max(...model.bounds.map(point => length(sub(point, offset))));
    const unit = Math.min((width - (view.compact ? 86 : 108)) / (2 * radiusExtent), (height - 82) / (2 * radiusExtent));
    const map = point => {
      const shifted = sub(point, offset);
      return [width / 2 + dot(shifted, basis.x) * unit, height / 2 + dot(shifted, basis.y) * unit];
    };
    const screenCenter = map(offset);
    const sphere = model.sphere;
    const sc = map(sphere.center);
    const sr = sphere.R * unit;
    const visibleFaceSet = new Set(model.faces.filter(face => dot(face.normal, camera) > 0).map(face => face.index));
    const visibleFaces = model.faces.filter(face => visibleFaceSet.has(face.index)).sort((a, b) => dot(a.center, camera) - dot(b.center, camera));
    const backWire = wirePath(model.loops, map, sphere.center, camera, false);
    const frontWire = wirePath(model.loops, map, sphere.center, camera, true);

    const textWidth = (text, size) => [...String(text)].reduce((sum, char) => {
      if (char === ' ') return sum + size * .32;
      if (char.charCodeAt(0) > 255) return sum + size * .84;
      if (/[ilI1.,]/.test(char)) return sum + size * .32;
      if (/[MW]/.test(char)) return sum + size * .88;
      return sum + size * .61;
    }, 0);
    const textBox = (x, y, text, size, anchor = 'start') => {
      const w = textWidth(text, size);
      const left = anchor === 'middle' ? x - w / 2 : x;
      return { l: left, r: left + w, t: y - size * .86, b: y + size * .22 };
    };
    const boxesOverlap = (a, b, pad = 2.5) => a.l < b.r + pad && a.r > b.l - pad && a.t < b.b + pad && a.b > b.t - pad;
    const centerOffset = (model.labelOffsets || {}).O || [11, -7];
    const occupied = [];
    const labelFits = box => box.l >= 3 && box.r <= width - 3 && box.t >= 3 && box.b <= height - 3 && !occupied.some(other => boxesOverlap(box, other));
    const centerCandidates = [centerOffset, [14, 10], [-16, 12], [14, -12], [-16, -12], [24, 0], [-26, 0], [0, -18], [0, 22], [28, 16], [-30, 16], [28, -18], [-30, -18]];
    const hasCenterVertexO = model.vertices.some(item => item.name === 'O' && length(sub(item.p, sphere.center)) < 1e-6);
    let centerLayout = { x: sc[0] + centerOffset[0], y: sc[1] + centerOffset[1] };
    if (!hasCenterVertexO) {
      for (const offset of centerCandidates) {
        const x = sc[0] + offset[0], y = sc[1] + offset[1];
        const box = textBox(x, y, 'O', 15);
        if (labelFits(box)) { centerLayout = { x, y, box }; break; }
      }
      occupied.push(centerLayout.box || textBox(centerLayout.x, centerLayout.y, 'O', 15));
    }
    const helperItems = (model.helperPoints || []).map(item => ({ ...item, helper: true }));
    const vertexLayouts = model.vertices.concat(helperItems).map(item => {
      const point = map(item.p);
      let dx = point[0] - screenCenter[0], dy = point[1] - screenCenter[1];
      const magnitude = Math.hypot(dx, dy);
      if (magnitude < 1e-6) { dx = 0; dy = -1; } else { dx /= magnitude; dy /= magnitude; }
      const fallback = item.helper ? ((model.helperOffsets || {})[item.name] || 11) : 15;
      const preferred = (model.labelOffsets || {})[item.name] || [dx * fallback, dy * fallback];
      const size = item.helper ? 13 : 15;
      const baseAngle = Math.atan2(preferred[1], preferred[0]);
      const radius = Math.max(fallback, 16);
      let chosen = null;
      const tryOffset = offset => {
        const x = point[0] + offset[0], y = point[1] + offset[1] + 4;
        const box = textBox(x, y, item.name, size, 'middle');
        if (labelFits(box)) { chosen = { x, y, box }; return true; }
        return false;
      };
      if (!tryOffset(preferred)) {
        const candidates = [[Math.cos(baseAngle) * radius, Math.sin(baseAngle) * radius]];
        for (let step = 1; step <= 12; step++) {
          for (const sign of [1, -1]) {
            const angle = baseAngle + sign * step * Math.PI / 12;
            candidates.push([Math.cos(angle) * radius, Math.sin(angle) * radius]);
          }
        }
        candidates.push([0, -radius - 3], [radius + 3, 0], [0, radius + 3], [-radius - 3, 0]);
        for (const offset of candidates) if (tryOffset(offset)) break;
      }
      if (!chosen) {
        const x = point[0] + preferred[0], y = point[1] + preferred[1] + 4;
        chosen = { x, y, box: textBox(x, y, item.name, size, 'middle') };
      }
      occupied.push(chosen.box);
      return { item, x: chosen.x, y: chosen.y, size, text: item.name };
    });
    const auxPlacements = new Map();
    (model.aux || []).forEach((line, index) => {
      if (!line.label) return;
      const a = map(line.from), b = map(line.to);
      if (Math.hypot(b[0] - a[0], b[1] - a[1]) < .8) return;
      const w = textWidth(line.label, 14);
      const fractions = [...new Set([line.labelAt ?? .5, .42, .58, .3, .7, .2, .8, .5])];
      const fallback = [[7, -5], [-w - 7, -5], [7, 13], [-w - 7, 13], [10, -19], [-w - 10, -19], [10, 25], [-w - 10, 25], [20, 3], [-w - 20, 3], [-w / 2, -19], [-w / 2, 19], [31, -12], [-w - 31, -12], [31, 20], [-w - 31, 20], [0, -26], [0, 25], [46, 2], [-w - 46, 2]];
      const offsets = (line.labelOffset ? [line.labelOffset] : []).concat(fallback);
      let chosen = null;
      search: for (const fraction of fractions) {
        const mx = a[0] + (b[0] - a[0]) * fraction, my = a[1] + (b[1] - a[1]) * fraction;
        for (const offset of offsets) {
          const x = mx + offset[0], y = my + offset[1];
          const box = textBox(x, y, line.label, 14);
          if (box.l < 3 || box.r > width - 3 || box.t < 3 || box.b > height - 3) continue;
          if (occupied.some(other => boxesOverlap(box, other))) continue;
          chosen = { x, y, box };
          break search;
        }
      }
      if (!chosen) {
        const fraction = line.labelAt ?? .5;
        const mx = a[0] + (b[0] - a[0]) * fraction, my = a[1] + (b[1] - a[1]) * fraction;
        const offset = line.labelOffset || [7, -5];
        chosen = { x: mx + offset[0], y: my + offset[1], box: textBox(mx + offset[0], my + offset[1], line.label, 14) };
      }
      occupied.push(chosen.box);
      auxPlacements.set(index, chosen);
    });

    let content = `<defs>
      <radialGradient id="sphereFill" cx="38%" cy="34%" r="72%"><stop offset="0%" stop-color="#f4e8da" stop-opacity=".55"/><stop offset="68%" stop-color="#dcc2a7" stop-opacity=".2"/><stop offset="100%" stop-color="#b78d68" stop-opacity=".12"/></radialGradient>
      <filter id="sphereShadow" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="8" stdDeviation="10" flood-color="#6f5137" flood-opacity=".12"/></filter>
    </defs>`;
    content += `<circle cx="${sc[0].toFixed(1)}" cy="${sc[1].toFixed(1)}" r="${sr.toFixed(1)}" fill="url(#sphereFill)" filter="url(#sphereShadow)"/>`;
    content += `<path d="${backWire}" fill="none" stroke="#b38a68" stroke-width=".8" stroke-opacity=".22"/>`;

    visibleFaces.forEach(face => {
      const points = face.points.map(point => map(point));
      const polygon = points.map(point => pointString(point)).join(' ');
      const fill = sphere.type === 'circum' ? '#829b8e' : '#b0835d';
      content += `<polygon points="${polygon}" fill="${fill}" fill-opacity=".13" stroke="none"/>`;
    });

    if (showAux) {
      (model.aux || []).forEach((line, index) => {
        const a = map(line.from), b = map(line.to);
        if (Math.hypot(b[0] - a[0], b[1] - a[1]) < .8) return;
        content += `<line x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${b[1].toFixed(1)}" stroke="#a56433" stroke-width="1.65" stroke-dasharray="5 5" stroke-linecap="round"/>`;
        const placement = auxPlacements.get(index);
        if (line.label && placement) {
          content += `<text x="${placement.x.toFixed(1)}" y="${placement.y.toFixed(1)}" fill="#8b5227" stroke="#fffdf9" stroke-width="3" stroke-linejoin="round" paint-order="stroke" font-family="Georgia,'Times New Roman',serif" font-style="italic" font-size="14">${line.label}</text>`;
        }
      });
      (model.rightAngles || []).forEach(item => {
        const u = normalize(sub(item.a, item.vertex)), v = normalize(sub(item.b, item.vertex));
        const size = item.size || .14;
        const p1 = map(add(item.vertex, scale(u, size)));
        const p2 = map(add(item.vertex, add(scale(u, size), scale(v, size))));
        const p3 = map(add(item.vertex, scale(v, size)));
        content += `<polyline points="${p1.map(n => n.toFixed(1)).join(' ')} ${p2.map(n => n.toFixed(1)).join(' ')} ${p3.map(n => n.toFixed(1)).join(' ')}" fill="none" stroke="#9c5d30" stroke-width="1.35" stroke-linejoin="round" stroke-opacity=".85"/>`;
      });
    }

    const hiddenEdges = model.edges.filter(edge => edge.faces.length > 0 && !edge.faces.some(faceIndex => visibleFaceSet.has(faceIndex)));
    const visibleEdges = model.edges.filter(edge => edge.faces.length === 0 || edge.faces.some(faceIndex => visibleFaceSet.has(faceIndex)));
    hiddenEdges.forEach(edge => {
      const a = map(model.vertices[edge.a].p), b = map(model.vertices[edge.b].p);
      content += `<line x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${b[1].toFixed(1)}" stroke="#918b80" stroke-width="1.25" stroke-dasharray="5 5" stroke-linecap="round" stroke-opacity=".8"/>`;
    });
    visibleEdges.forEach(edge => {
      const a = map(model.vertices[edge.a].p), b = map(model.vertices[edge.b].p);
      content += `<line x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${b[1].toFixed(1)}" stroke="#454942" stroke-width="1.85" stroke-linecap="round"/>`;
    });

    content += `<path d="${frontWire}" fill="none" stroke="#a87a53" stroke-width=".95" stroke-opacity=".42"/>`;
    content += `<circle cx="${sc[0].toFixed(1)}" cy="${sc[1].toFixed(1)}" r="${sr.toFixed(1)}" fill="none" stroke="#a16c43" stroke-width="1.45" stroke-opacity=".9"/>`;

    (model.tangents || []).forEach(tangent => {
      const point = map(tangent.p);
      const visible = visibleFaceSet.has(tangent.face);
      content += `<circle cx="${point[0].toFixed(1)}" cy="${point[1].toFixed(1)}" r="${visible ? 4 : 3}" fill="${visible ? '#b66731' : '#fffdf9'}" stroke="#9e5a2b" stroke-width="1.4" stroke-opacity="${visible ? 1 : .45}" fill-opacity="${visible ? 1 : .4}"/>`;
    });

    if (sphere.type !== 'in') {
      model.vertices.forEach(item => {
        if (Math.abs(length(sub(item.p, sphere.center)) - sphere.R) > 1e-6) return;
        const point = map(item.p);
        content += `<circle cx="${point[0].toFixed(1)}" cy="${point[1].toFixed(1)}" r="5.2" fill="none" stroke="#b56c36" stroke-width="1.35" stroke-opacity=".78"/>`;
      });
    }
    (model.annotations || []).forEach(note => {
      const point = map(note.p);
      const offset = note.offset || [7, -5];
      content += `<text x="${(point[0] + offset[0]).toFixed(1)}" y="${(point[1] + offset[1]).toFixed(1)}" fill="#8b5227" stroke="#fffdf9" stroke-width="3" stroke-linejoin="round" paint-order="stroke" font-family="Georgia,'Times New Roman',serif" font-style="italic" font-size="14">${note.text}</text>`;
    });

    vertexLayouts.filter(layout => layout.item.helper).forEach(layout => {
      const point = map(layout.item.p);
      content += `<circle cx="${point[0].toFixed(1)}" cy="${point[1].toFixed(1)}" r="2.5" fill="#a56433"/>`;
    });
    const vertexLabels = vertexLayouts.map(layout => `<text x="${layout.x.toFixed(1)}" y="${layout.y.toFixed(1)}" text-anchor="middle" fill="${layout.item.helper ? '#7d4d29' : '#30322e'}" stroke="#fffdf9" stroke-width="2.8" stroke-linejoin="round" paint-order="stroke" font-family="Georgia,'Times New Roman',serif" font-style="italic" font-size="${layout.size}">${layout.text}</text>`).join('');
    const centerLabel = `<circle cx="${sc[0].toFixed(1)}" cy="${sc[1].toFixed(1)}" r="2.8" fill="#956039"/>` + (hasCenterVertexO ? '' : `<text x="${centerLayout.x.toFixed(1)}" y="${centerLayout.y.toFixed(1)}" fill="#30322e" stroke="#fffdf9" stroke-width="3" stroke-linejoin="round" paint-order="stroke" font-family="Georgia,'Times New Roman',serif" font-style="italic" font-size="15">O</text>`);
    content += vertexLabels + centerLabel;
    return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-hidden="true" focusable="false">${content}</svg>`;
  }

  function mount(root) {
    const stage = root.querySelector('#sphere-stage');
    const tabs = [...root.querySelectorAll('[data-sphere-model]')];
    const range = root.querySelector('#sphere-range');
    const rangeLabel = root.querySelector('#sphere-range-label');
    const rangeWrap = root.querySelector('#sphere-range-wrap');
    const autoButton = root.querySelector('#sphere-auto');
    const resetButton = root.querySelector('#sphere-reset');
    const auxButton = root.querySelector('#sphere-aux');
    const title = root.querySelector('#sphere-readout-title');
    const relation = root.querySelector('#sphere-relation');
    const formula = root.querySelector('#sphere-formula');
    const values = root.querySelector('#sphere-values');
    const note = root.querySelector('#sphere-note');
    const angle = root.querySelector('#sphere-angle');
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const DEFAULT_AZIMUTH = 38 * Math.PI / 180;
    const DEFAULT_ELEVATION = 24 * Math.PI / 180;
    let currentId = 'prism-circum';
    let height = MODELS[0].defaultHeight;
    let model = null;
    let azimuth = DEFAULT_AZIMUTH;
    let elevation = DEFAULT_ELEVATION;
    let autoRotate = !reduced;
    let showAux = true;
    let frame = 0;
    let lastTime = 0;
    let dragging = false;
    let lastPointer = null;
    let destroyed = false;

    function draw() {
      if (destroyed || !model) return;
      stage.innerHTML = buildSvg(model, { azimuth, elevation, compact: window.innerWidth <= 600 }, showAux);
      angle.textContent = `方位 ${Math.round(((azimuth * 180 / Math.PI) % 360 + 360) % 360)}° · 仰角 ${Math.round(elevation * 180 / Math.PI)}°`;
      stage.setAttribute('aria-label', `${model.definition.name}三维旋转演示。拖动或用方向键旋转，当前${angle.textContent}。${model.meta.relation}。`);
    }

    function updateGeometry() {
      model = buildModel(currentId, height);
      const meta = model.meta;
      title.textContent = model.definition.name;
      relation.textContent = meta.relation;
      formula.textContent = meta.formula;
      values.textContent = meta.values;
      note.textContent = meta.note;
      stage.dataset.model = currentId;
      draw();
    }

    function stopAuto() {
      cancelAnimationFrame(frame);
      frame = 0;
      lastTime = 0;
    }

    function syncAutoButton() {
      autoButton.setAttribute('aria-pressed', String(autoRotate));
      autoButton.textContent = autoRotate ? '暂停旋转' : '自动旋转';
    }

    function tick(time) {
      if (destroyed || !autoRotate) return;
      if (lastTime) azimuth += Math.min((time - lastTime) / 1000, .05) * .36;
      lastTime = time;
      draw();
      frame = requestAnimationFrame(tick);
    }

    function setAuto(value) {
      autoRotate = value;
      stopAuto();
      syncAutoButton();
      if (autoRotate) frame = requestAnimationFrame(tick);
    }

    function select(id) {
      const definition = MODELS.find(item => item.id === id);
      if (!definition) return;
      currentId = id;
      height = definition.adjustable ? definition.defaultHeight : undefined;
      tabs.forEach(tab => {
        const active = tab.dataset.sphereModel === id;
        tab.classList.toggle('active', active);
        tab.setAttribute('aria-pressed', String(active));
      });
      if (definition.adjustable) {
        rangeWrap.hidden = false;
        range.min = definition.min;
        range.max = definition.max;
        range.step = definition.step;
        range.value = height;
        rangeLabel.textContent = `${definition.group === '棱柱' ? '棱柱高' : '棱锥高'} h = ${fixed(height)}（底边 a = 2）`;
      } else {
        rangeWrap.hidden = true;
      }
      updateGeometry();
    }

    const onTab = event => { select(event.currentTarget.dataset.sphereModel); setAuto(!reduced); };
    tabs.forEach(tab => tab.addEventListener('click', onTab));

    const onRange = () => {
      height = Number(range.value);
      rangeLabel.textContent = `棱锥高 h = ${fixed(height)}（底边 a = 2）`;
      currentId.startsWith('prism') ? rangeLabel.textContent = `棱柱高 h = ${fixed(height)}（底边 a = 2）` : null;
      updateGeometry();
    };
    range.addEventListener('input', onRange);

    autoButton.addEventListener('click', () => setAuto(!autoRotate));
    auxButton.addEventListener('click', () => {
      showAux = !showAux;
      auxButton.setAttribute('aria-pressed', String(showAux));
      auxButton.textContent = `辅助线：${showAux ? '开' : '关'}`;
      draw();
    });
    const resetView = () => {
      azimuth = DEFAULT_AZIMUTH;
      elevation = DEFAULT_ELEVATION;
      setAuto(!reduced);
      draw();
    };
    resetButton.addEventListener('click', resetView);
    stage.addEventListener('dblclick', resetView);

    stage.addEventListener('pointerdown', event => {
      dragging = true;
      lastPointer = [event.clientX, event.clientY];
      stage.setPointerCapture?.(event.pointerId);
      stage.classList.add('dragging');
      setAuto(false);
    });
    stage.addEventListener('pointermove', event => {
      if (!dragging || !lastPointer) return;
      const dx = event.clientX - lastPointer[0], dy = event.clientY - lastPointer[1];
      lastPointer = [event.clientX, event.clientY];
      azimuth += dx * .008;
      elevation = Math.max(-1.25, Math.min(1.25, elevation + dy * .006));
      draw();
    });
    const endDrag = event => {
      dragging = false;
      lastPointer = null;
      stage.classList.remove('dragging');
      if (event?.pointerId !== undefined && stage.hasPointerCapture?.(event.pointerId)) stage.releasePointerCapture(event.pointerId);
    };
    stage.addEventListener('pointerup', endDrag);
    stage.addEventListener('pointercancel', endDrag);
    stage.addEventListener('keydown', event => {
      const step = .12;
      if (event.key === 'ArrowLeft') azimuth -= step;
      else if (event.key === 'ArrowRight') azimuth += step;
      else if (event.key === 'ArrowUp') elevation = Math.min(1.25, elevation + step * .7);
      else if (event.key === 'ArrowDown') elevation = Math.max(-1.25, elevation - step * .7);
      else return;
      event.preventDefault();
      setAuto(false);
      draw();
    });

    select(currentId);
    syncAutoButton();
    if (autoRotate) frame = requestAnimationFrame(tick);
    return {
      select, setAuto, verify: () => verifyModel(model),
      destroy() { destroyed = true; stopAuto(); tabs.forEach(tab => tab.removeEventListener('click', onTab)); range.removeEventListener('input', onRange); stage.removeEventListener('dblclick', resetView); }
    };
  }

  const staticModels = new Map();

  function registerStatic(id, raw) {
    staticModels.set(id, raw);
  }

  function buildStatic(id) {
    const raw = staticModels.get(id);
    if (!raw) throw new Error(`未注册的静态模型：${id}`);
    return buildCustom(raw);
  }

  function renderStatic(container, id, view = {}, showAux = true) {
    const model = buildStatic(id);
    const azimuth = (view.azimuth ?? 38) * Math.PI / 180;
    const elevation = (view.elevation ?? 24) * Math.PI / 180;
    container.innerHTML = buildSvg(model, { azimuth, elevation }, showAux);
    return model;
  }

  global.SphereLab = { models: MODELS, buildModel, buildCustom, buildStatic, registerStatic, renderStatic, verifyModel, buildSvg, mount };
})(typeof window !== 'undefined' ? window : globalThis);
