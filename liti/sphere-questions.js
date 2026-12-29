window.SITE_DATA.questions.push(
  {
    id: '2010-newcurric-li-10', year: 2010, paper: '新课标全国卷 · 理科', number: '10', chapter: 'sphere', subtype: '正三棱柱外接球',
    statement: ['设三棱柱的侧棱垂直于底面，所有棱的长都为 \\(a\\)，顶点都在一个球面上，则该球的表面积为（　　）'],
    options: ['\\(\\pi a^2\\)', '\\(\\dfrac73\\pi a^2\\)', '\\(\\dfrac{11}3\\pi a^2\\)', '\\(5\\pi a^2\\)'],
    figure: { preset: 'labModel', modelId: 'prism-circum', params: { h: 2 }, azimuth: 34, elevation: 22, title: '所有棱长相等的正三棱柱及其外接球' },
    figureCaption: '按所有棱长均为 a 的等比例模型绘制（图中取 a=2）；球经过六个顶点，球心是两底面外心连线的中点。',
    solution: [
      '侧棱垂直于底面且所有棱长都为 \\(a\\)，故底面是边长为 \\(a\\) 的正三角形，底面外接圆半径 \\(r=\\dfrac{a}{\\sqrt3}\\)。',
      '球心在上下底面外心连线的中点，到底面的距离为 \\(\\dfrac a2\\)，因此 \\(R^2=r^2+\\left(\\dfrac a2\\right)^2=\\dfrac{a^2}{3}+\\dfrac{a^2}{4}=\\dfrac{7a^2}{12}\\)。',
      '球的表面积 \\(S=4\\pi R^2=\\dfrac73\\pi a^2\\)。'
    ],
    answer: '选 B，\\(\\dfrac73\\pi a^2\\)。',
    source: { title: '麦壹文库 · 2010年高考数学题分类汇编', url: 'https://m.mayiwenku.com/p-30803072.html' }
  },
  {
    id: '2013-liaoning-li-10', year: 2013, paper: '辽宁卷 · 理科', number: '10', chapter: 'sphere', subtype: '直三棱柱外接球',
    statement: ['已知直三棱柱 \\(ABC-A_1B_1C_1\\) 的 6 个顶点都在球 \\(O\\) 的球面上，若 \\(AB=3,AC=4,AB\\perp AC,AA_1=12\\)，则球 \\(O\\) 的半径为（　　）'],
    options: ['\\(\\dfrac{3\\sqrt{17}}2\\)', '\\(2\\sqrt{10}\\)', '\\(\\dfrac{13}{2}\\)', '\\(3\\sqrt{10}\\)'],
    figure: {
      preset: 'labSnapshot', modelId: '2013-liaoning-li-10', azimuth: 38, elevation: 22,
      points: { A: [0, 0, 0], B: [3, 0, 0], C: [0, 4, 0], 'A₁': [0, 0, 12], 'B₁': [3, 0, 12], 'C₁': [0, 4, 12], M: [1.5, 2, 0], O: [1.5, 2, 6] },
      edges: [['A', 'B'], ['B', 'C'], ['C', 'A'], ['A₁', 'B₁'], ['B₁', 'C₁'], ['C₁', 'A₁'], ['A', 'A₁'], ['B', 'B₁'], ['C', 'C₁']],
      hidden: ['AC', 'CC₁'], faces: [['A', 'B', 'B₁', 'A₁'], ['A', 'C', 'C₁', 'A₁']],
      radii: [['O', 'C', 'R=6.5', [34, 13]], ['O', 'M', '6', [-17, 4]], ['M', 'C', '2.5', [-10, 25]]],
      rightAngles: [{ vertex: [1.5, 2, 0], a: [1.5, 2, 6], b: [0, 4, 0], size: .22 }],
      sphere: { center: [1.5, 2, 6], R: 6.5 }, labelOffsets: { O: [-14, 17], M: [13, 12] }
    },
    figureCaption: '六个顶点都在球 O 上；M 为底面外心，OM=6，MC=2.5，OC=R=6.5，满足 R²=OM²+MC²。',
    solution: [
      '底面是直角三角形，斜边 \\(BC=\\sqrt{3^2+4^2}=5\\)，所以底面外接圆半径 \\(r=\\dfrac52\\)。',
      '直三棱柱的外接球球心在上下底面外心连线的中点，球心到底面的距离为 \\(\\dfrac{AA_1}{2}=6\\)。',
      '因此 \\(R^2=r^2+6^2=\\dfrac{25}{4}+36=\\dfrac{169}{4}\\)，解得 \\(R=\\dfrac{13}{2}\\)。也可把直三棱柱补成长方体，体对角线 \\(\\sqrt{3^2+4^2+12^2}=13\\) 就是球的直径。'
    ],
    answer: '选 C，\\(\\dfrac{13}{2}\\)。',
    source: { title: '中国教育在线 · 2013年辽宁高考试题汇总', url: 'https://gaokao.eol.cn/shiti/zhenti/201306/t20130608_958248.shtml' }
  },
  {
    id: '2013-newcurric2-wen-15', year: 2013, paper: '新课标全国Ⅱ卷 · 文科', number: '15', chapter: 'sphere', subtype: '顶点为球心（非外接球）',
    statement: ['已知正四棱锥 \\(O-ABCD\\) 的体积为 \\(\\dfrac{3\\sqrt2}{2}\\)，底面边长为 \\(\\sqrt3\\)，则以 \\(O\\) 为球心，\\(OA\\) 为半径的球的表面积为________。'],
    figure: {
      preset: 'labSnapshot', modelId: '2013-newcurric2-wen-15', azimuth: 36, elevation: 20,
      points: { A: [-Math.sqrt(3) / 2, -Math.sqrt(3) / 2, 0], B: [Math.sqrt(3) / 2, -Math.sqrt(3) / 2, 0], C: [Math.sqrt(3) / 2, Math.sqrt(3) / 2, 0], D: [-Math.sqrt(3) / 2, Math.sqrt(3) / 2, 0], E: [0, 0, 0], O: [0, 0, 3 * Math.SQRT2 / 2] },
      edges: [['O', 'A'], ['O', 'B'], ['O', 'C'], ['O', 'D'], ['A', 'B'], ['B', 'C'], ['C', 'D'], ['D', 'A']],
      hidden: ['OD', 'CD', 'DA'], faces: [['O', 'A', 'B'], ['O', 'B', 'C'], ['A', 'B', 'C', 'D']],
      radii: [['O', 'A', 'R=√6', [-40, 4]], ['O', 'E', 'h', [10, 3]], ['E', 'A', 'r', [-8, -8]]],
      rightAngles: [{ vertex: [0, 0, 0], a: [0, 0, 3 * Math.SQRT2 / 2], b: [-Math.sqrt(3) / 2, -Math.sqrt(3) / 2, 0], size: .22 }],
      sphere: { center: [0, 0, 3 * Math.SQRT2 / 2], R: Math.sqrt(6) }, labelOffsets: { O: [12, -10], E: [13, 14] }
    },
    figureCaption: '球心是棱锥顶点 O，A、B、C、D 在球面上而 O 不在球面上，因此不是四棱锥的外接球。E 为底面中心，OE⊥EA，OA²=OE²+EA²。',
    solution: [
      '设底面中心为 \\(E\\)，棱锥高 \\(OE=h\\)。由体积 \\(\\dfrac13\\cdot(\\sqrt3)^2\\cdot h=\\dfrac{3\\sqrt2}{2}\\)，得 \\(h=\\dfrac{3\\sqrt2}{2}\\)。',
      '底面正方形外接圆半径 \\(EA=\\dfrac{\\sqrt2}{2}\\cdot\\sqrt3=\\dfrac{\\sqrt6}{2}\\)。在直角三角形 \\(OEA\\) 中，\\(OA^2=OE^2+EA^2=\\dfrac92+\\dfrac32=6\\)。',
      '以 O 为球心、OA 为半径的球，其表面积为 \\(4\\pi OA^2=24\\pi\\)。'
    ],
    answer: '\\(24\\pi\\)。注意：该球不经过顶点 O，不是四棱锥的外接球。',
    source: { title: '21世纪教育网 · 2013年新课标Ⅱ卷第15题解析', url: 'https://zy.21cnjy.com/17396662' }
  },
  {
    id: '2014-dagang-li-8', year: 2014, paper: '全国大纲卷 · 理科', number: '8', chapter: 'sphere', subtype: '正四棱锥外接球',
    statement: ['正四棱锥的顶点都在同一球面上，若该棱锥的高为 \\(4\\)，底面边长为 \\(2\\)，则该球的表面积为（　　）'],
    options: ['\\(\\dfrac{81\\pi}{4}\\)', '\\(16\\pi\\)', '\\(9\\pi\\)', '\\(\\dfrac{27\\pi}{4}\\)'],
    figure: { preset: 'labModel', modelId: 'pyramid-circum', params: { h: 4 }, azimuth: 34, elevation: 22, title: '底面边长2、高4的正四棱锥及其外接球' },
    figureCaption: '按题设底边 a=2、高 h=4 精确建模；五个顶点共球，球心位于高线上，到底面距离为 7/4，半径 R=9/4。',
    solution: [
      '设底面中心为 \\(M\\)，正方形对角线的一半（底面外接圆半径）为 \\(r=\\sqrt2\\)。设外接球半径为 \\(R\\)，球心为 \\(O\\)。',
      '由正四棱锥的对称性，球心 O 在高线 \\(PM\\) 上，且 O 到顶点 P 与底面顶点 A 的距离都为 R。当球心在棱锥内部时，\\(OM=4-R\\)。',
      '在直角三角形 \\(OMA\\) 中，\\(R^2=(4-R)^2+(\\sqrt2)^2\\)，化简得 \\(8R=18\\)，所以 \\(R=\\dfrac94\\)。',
      '球的表面积 \\(S=4\\pi R^2=4\\pi\\cdot\\dfrac{81}{16}=\\dfrac{81\\pi}{4}\\)。'
    ],
    answer: '选 A，\\(\\dfrac{81\\pi}{4}\\)。',
    source: { title: '百度文库 · 2014年全国大纲卷理科数学第8题', url: 'https://wk.baidu.com/view/761a725492c69ec3d5bbfd0a79563c1ec5dad7a8' }
  },
  {
    id: '2016-newnational3-li-10', year: 2016, paper: '新课标全国Ⅲ卷 · 理科', number: '10', chapter: 'sphere', subtype: '棱柱内最大球（四面相切）',
    statement: ['在封闭的直三棱柱 \\(ABC-A_1B_1C_1\\) 内有一个体积为 \\(V\\) 的球，若 \\(AB\\perp BC,AB=6,BC=8,AA_1=3\\)，则 \\(V\\) 的最大值是（　　）'],
    options: ['\\(4\\pi\\)', '\\(\\dfrac{9\\pi}{2}\\)', '\\(6\\pi\\)', '\\(\\dfrac{32\\pi}{3}\\)'],
    figure: {
      preset: 'labSnapshot', modelId: '2016-newnational3-li-10', azimuth: 38, elevation: 22,
      points: { B: [0, 0, 0], A: [6, 0, 0], C: [0, 8, 0], 'B₁': [0, 0, 3], 'A₁': [6, 0, 3], 'C₁': [0, 8, 3], O: [1.5, 1.5, 1.5], T: [1.5, 1.5, 3] },
      edges: [['A', 'B'], ['B', 'C'], ['C', 'A'], ['A₁', 'B₁'], ['B₁', 'C₁'], ['C₁', 'A₁'], ['A', 'A₁'], ['B', 'B₁'], ['C', 'C₁']],
      hidden: ['BA', 'BC', 'BB₁'], faces: [['A', 'B', 'C'], ['A', 'B', 'B₁', 'A₁']], radii: [['O', 'T', 'r=3/2', [8, -7]]],
      tangents: [[1.5, 1.5, 0], [1.5, 1.5, 3], [0, 1.5, 1.5], [1.5, 0, 1.5]],
      rightAngles: [{ vertex: [1.5, 1.5, 3], a: [1.5, 1.5, 1.5], b: [6, 0, 3], size: .3 }],
      sphere: { center: [1.5, 1.5, 1.5], R: 1.5, type: 'in' }, labelOffsets: { O: [-15, 12], T: [-12, -8] }
    },
    figureCaption: '最大球 R=3/2，取球心 O(3/2,3/2,3/2)。它与上下底面和 x=0、y=0 两个侧面相切；到斜面的距离为 27/10，大于 3/2，并未与五个面都相切。',
    solution: [
      '在底面直角三角形中，\\(AC=\\sqrt{6^2+8^2}=10\\)，其内切圆半径 \\(r_0=\\dfrac{6+8-10}{2}=2\\)。',
      '球在棱柱内部，半径受上下底面限制：\\(R\\leq\\dfrac{AA_1}{2}=\\dfrac32\\)。取球心 \\(O\\left(\\dfrac32,\\dfrac32,\\dfrac32\\right)\\)，它到上下底面、侧面 \\(x=0\\) 与 \\(y=0\\) 的距离都为 \\(\\dfrac32\\)，且到斜面的距离为 \\(\\dfrac{24-4\\cdot\\frac32-3\\cdot\\frac32}{5}=\\dfrac{27}{10}>\\dfrac32\\)，所以半径 \\(\\dfrac32\\) 确实可以取到。',
      '因此最大球半径为 \\(\\dfrac32\\)，最大体积 \\(V_{\\max}=\\dfrac43\\pi\\left(\\dfrac32\\right)^3=\\dfrac{9\\pi}{2}\\)。',
      '辨析：该球与上下底面及两个直角侧面相切，但与斜边所在侧面的距离为 \\(\\dfrac{27}{10}\\)，大于 \\(\\dfrac32\\)，所以不是与五个面全切的内切球。'
    ],
    answer: '选 B，\\(\\dfrac{9\\pi}{2}\\)。',
    source: { title: '中国教育在线 · 2016年全国卷Ⅲ试题汇总', url: 'https://gaokao.eol.cn/shiti/zhenti/201606/t20160609_1411083.shtml' }
  },
  {
    id: '2017-tianjin-li-10', year: 2017, paper: '天津卷 · 理科', number: '10', chapter: 'sphere', subtype: '正方体外接球',
    statement: ['已知一个正方体的所有顶点在一个球面上，若这个正方体的表面积为 \\(18\\)，则这个球的体积为________。'],
    figure: {
      preset: 'labSnapshot', modelId: '2017-tianjin-li-10', azimuth: 38, elevation: 22,
      points: { A: [-Math.sqrt(3) / 2, -Math.sqrt(3) / 2, -Math.sqrt(3) / 2], B: [Math.sqrt(3) / 2, -Math.sqrt(3) / 2, -Math.sqrt(3) / 2], C: [Math.sqrt(3) / 2, Math.sqrt(3) / 2, -Math.sqrt(3) / 2], D: [-Math.sqrt(3) / 2, Math.sqrt(3) / 2, -Math.sqrt(3) / 2], 'A₁': [-Math.sqrt(3) / 2, -Math.sqrt(3) / 2, Math.sqrt(3) / 2], 'B₁': [Math.sqrt(3) / 2, -Math.sqrt(3) / 2, Math.sqrt(3) / 2], 'C₁': [Math.sqrt(3) / 2, Math.sqrt(3) / 2, Math.sqrt(3) / 2], 'D₁': [-Math.sqrt(3) / 2, Math.sqrt(3) / 2, Math.sqrt(3) / 2], O: [0, 0, 0] },
      edges: [['A', 'B'], ['B', 'C'], ['C', 'D'], ['D', 'A'], ['A₁', 'B₁'], ['B₁', 'C₁'], ['C₁', 'D₁'], ['D₁', 'A₁'], ['A', 'A₁'], ['B', 'B₁'], ['C', 'C₁'], ['D', 'D₁']],
      hidden: ['CD', 'DA', 'DD₁'], faces: [['A', 'B', 'B₁', 'A₁'], ['B', 'C', 'C₁', 'B₁'], ['C', 'D', 'D₁', 'C₁'], ['D', 'A', 'A₁', 'D₁'], ['A₁', 'B₁', 'C₁', 'D₁'], ['A', 'B', 'C', 'D']], radii: [['A', 'C₁', '2R=3', [28, -5]]],
      rightAngles: [{ vertex: [-Math.sqrt(3) / 2, Math.sqrt(3) / 2, -Math.sqrt(3) / 2], a: [-Math.sqrt(3) / 2, -Math.sqrt(3) / 2, -Math.sqrt(3) / 2], b: [Math.sqrt(3) / 2, Math.sqrt(3) / 2, Math.sqrt(3) / 2], size: .18 }],
      sphere: { center: [0, 0, 0], R: 1.5 }, labelOffsets: { O: [11, 14] }
    },
    figureCaption: '按表面积 18 求得棱长 a=√3 建模；八个顶点均在球面上，体对角线 AC₁=2R=3 经过球心 O。',
    solution: [
      '设正方体棱长为 \\(a\\)，则 \\(6a^2=18\\)，得 \\(a=\\sqrt3\\)。',
      '正方体的体对角线就是外接球直径：\\(2R=\\sqrt3a=3\\)，所以 \\(R=\\dfrac32\\)。',
      '球的体积 \\(V=\\dfrac43\\pi R^3=\\dfrac43\\pi\\cdot\\dfrac{27}{8}=\\dfrac{9\\pi}{2}\\)。'
    ],
    answer: '\\(\\dfrac{9\\pi}{2}\\)。',
    source: { title: '百度文库 · 2017年天津理科数学第10题解析', url: 'https://wk.baidu.com/view/e790b0c36237ee06eff9aef8941ea76e58fa4af5' }
  },
  {
    id: '2022-newgaokao1-8', year: 2022, paper: '新高考全国Ⅰ卷', number: '8', chapter: 'sphere', subtype: '正四棱锥外接球与体积范围',
    statement: ['已知正四棱锥的侧棱长为 \\(l\\)，其各顶点都在同一球面上。若该球的体积为 \\(36\\pi\\)，且 \\(3\\leq l\\leq 3\\sqrt3\\)，则该正四棱锥体积的取值范围是（　　）'],
    options: ['\\(\\left[18,\\dfrac{81}{4}\\right]\\)', '\\(\\left[\\dfrac{27}{4},\\dfrac{81}{4}\\right]\\)', '\\(\\left[\\dfrac{27}{4},\\dfrac{64}{3}\\right]\\)', '\\([18,27]\\)'],
    figure: {
      preset: 'labSnapshot', modelId: '2022-newgaokao1-8', azimuth: 36, elevation: 21,
      points: { A: [-2, -2, -1], B: [2, -2, -1], C: [2, 2, -1], D: [-2, 2, -1], M: [0, 0, -1], P: [0, 0, 3], O: [0, 0, 0] },
      edges: [['P', 'A'], ['P', 'B'], ['P', 'C'], ['P', 'D'], ['A', 'B'], ['B', 'C'], ['C', 'D'], ['D', 'A']],
      hidden: ['PD', 'CD', 'DA'], faces: [['P', 'A', 'B'], ['P', 'B', 'C'], ['A', 'B', 'C', 'D']],
      radii: [['O', 'B', 'R=3', [5, -15]], ['O', 'M', '1', [-17, 10]], ['M', 'B', 'ρ=2√2', [4, 16]]],
      rightAngles: [{ vertex: [0, 0, -1], a: [0, 0, 0], b: [2, -2, -1], size: .24 }],
      sphere: { center: [0, 0, 0], R: 3 }, labelOffsets: { O: [-13, -9], M: [-14, 13] }
    },
    figureCaption: '图中取体积最大值时的位置：R=3，h=4，a=4，侧棱 l=2√6。M 为底面中心，OM=1，MB=ρ=2√2，OB=R=3。',
    solution: [
      '由球的体积 \\(36\\pi\\)，得 \\(\\dfrac43\\pi R^3=36\\pi\\)，所以 \\(R=3\\)。设正四棱锥高为 \\(h\\)，底面正方形边长为 \\(a\\)，底面外接圆半径为 \\(\\dfrac{a}{\\sqrt2}\\)。',
      '球心在高线上，由球心到底面顶点与顶点 P 等距，得 \\(R^2=(h-R)^2+\\dfrac{a^2}{2}\\)，即 \\(\\dfrac{a^2}{2}=6h-h^2\\)。',
      '又侧棱 \\(l^2=h^2+\\dfrac{a^2}{2}=6h\\)，所以 \\(h=\\dfrac{l^2}{6}\\)，\\(a^2=2l^2-\\dfrac{l^4}{18}\\)，体积 \\(V=\\dfrac13a^2h=\\dfrac19\\left(l^4-\\dfrac{l^6}{36}\\right)\\)。',
      '求导得 \\(V^{\\prime}(l)=\\dfrac{l^3(24-l^2)}{54}\\)。在 \\(3\\leq l\\leq 3\\sqrt3\\) 上，函数在 \\(l=2\\sqrt6\\) 处取最大值 \\(V=\\dfrac{64}{3}\\)。',
      '比较端点：\\(V(3)=\\dfrac{27}{4}\\)，\\(V(3\\sqrt3)=\\dfrac{81}{4}\\)，故值域为 \\(\\left[\\dfrac{27}{4},\\dfrac{64}{3}\\right]\\)。'
    ],
    answer: '选 C，\\(\\left[\\dfrac{27}{4},\\dfrac{64}{3}\\right]\\)。',
    source: { title: '人人文库 · 2022年新高考Ⅰ卷第8题解析', url: 'https://www.renrendoc.com/paper/387909961.html' }
  }
);
