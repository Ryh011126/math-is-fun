
/* ===== data.js ===== */
window.SITE_DATA = {
  range: '2007—2024',
  chapters: [
    {
      id: 'structure', number: 1, title: '几何体结构、三视图与直观图', shortTitle: '结构与视图', english: 'SOLIDS & VIEWS',
      summary: '辨认柱、锥、台、球的结构特征，完成空间体与平面视图之间的相互转换。',
      description: '从棱、面、顶点的关系入手，识别组合体与旋转体；由三视图还原几何体时，要同时满足三个方向的投影约束。',
      tags: ['结构特征', '三视图', '斜二测'],
      knowledge: [
        '棱柱的侧棱平行且相等；棱锥各侧面有公共顶点；棱台由平行于底面的平面截棱锥得到。',
        '三视图遵循“长对正、高平齐、宽相等”，可见轮廓用实线，不可见轮廓按规定处理。',
        '还原组合体时先确定外轮廓，再判断孔、槽、切角等局部结构；不能仅凭一个视图猜测。',
        '斜二测画法中，平行性保持不变，但角度与一般长度关系会改变。'
      ],
      formula: '\\[S_{\\text{直观图}}=\\frac{\\sqrt{2}}{4}S_{\\text{原平面图形}}\\quad(\\text{仅适用于 }xOy\\text{ 平面内的斜二测})\\]',
      flow: [
        { title: '读轮廓', text: '确定最高、最宽与前后层次' }, { title: '定主体', text: '先还原柱、锥、球等主体' },
        { title: '补细节', text: '用虚线和尺寸识别切割组合' }, { title: '三向复核', text: '逐一对照主视、侧视、俯视' }
      ],
      pitfall: '三视图中的“点”可能是多条棱或顶点的投影重合；斜二测的面积比不能随意套用到空间几何体的表面积。',
      figure: { preset: 'cube', title: '正方体结构示意图' },
      method: { identify: '柱锥台球的底面、侧棱与旋转轴', solve: '三视图联动还原，必要时分层拆分', check: '长对正、高平齐、宽相等' }
    },
    {
      id: 'measure', number: 2, title: '表面积、体积与等积转化', shortTitle: '度量与体积', english: 'AREA & VOLUME',
      summary: '用展开、分割、补形和等积转化处理几何体的表面积与体积。',
      description: '面积看展开与组成，体积看底面与高。遇到斜高、真实高或底面不易求时，先作截面或转换顶点，把未知量转化为可计算量。',
      tags: ['表面积', '体积', '等积法'],
      knowledge: [
        '柱体体积为底面积乘高，锥体体积为同底等高柱体的三分之一；高必须垂直于底面。',
        '旋转体的侧面积来自展开图：圆柱展开为矩形，圆锥展开为扇形，圆台展开为扇环。',
        '组合体先分割为基本体再求代数和；公共面不外露，求表面积时不能重复计算。',
        '三棱锥可更换顶点与底面，体积不变；同底或同高关系常用于建立体积比。'
      ],
      formula: '\\[V_{\\text{柱}}=Sh,\\qquad V_{\\text{锥}}=\\frac{1}{3}Sh,\\qquad S_{\\text{圆锥侧}}=\\pi rl\\]',
      flow: [
        { title: '拆分', text: '把组合体分成基本几何体' }, { title: '找底高', text: '选定底面并作出对应的高' },
        { title: '列公式', text: '区分侧面积、表面积与体积' }, { title: '查单位', text: '检查次数、量纲与重复面' }
      ],
      pitfall: '斜棱长不一定等于几何体的高；表面积包含哪些面要由题意决定，容器、无盖体和嵌入体尤其容易漏面或多面。',
      figure: { preset: 'pyramid', params: { diagonal: true }, title: '四棱锥的底面与高示意图' },
      method: { identify: '基本体组成、真实高与外露表面', solve: '分割补形、展开或更换三棱锥底面', check: '高垂直底面，面积体积单位正确' }
    },
    {
      id: 'sphere', number: 3, title: '外接球、内切球与球截面', shortTitle: '球与切接模型', english: 'SPHERE MODELS',
      summary: '由球心等距与截面圆性质定位球心，处理柱、锥与球的切接问题。',
      description: '球问题的关键是球心。外接球利用球心到各顶点等距，内切球利用球心到各面等距；轴截面把空间问题化为平面圆问题，旋转模型帮助看清球心与切点。',
      tags: ['外接球', '内切球', '棱柱与棱锥切接'],
      knowledge: [
        '球的任意截面都是圆；球心到截面圆心的连线垂直于截面，满足球半径、截面圆半径与球心距的勾股关系。',
        '直棱柱存在外接球时，球心在上下底面外接圆圆心连线的中点；底面多边形必须共圆。长方体体对角线就是外接球直径。',
        '正棱锥的外接球球心在它的对称轴上，由球心到顶点与底面各顶点的距离相等确定；当棱锥较矮时，球心可能落在底面下方。',
        '正三棱柱存在内切球的充要条件是高等于底面内切圆直径；正四棱锥的内切球球心在轴上，可用轴截面内切圆半径求出。',
        '正四面体中，外接球与内切球同心，R = √6a/4，r = √6a/12，且 R = 3r。',
        '多面体若存在内切球，可用体积分割得到 r = 3V/S表；解题后要检查球与每一个面都相切。'
      ],
      formula: '\\[R^2=r^2+\\left(\\frac h2\\right)^2\\quad(\\text{直棱柱}),\\qquad R=\\frac{\\sqrt{a^2+b^2+c^2}}2\\quad(\\text{长方体}),\\qquad r=\\frac{3V}{S_{\\text{表}}}\\quad(\\text{存在内切球时})\\]',
      flow: [
        { title: '定球心', text: '由等距或对称性确定位置' }, { title: '作截面', text: '选取过球心的关键平面' },
        { title: '建直角', text: '连接半径并寻找勾股关系' }, { title: '验切接', text: '检查顶点共球或各面相切' }
      ],
      pitfall: '正三棱柱不一定有内切球，只有高恰好等于底面内切圆直径时才同时与五个面相切；正四棱锥外接球球心可能在底面下方，不能默认球心在棱锥内部。',
      figure: { preset: 'sphereBox', params: { dimensions: [1.8, 1.15, 1.25] }, title: '长方体外接球的准确投影示意图' },
      figureCaption: '长方体中心与球心重合，八个顶点到球心距离均为 R；圆形轮廓与水平赤道圆按同一投影绘制。',
      lab3d: true,
      method: { identify: '顶点共球、各面相切与对称轴', solve: '定位球心，过球心作截面转化为圆', check: '所有相关点或面到球心距离一致' }
    },
    {
      id: 'parallel', number: 4, title: '空间平行关系的判定与证明', shortTitle: '平行关系', english: 'PARALLELISM',
      summary: '在线线、线面、面面平行之间转化，掌握中位线、平行四边形等常用构造。',
      description: '证明平行的主线是“线线平行—线面平行—面面平行”。从结论反推需要的条件，再在图中寻找中点、平行四边形或已知平行面。',
      tags: ['线线平行', '线面平行', '面面平行'],
      knowledge: [
        '判定线面平行：平面外一条直线与平面内一条直线平行，则该直线与此平面平行。',
        '线面平行的性质：过该直线作平面与已知平面相交，则该直线与交线平行。',
        '判定面面平行：一个平面内两条相交直线分别平行于另一个平面，则两平面平行。',
        '常见构造包括三角形中位线、平行四边形对边，以及柱体相对棱和相对面。'
      ],
      formula: '\\[a\\not\\subset\\alpha,\\quad b\\subset\\alpha,\\quad a\\parallel b\\ \\Longrightarrow\\ a\\parallel\\alpha\\]',
      flow: [
        { title: '看结论', text: '判断要证线线、线面还是面面' }, { title: '找桥梁', text: '在目标平面内寻找候选平行线' },
        { title: '补中点', text: '用中位线或平行四边形构造' }, { title: '写条件', text: '明确线在面内外与相交条件' }
      ],
      pitfall: '证明线面平行时必须写明直线不在平面内；证明面面平行时，一个平面内的两条直线必须相交，不能只写两条平行线。',
      figure: { preset: 'cube', title: '正方体中的平行关系示意图' },
      method: { identify: '中点、平行四边形、柱体相对面', solve: '在线线、线面、面面平行之间转化', check: '面外线与面内线、两相交直线不可缺' }
    },
    {
      id: 'perpendicular', number: 5, title: '空间垂直关系的判定与证明', shortTitle: '垂直关系', english: 'PERPENDICULARITY',
      summary: '围绕线面垂直展开，完成线线、线面与面面垂直的条件转化。',
      description: '垂直证明通常以线面垂直为核心：先证明一条直线垂直于平面内两条相交直线，再利用线面垂直的性质推出所需的线线或面面垂直。',
      tags: ['线线垂直', '线面垂直', '面面垂直'],
      knowledge: [
        '判定线面垂直：一条直线垂直于平面内两条相交直线，则该直线垂直于此平面。',
        '线面垂直的性质：直线垂直于平面，则它垂直于平面内任意一条直线。',
        '判定面面垂直：一个平面经过另一个平面的一条垂线，则两平面垂直。',
        '等腰三角形底边中线、菱形对角线、圆直径所对圆周角等，都是常见的平面垂直来源。'
      ],
      formula: '\\[a\\perp b,\\ a\\perp c,\\ b\\cap c=O,\\ b,c\\subset\\alpha\\ \\Longrightarrow\\ a\\perp\\alpha\\]',
      flow: [
        { title: '锁定线面', text: '选择最容易证明的一组线面垂直' }, { title: '找两相交线', text: '在平面内寻找两条相交垂线' },
        { title: '迁移条件', text: '用平行或线面垂直性质转化' }, { title: '回到结论', text: '由线面垂直推出目标关系' }
      ],
      pitfall: '一条直线只垂直于平面内一条直线，不能推出线面垂直；异面直线所成角为直角也称垂直，但证明时要说清转化过程。',
      figure: { preset: 'tetrahedron', params: { altitude: true }, title: '三棱锥中的高与底面垂直示意图' },
      figureCaption: 'PO 为底面 ABC 的垂线段，O 是垂足；顶点与底面坐标保证 PO 的方向垂直于底面。',
      method: { identify: '等腰、菱形、圆与已知线面垂直', solve: '以线面垂直为枢纽进行双向转化', check: '两条平面内直线必须相交' }
    },
    {
      id: 'angle', number: 6, title: '异面直线角、线面角与二面角', shortTitle: '空间角', english: 'SPACE ANGLES',
      summary: '用平移、垂足与法向量构造空间角，区分三类角的定义和范围。',
      description: '综合几何法重在“作出所求角”，空间向量法重在“选对向量”。两种方法都要把最终的向量夹角转化为题目所要求的角。',
      tags: ['异面直线角', '线面角', '二面角'],
      knowledge: [
        '异面直线所成角通过平移其中一条直线得到，取两条方向向量夹角中的锐角或直角。',
        '线面角是直线与其在平面内射影所成的锐角或直角；向量计算时方向向量与法向量对应正弦。',
        '二面角的大小由其平面角度量：在两个半平面内分别作棱的垂线，且两条垂线共点于棱上。',
        '法向量夹角与二面角可能相等也可能互补，必须结合图形或法向量方向判断。'
      ],
      formula: '\\[\\cos\\theta=\\frac{|\\vec u\\cdot\\vec v|}{|\\vec u||\\vec v|},\\qquad \\sin\\varphi=\\frac{|\\vec u\\cdot\\vec n|}{|\\vec u||\\vec n|}\\]',
      flow: [
        { title: '辨角型', text: '明确线线、线面还是二面角' }, { title: '建坐标', text: '选两两垂直的轴并写准坐标' },
        { title: '求向量', text: '计算方向向量或平面法向量' }, { title: '定角值', text: '处理绝对值、范围与锐钝' }
      ],
      pitfall: '线面角公式使用正弦而非余弦；二面角不能机械地对法向量余弦取绝对值，若题目所给为钝二面角，要保留负余弦。',
      figure: { preset: 'cube', title: '正方体中的方向与法向量示意图' },
      method: { identify: '平移方向、射影、棱上共点垂线', solve: '几何作角或建立坐标求法向量', check: '角的范围、公式和锐钝方向' }
    },
    {
      id: 'distance', number: 7, title: '点面距离与体积转化', shortTitle: '距离与转化', english: 'DISTANCE & TRANSFORM',
      summary: '作垂线求点面距离，或借助等体积法避开难以确定的垂足。',
      description: '距离问题首先要找到“点到面的垂线段”。若垂足难作，可将点面距离看作某个三棱锥的高，通过更换底面利用等体积关系求解。',
      tags: ['点面距离', '线面距离', '等体积'],
      knowledge: [
        '点到平面的距离是该点到平面垂线段的长度；直线与平面平行时，线面距离转化为线上任一点到平面的距离。',
        '三棱锥更换顶点和底面后体积不变，可用容易计算的底面积与高表示同一个体积。',
        '坐标法中，点面距离等于点在法向量方向上的投影长度。',
        '异面直线距离、面面距离常先转化为点面距离，不宜直接凭图连线。'
      ],
      formula: '\\[d=\\frac{|\\overrightarrow{AP}\\cdot\\vec n|}{|\\vec n|},\\qquad V_{P-ABC}=\\frac13S_{\\triangle ABC}\\,d\\]',
      flow: [
        { title: '定垂足', text: '寻找或构造点到平面的垂线' }, { title: '选底面', text: '优先选择面积和高易求的面' },
        { title: '等体积', text: '用两种方式表示同一锥体体积' }, { title: '解距离', text: '代入公式并检验距离非负' }
      ],
      pitfall: '点到某个面的距离必须对应该面的垂线，不能把斜高或侧棱当高；使用等体积法时四个顶点必须属于同一个三棱锥。',
      figure: { preset: 'tetrahedron', params: { altitude: true }, title: '点面距离与三棱锥高示意图' },
      method: { identify: '垂足、平行关系与可更换的底面', solve: '直接作高、向量投影或等体积', check: '距离非负，体积对应同一锥体' }
    },
    {
      id: 'section', number: 8, title: '截面、动点与空间最值', shortTitle: '截面与动态', english: 'SECTIONS & MOTION',
      summary: '用共面、共线与交线确定截面，用参数和投影研究动态几何量。',
      description: '截面由平面与几何体各面的交线组成，动态问题则需要描述变量范围。先确定不变量，再选择参数、坐标或展开图表达目标量。',
      tags: ['截面', '动点轨迹', '空间最值'],
      knowledge: [
        '确定截线要找平面与几何体表面的公共点，同一面内的两个公共点连线才是截痕。',
        '平面与平行平面的交线互相平行，可用于补全截面；截面顶点必在几何体的棱或面上。',
        '动点问题先写清运动范围与不变量，再选择长度参数或坐标参数建立目标函数。',
        '折线最短可考虑展开为平面；空间路径展开时必须保证各段确实落在被展开的相邻面上。'
      ],
      formula: '\\[\\text{单位正方体截面示例：}\\quad x+y+z=t,\\qquad 0<t<3\\]',
      flow: [
        { title: '找交点', text: '确定截面与各棱的公共点' }, { title: '连截线', text: '只连接同一表面内的交点' },
        { title: '设参数', text: '用参数描述动点或截面位置' }, { title: '查端点', text: '检查定义域与截面退化情形' }
      ],
      pitfall: '空间图中看似相交的两条线不一定共面；截面边只能在几何体同一个表面内连接，动态问题还要单独检查端点和退化位置。',
      figure: { preset: 'cube', title: '单位正方体截面实验示意图' }, lab: true,
      method: { identify: '公共点、平行面、运动范围与不变量', solve: '补全截线，参数化后转为函数或平面问题', check: '同一面内连线，检验端点与退化' }
    }
  ],
  questions: []
};

/* ===== questions.js ===== */
window.SITE_DATA.questions = [
  {
    id: '2007-tianjin-li-12', year: 2007, paper: '天津卷 · 理科', number: '12', chapter: 'sphere', subtype: '长方体外接球',
    statement: ['一个长方体的各顶点均在同一球的球面上，且一个顶点上的三条棱的长分别为 \\(1,2,3\\)，则此球的表面积为________。'],
    figure: { preset: 'labSnapshot', modelId: '2007-tianjin-li-12', azimuth: 36, elevation: 22, title: '棱长为1、2、3的长方体及其外接球' },
    figureCaption: '按棱长 1、2、3 建模；体对角线 AC₁ 经过球心 O，长度为 2R，八个顶点均在球面上。',
    solution: [
      '设球半径为 \\(R\\)。长方体的八个顶点共球，球心位于体对角线中点，因此体对角线等于球的直径。',
      '由空间勾股定理，\\(2R=\\sqrt{1^2+2^2+3^2}=\\sqrt{14}\\)。',
      '球的表面积 \\(S=4\\pi R^2=\\pi(2R)^2=14\\pi\\)。'
    ],
    answer: '\\(14\\pi\\)。',
    source: { title: '学科网 · 2007年天津卷理科数学原卷', url: 'https://m.zxxk.com/soft/35883135.html' }
  },
  {
    id: '2008-national1-li-11', year: 2008, paper: '全国卷Ⅰ · 理科', number: '11', chapter: 'angle', subtype: '斜三棱柱与线面角',
    statement: ['已知三棱柱 \\(ABC-A_1B_1C_1\\) 的侧棱与底面边长都相等，\\(A_1\\) 在底面 \\(ABC\\) 内的射影为 \\(\\triangle ABC\\) 的中心，则 \\(AB_1\\) 与底面 \\(ABC\\) 所成角的正弦值等于（　　）'],
    options: ['\\(\\dfrac13\\)', '\\(\\dfrac{\\sqrt2}{3}\\)', '\\(\\dfrac{\\sqrt3}{3}\\)', '\\(\\dfrac23\\)'],
    figure: {
      title: '满足射影条件的斜三棱柱',
      points: { A: [0, 0, 0], B: [1, 0, 0], C: [.5, Math.sqrt(3) / 2, 0], 'A₁': [.5, Math.sqrt(3) / 6, Math.sqrt(6) / 3], 'B₁': [1.5, Math.sqrt(3) / 6, Math.sqrt(6) / 3], 'C₁': [1, Math.sqrt(3) / 2, Math.sqrt(6) / 3], O: [.5, Math.sqrt(3) / 6, 0] },
      edges: [['A', 'B'], ['B', 'C'], ['C', 'A'], ['A₁', 'B₁'], ['B₁', 'C₁'], ['C₁', 'A₁'], ['A', 'A₁'], ['B', 'B₁'], ['C', 'C₁']],
      hidden: ['AC', 'CC₁'], aux: [['A₁', 'O'], ['A', 'B₁']], faces: [['A', 'B', 'B₁', 'A₁']]
    },
    figureCaption: '取公共棱长为 1；\\(A_1O\\perp\\) 底面，O 为等边三角形 ABC 的中心，辅助线为 \\(AB_1\\)。',
    solution: [
      '设公共棱长为 \\(a\\)，底面中心为 \\(O\\)。由射影条件，\\(A_1A=A_1B=A_1C=a\\)，故三棱锥 \\(A_1-ABC\\) 为正四面体。',
      '底面等边三角形中 \\(AO=\\frac{\\sqrt3}{3}a\\)，所以 \\(A_1O=\\sqrt{a^2-AO^2}=\\frac{\\sqrt6}{3}a\\)。点 \\(B_1\\) 到底面的距离也为 \\(A_1O\\)。',
      '因为 \\(\\angle BAA_1=60^\\circ\\)，由向量或余弦定理得 \\(AB_1=\\sqrt3a\\)。',
      '设线面角为 \\(\\theta\\)，则 \\(\\sin\\theta=\\frac{A_1O}{AB_1}=\\frac{\\sqrt2}{3}\\)。'
    ],
    answer: '选 B，\\(\\dfrac{\\sqrt2}{3}\\)。',
    source: { title: '人人文库 · 2008年全国Ⅰ卷理科原卷及答案', url: 'https://www.renrendoc.com/paper/170778811.html' }
  },
  {
    id: '2009-shandong-li-18', year: 2009, paper: '山东卷 · 理科', number: '18', chapter: 'parallel', subtype: '线面平行与二面角',
    statement: [
      '如图，在直四棱柱 \\(ABCD-A_1B_1C_1D_1\\) 中，底面 \\(ABCD\\) 为等腰梯形，\\(AB\\parallel CD\\)，\\(AB=4,BC=CD=2,AA_1=2\\)，\\(E,E_1,F\\) 分别是棱 \\(AD,AA_1,AB\\) 的中点。',
      '（1）证明：直线 \\(EE_1\\parallel\\) 平面 \\(FCC_1\\)；',
      '（2）求二面角 \\(B-FC_1-C\\) 的余弦值。'
    ],
    figure: {
      title: '直四棱柱及中点辅助线',
      points: { A: [-2, 0, 0], B: [2, 0, 0], C: [1, Math.sqrt(3), 0], D: [-1, Math.sqrt(3), 0], 'A₁': [-2, 0, 2], 'B₁': [2, 0, 2], 'C₁': [1, Math.sqrt(3), 2], 'D₁': [-1, Math.sqrt(3), 2], E: [-1.5, Math.sqrt(3) / 2, 0], 'E₁': [-2, 0, 1], F: [0, 0, 0], 'F₁': [0, 0, 2] },
      edges: [['A', 'B'], ['B', 'C'], ['C', 'D'], ['D', 'A'], ['A₁', 'B₁'], ['B₁', 'C₁'], ['C₁', 'D₁'], ['D₁', 'A₁'], ['A', 'A₁'], ['B', 'B₁'], ['C', 'C₁'], ['D', 'D₁']],
      hidden: ['CD', 'DA', 'DD₁'], aux: [['E', 'E₁'], ['F₁', 'C'], ['F', 'C₁']], faces: [['A', 'B', 'B₁', 'A₁']]
    },
    figureCaption: '底面为等腰梯形，侧棱垂直底面；补出 \\(A_1B_1\\) 的中点 \\(F_1\\)，显示证明所用辅助线。',
    solution: [
      '取 \\(F_1\\) 为 \\(A_1B_1\\) 的中点。由三角形中位线定理，\\(EE_1\\parallel A_1D\\)。又 \\(A_1F_1\\parallel DC\\) 且 \\(A_1F_1=DC\\)，故 \\(A_1F_1CD\\) 为平行四边形，从而 \\(A_1D\\parallel F_1C\\)。',
      '因为 \\(F_1C\\subset\\) 平面 \\(FCC_1\\)，且 \\(EE_1\\not\\subset\\) 平面 \\(FCC_1\\)，所以 \\(EE_1\\parallel\\) 平面 \\(FCC_1\\)。',
      '底面内可得 \\(BF=BC=CF=2\\)。取 \\(O\\) 为 \\(CF\\) 中点，则 \\(BO=\\sqrt3\\)，且 \\(BO\\perp\\) 平面 \\(CFC_1\\)。在平面 \\(CFC_1\\) 内作 \\(OP\\perp FC_1\\)，连接 \\(BP\\)，则 \\(\\angle BPO\\) 为所求二面角的平面角。',
      '由 \\(OF=1,CC_1=2,FC_1=2\\sqrt2\\)，得 \\(OP=\\frac{OF\\cdot CC_1}{FC_1}=\\frac{\\sqrt2}{2}\\)，从而 \\(BP=\\sqrt{BO^2+OP^2}=\\sqrt{\\frac72}\\)。',
      '所以 \\(\\cos\\angle BPO=\\frac{OP}{BP}=\\frac{\\sqrt7}{7}\\)。'
    ],
    answer: '（1）见证明；（2）\\(\\dfrac{\\sqrt7}{7}\\)。',
    source: { title: '百度文库 · 2009年山东理科数学解析', url: 'https://wk.baidu.com/view/35ef9d5f312b3169a451a43f' }
  },
  {
    id: '2010-shaanxi-li-7', year: 2010, paper: '陕西卷 · 理科', number: '7', chapter: 'structure', subtype: '三视图还原与体积',
    statement: ['若某空间几何体的三视图如图所示，则该几何体的体积是（　　）'],
    options: ['\\(\\dfrac13\\)', '\\(\\dfrac23\\)', '\\(1\\)', '\\(2\\)'],
    figure: {
      preset: 'threeViews', title: '横放直三棱柱的三视图重绘', scale: 70,
      origins: { front: [90, 155], side: [350, 155], top: [90, 320] },
      views: [
        { key: 'front', title: '正视图', points: [[0, 0], [Math.SQRT2, 0], [Math.SQRT2, 1], [0, 1]], edges: [[0, 1], [1, 2], [2, 3], [3, 0]], closed: true, labelX: Math.SQRT2 / 2, labelY: -1.55, labels: [{ text: '√2', at: [Math.SQRT2 / 2, -.16] }, { text: '1', at: [-.17, .5] }] },
        { key: 'side', title: '侧视图', points: [[0, 0], [Math.SQRT2, 0], [0, 1]], edges: [[0, 1], [1, 2], [2, 0]], closed: true, labelX: Math.SQRT2 / 2, labelY: -1.55, labels: [{ text: '√2', at: [Math.SQRT2 / 2, -.16] }, { text: '1', at: [-.17, .5] }] },
        { key: 'top', title: '俯视图', points: [[0, 0], [Math.SQRT2, 0], [Math.SQRT2, Math.SQRT2], [0, Math.SQRT2]], edges: [[0, 1], [1, 2], [2, 3], [3, 0]], closed: true, labelX: Math.SQRT2 / 2, labelY: .55, labels: [{ text: '√2', at: [Math.SQRT2 / 2, -.16] }] }
      ]
    },
    figureCaption: '依原图尺寸重绘：正视图与俯视图为矩形，侧视图为直角三角形；三图共用同一绘图比例。',
    solution: [
      '由三视图还原为一个横放的直三棱柱：三角形截面的两条直角边分别为 \\(1,\\sqrt2\\)，棱柱长度为 \\(\\sqrt2\\)。',
      '棱柱体积等于三角形截面积乘长度，即 \\(V=\\frac12\\times1\\times\\sqrt2\\times\\sqrt2=1\\)。'
    ],
    answer: '选 C，体积为 \\(1\\)。',
    source: { title: '人人文库 · 2010年陕西理科数学解析卷', url: 'https://www.renrendoc.com/paper/378922215.html' }
  },
  {
    id: '2011-newnational-li-15', year: 2011, paper: '新课标全国卷 · 理科', number: '15', chapter: 'measure', subtype: '球截面与棱锥体积',
    statement: ['已知矩形 \\(ABCD\\) 的顶点都在半径为 \\(4\\) 的球 \\(O\\) 的球面上，且 \\(AB=6,BC=2\\sqrt3\\)，则棱锥 \\(O-ABCD\\) 的体积为________。'],
    figure: {
      preset: 'labSnapshot', modelId: '2011-newnational-li-15', azimuth: 36, elevation: 20,
      points: { A: [-3, -Math.sqrt(3), 0], B: [3, -Math.sqrt(3), 0], C: [3, Math.sqrt(3), 0], D: [-3, Math.sqrt(3), 0], M: [0, 0, 0], O: [0, 0, 2] },
      edges: [['O', 'A'], ['O', 'B'], ['O', 'C'], ['O', 'D'], ['A', 'B'], ['B', 'C'], ['C', 'D'], ['D', 'A']],
      hidden: ['OD', 'CD', 'DA'], faces: [['O', 'A', 'B'], ['O', 'B', 'C'], ['A', 'B', 'C', 'D']],
      radii: [['O', 'A', 'R=4', [-11, -5]], ['O', 'M', 'h=2', [8, 4]], ['M', 'A', 'r=2√3', [-22, 9]]],
      rightAngles: [{ vertex: [0, 0, 0], a: [0, 0, 2], b: [-3, -Math.sqrt(3), 0], size: .34 }],
      sphere: { center: [0, 0, 2], R: 4 }, labelOffsets: { O: [13, -8], M: [11, 13] }
    },
    figureCaption: '球心 O 是棱锥顶点，A、B、C、D 在球面上（OA=4）；OM⊥底面于中心 M，OM=2，MA=2√3，构成求半径的直角三角形。',
    solution: [
      '设矩形中心为 \\(M\\)。矩形外接圆半径 \\(r=\\frac12\\sqrt{AB^2+BC^2}=2\\sqrt3\\)。',
      '球心与截面圆心的连线垂直于截面，故棱锥高 \\(OM=\\sqrt{4^2-r^2}=2\\)。',
      '矩形面积 \\(S_{ABCD}=6\\times2\\sqrt3=12\\sqrt3\\)，所以 \\(V=\\frac13\\times12\\sqrt3\\times2=8\\sqrt3\\)。'
    ],
    answer: '\\(8\\sqrt3\\)。',
    source: { title: '人人文库 · 2011年新课标全国卷理科原卷及答案', url: 'https://www.renrendoc.com/paper/261956464.html' }
  },
  {
    id: '2012-liaoning-li-16', year: 2012, paper: '辽宁卷 · 理科', number: '16', chapter: 'distance', subtype: '补形与点面距离',
    statement: ['已知正三棱锥 \\(P-ABC\\)，点 \\(P,A,B,C\\) 都在半径为 \\(\\sqrt3\\) 的球面上，若 \\(PA,PB,PC\\) 两两相互垂直，则球心到截面 \\(ABC\\) 的距离为________。'],
    figure: {
      preset: 'labSnapshot', modelId: '2012-liaoning-li-16', azimuth: 38, elevation: 22,
      points: { P: [0, 0, 0], A: [2, 0, 0], B: [0, 2, 0], C: [0, 0, 2], O: [1, 1, 1], H: [2 / 3, 2 / 3, 2 / 3] },
      edges: [['P', 'A'], ['P', 'B'], ['P', 'C'], ['A', 'B'], ['B', 'C'], ['C', 'A']],
      hidden: ['PB'], faces: [['A', 'B', 'C'], ['P', 'A', 'C']],
      radii: [['O', 'P', 'R=√3', [-58, 0]], ['O', 'H', 'd', [25, 9]]],
      rightAngles: [{ vertex: [2 / 3, 2 / 3, 2 / 3], a: [1, 1, 1], b: [2, 0, 0], size: .2 }],
      sphere: { center: [1, 1, 1], R: Math.sqrt(3) }, labelOffsets: { O: [15, -13], H: [-16, 15] }
    },
    figureCaption: '四个顶点 P、A、B、C 都在球 O 的球面上，R=√3；OH⊥平面 ABC，垂足为 H，OH=√3/3 即球心到截面的距离。',
    solution: [
      '正三棱锥中 \\(PA=PB=PC\\)，又三条侧棱两两垂直，故可补成棱长为 \\(a\\) 的正方体。其体对角线为外接球直径，\\(\\sqrt3a=2\\sqrt3\\)，所以 \\(a=2\\)。',
      '以 \\(P\\) 为原点、三条侧棱为坐标轴，则 \\(A(2,0,0),B(0,2,0),C(0,0,2)\\)，球心 \\(O(1,1,1)\\)。',
      '平面 \\(ABC\\) 的方程为 \\(x+y+z=2\\)，故所求距离 \\(d=\\frac{|1+1+1-2|}{\\sqrt3}=\\frac{\\sqrt3}{3}\\)。'
    ],
    answer: '\\(\\dfrac{\\sqrt3}{3}\\)。',
    source: { title: '人人文库 · 2012年辽宁理科第16题解析', url: 'https://www.renrendoc.com/paper/299507427.html' }
  },
  {
    id: '2013-newnational1-li-18', year: 2013, paper: '新课标Ⅰ卷 · 理科', number: '18', chapter: 'perpendicular', subtype: '垂直证明与线面角',
    statement: [
      '如图，三棱柱 \\(ABC-A_1B_1C_1\\) 中，\\(CA=CB,AB=AA_1,\\angle BAA_1=60^\\circ\\)。',
      '（Ⅰ）证明：\\(AB\\perp A_1C\\)；',
      '（Ⅱ）若平面 \\(ABC\\perp\\) 平面 \\(AA_1B_1B\\)，\\(AB=CB=2\\)，求直线 \\(A_1C\\) 与平面 \\(BB_1C_1C\\) 所成角的正弦值。'
    ],
    figure: {
      title: '三棱柱垂直证明与坐标模型',
      points: { A: [-1, 0, 0], B: [1, 0, 0], C: [0, Math.sqrt(3), 0], 'A₁': [0, 0, Math.sqrt(3)], 'B₁': [2, 0, Math.sqrt(3)], 'C₁': [1, Math.sqrt(3), Math.sqrt(3)], O: [0, 0, 0] },
      edges: [['A', 'B'], ['B', 'C'], ['C', 'A'], ['A₁', 'B₁'], ['B₁', 'C₁'], ['C₁', 'A₁'], ['A', 'A₁'], ['B', 'B₁'], ['C', 'C₁']],
      hidden: ['AC', 'CC₁'], aux: [['C', 'O'], ['A₁', 'O'], ['A₁', 'C']], faces: [['A', 'B', 'B₁', 'A₁']]
    },
    figureCaption: '按第（Ⅱ）问条件建立坐标；O 为 AB 中点，辅助线 CO、\\(A_1O\\) 用于证明第（Ⅰ）问。',
    solution: [
      '取 \\(O\\) 为 \\(AB\\) 中点，连接 \\(CO,A_1O\\)。由 \\(CA=CB\\)，得 \\(CO\\perp AB\\)。又 \\(AB=AA_1\\) 且 \\(\\angle BAA_1=60^\\circ\\)，故 \\(\\triangle ABA_1\\) 为等边三角形，从而 \\(A_1O\\perp AB\\)。',
      '因为 \\(CO\\) 与 \\(A_1O\\) 是平面 \\(COA_1\\) 内两条相交直线，所以 \\(AB\\perp\\) 平面 \\(COA_1\\)，进而 \\(AB\\perp A_1C\\)。',
      '第（Ⅱ）问中取 \\(A(-1,0,0),B(1,0,0),C(0,\\sqrt3,0),A_1(0,0,\\sqrt3)\\)。平面 \\(BB_1C_1C\\) 的一个法向量为 \\(\\vec n=(\\sqrt3,1,-1)\\)，而 \\(\\overrightarrow{A_1C}=(0,\\sqrt3,-\\sqrt3)\\)。',
      '设线面角为 \\(\\theta\\)，则 \\(\\sin\\theta=\\frac{|\\overrightarrow{A_1C}\\cdot\\vec n|}{|\\overrightarrow{A_1C}||\\vec n|}=\\frac{2\\sqrt3}{\\sqrt6\\sqrt5}=\\frac{\\sqrt{10}}5\\)。'
    ],
    answer: '（Ⅰ）见证明；（Ⅱ）\\(\\dfrac{\\sqrt{10}}5\\)。',
    source: { title: '高考立体几何题统计 · 含2013年原题', url: 'https://m.fx361.com/news/2017/1206/2825800.html' }
  },
  {
    id: '2014-newnational1-li-12', year: 2014, paper: '新课标全国Ⅰ卷 · 理科', number: '12', chapter: 'structure', subtype: '三视图与最长棱',
    statement: ['如图，网格纸上小正方形的边长为 \\(1\\)，粗实线画出的是某多面体的三视图，则该多面体的各条棱中，最长的棱的长度为（　　）'],
    options: ['\\(6\\sqrt2\\)', '\\(6\\)', '\\(4\\sqrt2\\)', '\\(4\\)'],
    figure: {
      preset: 'threeViews', title: '三棱锥三视图的网格重绘', scale: 30,
      origins: { front: [85, 160], side: [340, 160], top: [85, 330] },
      views: [
        { key: 'front', title: '正视图', points: [[0, 4], [4, 4], [4, 0], [4, 2]], edges: [[0, 1], [1, 2], [2, 0], [0, 3]], closed: true, grid: [4, 4], labelX: 2, labelY: -4.65 },
        { key: 'side', title: '侧视图', points: [[0, 0], [0, 4], [4, 2]], edges: [[0, 1], [1, 2], [2, 0]], closed: true, grid: [4, 4], labelX: 2, labelY: -4.65 },
        { key: 'top', title: '俯视图', points: [[0, 4], [4, 4], [4, 0]], edges: [[0, 1], [1, 2], [2, 0]], closed: true, grid: [4, 4], labelX: 2, labelY: .7 }
      ]
    },
    figureCaption: '逐项对照原卷扫描图重绘，每格边长为 1；正视图保留内部棱的投影，侧视图保持原图朝向。',
    solution: [
      '由三视图可还原为一个四面体。按三个视图共同确定四个顶点，可取 \\(A(0,0,4),B(4,0,4),C(4,4,2),D(4,0,0)\\)。',
      '逐棱计算：\\(AB=BD=4,BC=CD=2\\sqrt5,AD=4\\sqrt2\\)，而 \\(AC=\\sqrt{4^2+4^2+2^2}=6\\)。',
      '比较 \\(6,4,4\\sqrt2,2\\sqrt5\\)，最长棱为 \\(AC=6\\)。'
    ],
    answer: '选 B，最长棱长为 \\(6\\)。',
    source: { title: '中国教育在线 · 2014年全国Ⅰ卷原卷第3页', url: 'https://gaokao.eol.cn/shiti/zhenti/201406/t20140607_1127949_2.shtml' }
  },
  {
    id: '2015-newnational2-li-9', year: 2015, paper: '新课标全国Ⅱ卷 · 理科', number: '9', chapter: 'sphere', subtype: '球与体积最值',
    statement: ['已知 \\(A,B\\) 是球 \\(O\\) 的球面上两点，\\(\\angle AOB=90^\\circ\\)，\\(C\\) 为该球面上的动点，若三棱锥 \\(O-ABC\\) 体积的最大值为 \\(36\\)，则球 \\(O\\) 的表面积为（　　）'],
    options: ['\\(36\\pi\\)', '\\(64\\pi\\)', '\\(144\\pi\\)', '\\(256\\pi\\)'],
    figure: { preset: 'labSnapshot', modelId: '2015-newnational2-li-9', azimuth: 40, elevation: 25, title: '三棱锥体积最大时的球半径模型' },
    figureCaption: 'A、B、C 在球面上，OA=OB=OC=R；图中取体积最大的特殊位置，此时 OC⊥平面 AOB，三条半径两两垂直。',
    solution: [
      '设球半径为 \\(R\\)。以 \\(\\triangle AOB\\) 为底面，由 \\(OA=OB=R\\) 且夹角为 \\(90^\\circ\\)，得 \\(S_{\\triangle AOB}=\\frac12R^2\\)。',
      '点 \\(C\\) 到平面 \\(AOB\\) 的距离不超过 \\(R\\)，当 \\(OC\\perp\\) 平面 \\(AOB\\) 时取等号。因此 \\(V_{O-ABC}\\leq\\frac13\\cdot\\frac12R^2\\cdot R=\\frac{R^3}{6}\\)。',
      '由最大值为 \\(36\\)，得 \\(R^3=216\\)，即 \\(R=6\\)。故球的表面积为 \\(4\\pi R^2=144\\pi\\)。'
    ],
    answer: '选 C，\\(144\\pi\\)。',
    source: { title: '21世纪教育网 · 全国卷立体几何真题汇编', url: 'https://zy.21cnjy.com/6095431' }
  },
  {
    id: '2016-newnational1-li-18', year: 2016, paper: '新课标全国Ⅰ卷 · 理科', number: '18', chapter: 'perpendicular', subtype: '面面垂直与二面角',
    statement: [
      '如图，在以 \\(A,B,C,D,E,F\\) 为顶点的五面体中，面 \\(ABEF\\) 为正方形，\\(AF=2FD\\)，\\(\\angle AFD=90^\\circ\\)，且二面角 \\(D-AF-E\\) 与二面角 \\(C-BE-F\\) 都是 \\(60^\\circ\\)。',
      '（Ⅰ）证明：平面 \\(ABEF\\perp\\) 平面 \\(EFDC\\)；',
      '（Ⅱ）求二面角 \\(E-BC-A\\) 的余弦值。'
    ],
    figure: {
      title: '五面体ABEFCD的坐标重绘',
      points: { E: [0, 0, 0], F: [2, 0, 0], A: [2, 2, 0], B: [0, 2, 0], D: [1.5, 0, Math.sqrt(3) / 2], C: [.5, 0, Math.sqrt(3) / 2] },
      edges: [['A', 'B'], ['B', 'E'], ['E', 'F'], ['F', 'A'], ['F', 'D'], ['D', 'C'], ['C', 'E'], ['B', 'C'], ['A', 'D']],
      hidden: ['EF', 'FD', 'CE'], faces: [['A', 'B', 'E', 'F'], ['A', 'D', 'F']]
    },
    figureCaption: '取 FD=1 按题设坐标重绘；五个面为 ABEF、EFDC、ABCD、ADF、BCE，保留负余弦所对应的钝二面角方向。',
    solution: [
      '因为 \\(ABEF\\) 是正方形，所以 \\(AF\\perp FE\\)；又 \\(\\angle AFD=90^\\circ\\)，故 \\(AF\\perp DF\\)。由于 \\(DF,FE\\) 是平面 \\(EFDC\\) 内两条相交直线，所以 \\(AF\\perp\\) 平面 \\(EFDC\\)。',
      '又 \\(AF\\subset\\) 平面 \\(ABEF\\)，故平面 \\(ABEF\\perp\\) 平面 \\(EFDC\\)。',
      '设 \\(FD=a\\)，取 \\(E(0,0,0),F(2a,0,0),A(2a,2a,0),B(0,2a,0),D(\\frac{3a}{2},0,\\frac{\\sqrt3a}{2}),C(\\frac a2,0,\\frac{\\sqrt3a}{2})\\)。',
      '平面 \\(BEC\\) 的法向量可取 \\(\\vec m=(\\sqrt3,0,-1)\\)，平面 \\(ABC\\) 的法向量可取 \\(\\vec n=(0,\\sqrt3,4)\\)。结合二面角方向，\\(\\cos\\theta=\\frac{\\vec m\\cdot\\vec n}{|\\vec m||\\vec n|}=-\\frac{2\\sqrt{19}}{19}\\)。'
    ],
    answer: '（Ⅰ）见证明；（Ⅱ）\\(-\\dfrac{2\\sqrt{19}}{19}\\)。',
    source: { title: '中国教育在线 · 2016年全国Ⅰ卷理科数学', url: 'https://gaokao.eol.cn/shiti/zhenti/201606/t20160607_1409185.shtml' }
  },
  {
    id: '2017-newnational2-wen-18', year: 2017, paper: '新课标全国Ⅱ卷 · 文科', number: '18', chapter: 'measure', subtype: '线面平行与棱锥体积',
    statement: [
      '如图，四棱锥 \\(P-ABCD\\) 中，侧面 \\(PAD\\) 为等边三角形且垂直于底面 \\(ABCD\\)，\\(AB=BC=\\frac12AD\\)，\\(\\angle BAD=\\angle ABC=90^\\circ\\)。',
      '（1）证明：直线 \\(BC\\parallel\\) 平面 \\(PAD\\)；',
      '（2）若 \\(\\triangle PCD\\) 的面积为 \\(2\\sqrt7\\)，求四棱锥 \\(P-ABCD\\) 的体积。'
    ],
    figure: {
      title: '侧面垂直底面的四棱锥',
      points: { A: [0, 0, 0], B: [2, 0, 0], C: [2, 2, 0], D: [0, 4, 0], P: [0, 2, 2 * Math.sqrt(3)], M: [0, 2, 0] },
      edges: [['P', 'A'], ['P', 'B'], ['P', 'C'], ['P', 'D'], ['A', 'B'], ['B', 'C'], ['C', 'D'], ['D', 'A']],
      hidden: ['PD', 'CD', 'DA'], aux: [['P', 'M']], faces: [['P', 'A', 'B'], ['P', 'B', 'C']]
    },
    figureCaption: '按第（2）问求得的比例绘制；M 为 AD 中点，PM 是等边三角形 PAD 的高，也是四棱锥的高。',
    solution: [
      '由 \\(\\angle BAD=\\angle ABC=90^\\circ\\)，得 \\(BC\\parallel AD\\)。又 \\(AD\\subset\\) 平面 \\(PAD\\)，而 \\(BC\\not\\subset\\) 平面 \\(PAD\\)，所以 \\(BC\\parallel\\) 平面 \\(PAD\\)。',
      '设 \\(AB=BC=x\\)，则 \\(AD=2x\\)。取 \\(AD\\) 中点 \\(M\\)。侧面 \\(PAD\\) 为等边三角形，故 \\(PM=\\sqrt3x\\) 且 \\(PM\\perp AD\\)。由侧面与底面垂直，得 \\(PM\\perp\\) 底面。',
      '底面直角梯形面积 \\(S_{ABCD}=\\frac{AD+BC}{2}\\cdot AB=\\frac32x^2\\)。',
      '在 \\(\\triangle PCD\\) 中，\\(PC=PD=2x,CD=\\sqrt2x\\)，故其面积为 \\(\\frac{\\sqrt7}{2}x^2=2\\sqrt7\\)，解得 \\(x=2\\)。',
      '所以 \\(V=\\frac13\\cdot\\frac32x^2\\cdot\\sqrt3x=\\frac{\\sqrt3}{2}x^3=4\\sqrt3\\)。'
    ],
    answer: '（1）见证明；（2）\\(4\\sqrt3\\)。',
    source: { title: '21世纪教育网 · 2017年全国Ⅱ卷文科第18题', url: 'https://zy.21cnjy.com/4416250' }
  },
  {
    id: '2018-newnational1-li-12', year: 2018, paper: '新课标全国Ⅰ卷 · 理科', number: '12', chapter: 'section', subtype: '正方体截面面积最值',
    statement: ['已知正方体的棱长为 \\(1\\)，每条棱所在直线与平面 \\(\\alpha\\) 所成的角都相等，则 \\(\\alpha\\) 截此正方体所得截面面积的最大值为（　　）'],
    options: ['\\(\\dfrac{3\\sqrt3}{4}\\)', '\\(\\dfrac{2\\sqrt3}{3}\\)', '\\(\\dfrac{3\\sqrt2}{4}\\)', '\\(\\dfrac{\\sqrt3}{2}\\)'],
    figure: { preset: 'sectionCube', params: { t: 1.5 }, title: '正方体面积最大的正六边形截面' },
    figureCaption: '最大截面对应 \\(x+y+z=\\frac32\\)，经过六条棱的中点，是正六边形。可在本章截面实验中拖动验证。',
    solution: [
      '把正方体置于 \\([0,1]^3\\)。设平面法向量为 \\(\\vec n=(n_1,n_2,n_3)\\)。三组棱与平面所成角相等，要求 \\(|n_1|=|n_2|=|n_3|\\)，故可取截面平面族为 \\(x+y+z=t\\)。',
      '由对称性只需讨论 \\(0<t\\leq\\frac32\\)。当 \\(0<t\\leq1\\) 时，截面为三角形，面积 \\(S(t)=\\frac{\\sqrt3}{2}t^2\\)。',
      '当 \\(1\\leq t\\leq\\frac32\\) 时，截面为六边形，面积 \\(S(t)=\\frac{\\sqrt3}{2}[t^2-3(t-1)^2]=\\frac{\\sqrt3}{2}(-2t^2+6t-3)\\)。',
      '第二段在 \\(t=\\frac32\\) 时取得最大值，且大于第一段端点值，所以 \\(S_{\\max}=S(\\frac32)=\\frac{3\\sqrt3}{4}\\)。此时截面为边长 \\(\\frac{\\sqrt2}{2}\\) 的正六边形。'
    ],
    answer: '选 A，\\(\\dfrac{3\\sqrt3}{4}\\)。',
    source: { title: '中国教育在线 · 2018年全国Ⅰ卷理科原卷', url: 'https://gaokao.eol.cn/shiti/zhenti/201806/t20180608_1607098_1.shtml' }
  },
  {
    id: '2019-newnational1-li-12', year: 2019, paper: '新课标全国Ⅰ卷 · 理科', number: '12', chapter: 'sphere', subtype: '三棱锥外接球与补形',
    statement: ['已知三棱锥 \\(P-ABC\\) 的四个顶点在球 \\(O\\) 的球面上，\\(PA=PB=PC\\)，\\(\\triangle ABC\\) 是边长为 \\(2\\) 的正三角形，\\(E,F\\) 分别是 \\(PA,AB\\) 的中点，\\(\\angle CEF=90^\\circ\\)，则球 \\(O\\) 的体积为（　　）'],
    options: ['\\(8\\sqrt6\\pi\\)', '\\(4\\sqrt6\\pi\\)', '\\(2\\sqrt6\\pi\\)', '\\(\\sqrt6\\pi\\)'],
    figure: {
      preset: 'labSnapshot', modelId: '2019-newnational1-li-12', azimuth: 38, elevation: 22,
      points: { P: [0, 0, 0], A: [Math.SQRT2, 0, 0], B: [0, Math.SQRT2, 0], C: [0, 0, Math.SQRT2], O: [Math.SQRT2 / 2, Math.SQRT2 / 2, Math.SQRT2 / 2], E: [Math.SQRT2 / 2, 0, 0], F: [Math.SQRT2 / 2, Math.SQRT2 / 2, 0] },
      edges: [['P', 'A'], ['P', 'B'], ['P', 'C'], ['A', 'B'], ['B', 'C'], ['C', 'A']],
      hidden: ['PB'], aux: [['E', 'F'], ['C', 'E']], faces: [['P', 'A', 'C'], ['A', 'B', 'C']],
      radii: [['O', 'P', 'R', [-27, 6]]],
      rightAngles: [{ vertex: [Math.SQRT2 / 2, 0, 0], a: [0, 0, Math.SQRT2], b: [Math.SQRT2 / 2, Math.SQRT2 / 2, 0], size: .17 }],
      sphere: { center: [Math.SQRT2 / 2, Math.SQRT2 / 2, Math.SQRT2 / 2], R: Math.sqrt(1.5) }, labelOffsets: { O: [13, 12], E: [-14, 8] }
    },
    figureCaption: '三条侧棱两两垂直且长为 √2，P、A、B、C 四点都在球 O 的球面上，OP=R=√6/2；E、F 为中点且 CE⊥EF。',
    solution: [
      '因为 \\(E,F\\) 分别是 \\(PA,AB\\) 的中点，所以 \\(EF\\parallel PB\\)。又 \\(\\angle CEF=90^\\circ\\)，故 \\(PB\\perp CE\\)。',
      '取 \\(AC\\) 中点 \\(D\\)。由 \\(PA=PB=PC\\) 且底面为正三角形，可得 \\(AC\\perp\\) 平面 \\(BDP\\)，从而 \\(PB\\perp AC\\)。因为 \\(AC,CE\\) 是平面 \\(PAC\\) 内两条相交直线，所以 \\(PB\\perp\\) 平面 \\(PAC\\)。',
      '于是 \\(PB\\perp PA,PB\\perp PC\\)。结合 \\(PA=PB=PC\\) 及底面边长为2，得三条侧棱两两垂直且 \\(PA=PB=PC=\\sqrt2\\)。',
      '将三棱锥补成棱长为 \\(\\sqrt2\\) 的正方体，则 \\(2R=\\sqrt{2+2+2}=\\sqrt6\\)，即 \\(R=\\frac{\\sqrt6}{2}\\)。',
      '球的体积 \\(V=\\frac43\\pi R^3=\\frac43\\pi(\\frac{\\sqrt6}{2})^3=\\sqrt6\\pi\\)。'
    ],
    answer: '选 D，\\(\\sqrt6\\pi\\)。',
    source: { title: '人民网 · 2019年全国Ⅰ卷理科数学试题答案', url: 'https://edu.people.com.cn/n1/2019/0609/c1053-31126221.html' }
  },
  {
    id: '2020-national1-li-10', year: 2020, paper: '全国Ⅰ卷 · 理科', number: '10', chapter: 'sphere', subtype: '球截面与表面积',
    statement: ['已知 \\(A,B,C\\) 为球 \\(O\\) 的球面上的三个点，\\(\\odot O_1\\) 为 \\(\\triangle ABC\\) 的外接圆，若 \\(\\odot O_1\\) 的面积为 \\(4\\pi\\)，\\(AB=BC=AC=OO_1\\)，则球 \\(O\\) 的表面积为（　　）'],
    options: ['\\(64\\pi\\)', '\\(48\\pi\\)', '\\(36\\pi\\)', '\\(32\\pi\\)'],
    figure: { preset: 'labSnapshot', modelId: '2020-national1-li-10', azimuth: 35, elevation: 25, title: '球O与三角形ABC的外接圆O1' },
    figureCaption: '按解析所得 \\(R=4,r=2,OO_1=2\\sqrt3\\) 绘制；A、B、C 构成截面内的等边三角形。',
    solution: [
      '设截面圆半径为 \\(r\\)，球半径为 \\(R\\)。由 \\(\\pi r^2=4\\pi\\)，得 \\(r=2\\)。',
      '\\(\\triangle ABC\\) 为等边三角形，设边长为 \\(a\\)，则 \\(r=\\frac{a}{\\sqrt3}=2\\)，故 \\(a=2\\sqrt3\\)，从而 \\(OO_1=2\\sqrt3\\)。',
      '球心与截面圆心的连线垂直于截面，故 \\(R^2=OO_1^2+r^2=(2\\sqrt3)^2+2^2=16\\)。',
      '所以球的表面积 \\(S=4\\pi R^2=64\\pi\\)。'
    ],
    answer: '选 A，\\(64\\pi\\)。',
    source: { title: '中国教育在线 · 2020年全国Ⅰ卷理科原卷', url: 'https://gaokao.eol.cn/shiti/zhenti/202007/t20200709_1737395.shtml' }
  },
  {
    id: '2021-newgaokao1-12', year: 2021, paper: '新高考全国Ⅰ卷', number: '12', chapter: 'section', subtype: '双参数动点与位置关系',
    statement: ['在正三棱柱 \\(ABC-A_1B_1C_1\\) 中，\\(AB=AA_1=1\\)，点 \\(P\\) 满足 \\(\\overrightarrow{BP}=\\lambda\\overrightarrow{BC}+\\mu\\overrightarrow{BB_1}\\)，其中 \\(\\lambda\\in[0,1],\\mu\\in[0,1]\\)，则（　　）'],
    options: [
      '当 \\(\\lambda=1\\) 时，\\(\\triangle AB_1P\\) 的周长为定值',
      '当 \\(\\mu=1\\) 时，三棱锥 \\(P-A_1BC\\) 的体积为定值',
      '当 \\(\\lambda=\\dfrac12\\) 时，有且仅有一个点 \\(P\\)，使得 \\(A_1P\\perp BP\\)',
      '当 \\(\\mu=\\dfrac12\\) 时，有且仅有一个点 \\(P\\)，使得 \\(A_1B\\perp\\) 平面 \\(AB_1P\\)'
    ],
    figure: {
      title: '正三棱柱侧面内的双参数动点',
      points: { B: [0, 0, 0], C: [1, 0, 0], A: [.5, Math.sqrt(3) / 2, 0], 'B₁': [0, 0, 1], 'C₁': [1, 0, 1], 'A₁': [.5, Math.sqrt(3) / 2, 1], P: [.5, 0, .5] },
      edges: [['A', 'B'], ['B', 'C'], ['C', 'A'], ['A₁', 'B₁'], ['B₁', 'C₁'], ['C₁', 'A₁'], ['A', 'A₁'], ['B', 'B₁'], ['C', 'C₁']],
      hidden: ['AC', 'CC₁'], aux: [['B', 'P'], ['A₁', 'P']], faces: [['B', 'C', 'C₁', 'B₁']]
    },
    figureCaption: 'P 在矩形侧面 \\(BCC_1B_1\\) 内运动；图中取 \\(\\lambda=\\mu=\\frac12\\) 作位置示意，不代表四个选项的特定状态。',
    solution: [
      '取 \\(B(0,0,0),C(1,0,0),B_1(0,0,1),A(\\frac12,\\frac{\\sqrt3}{2},0),A_1(\\frac12,\\frac{\\sqrt3}{2},1)\\)，则 \\(P(\\lambda,0,\\mu)\\)，即 P 在侧面 \\(BCC_1B_1\\) 内及边界上运动。',
      'A 错误：当 \\(\\lambda=1\\) 时，周长为 \\(\\sqrt2+\\sqrt{1+\\mu^2}+\\sqrt{1+(1-\\mu)^2}\\)，并非常数。',
      'B 正确：当 \\(\\mu=1\\) 时，P 在 \\(B_1C_1\\) 上。因 \\(B_1C_1\\parallel BC\\)，故 \\(B_1C_1\\parallel\\) 平面 \\(A_1BC\\)，P 到固定平面的距离不变，三棱锥体积为定值。',
      'C 错误：当 \\(\\lambda=\\frac12\\) 时，垂直条件化为 \\(\\overrightarrow{A_1P}\\cdot\\overrightarrow{BP}=\\mu(\\mu-1)=0\\)，故 \\(\\mu=0\\) 或 \\(1\\)，共有两个点。',
      'D 正确：当 \\(\\mu=\\frac12\\) 时，\\(\\overrightarrow{A_1B}\\cdot\\overrightarrow{AB_1}=0\\)，且 \\(\\overrightarrow{A_1B}\\cdot\\overrightarrow{AP}=\\frac{1-\\lambda}{2}\\)。只有 \\(\\lambda=1\\) 时，\\(A_1B\\) 垂直于平面 \\(AB_1P\\) 内两条相交直线，故 P 唯一。'
    ],
    answer: '选 BD。',
    source: { title: '中国教育在线 · 2021年新高考Ⅰ卷原卷第2页', url: 'https://gaokao.eol.cn/shiti/sx/202106/t20210608_2119832_1.shtml' }
  },
  {
    id: '2022-newgaokao2-7', year: 2022, paper: '新高考全国Ⅱ卷', number: '7', chapter: 'sphere', subtype: '正三棱台外接球',
    statement: ['已知正三棱台的高为 \\(1\\)，上下底面的边长分别为 \\(3\\sqrt3\\) 和 \\(4\\sqrt3\\)，其顶点都在同一球面上，则该球的表面积为（　　）'],
    options: ['\\(100\\pi\\)', '\\(128\\pi\\)', '\\(144\\pi\\)', '\\(192\\pi\\)'],
    figure: {
      preset: 'labSnapshot', modelId: '2022-newgaokao2-7', azimuth: 34, elevation: 22,
      points: { A: [4, 0, 0], B: [-2, 2 * Math.sqrt(3), 0], C: [-2, -2 * Math.sqrt(3), 0], 'A₁': [3, 0, 1], 'B₁': [-1.5, 1.5 * Math.sqrt(3), 1], 'C₁': [-1.5, -1.5 * Math.sqrt(3), 1], M: [0, 0, 0], O: [0, 0, -3] },
      edges: [['A', 'B'], ['B', 'C'], ['C', 'A'], ['A₁', 'B₁'], ['B₁', 'C₁'], ['C₁', 'A₁'], ['A', 'A₁'], ['B', 'B₁'], ['C', 'C₁']],
      hidden: ['BC', 'B₁C₁', 'BB₁'], faces: [['A', 'B', 'C'], ['A₁', 'B₁', 'C₁'], ['A', 'B', 'B₁', 'A₁'], ['A', 'C', 'C₁', 'A₁']],
      radii: [['O', 'A', 'R=5', [7, 12]], ['O', 'M', '3', [-16, 9]], ['M', 'A', '4', [1, 19]]],
      rightAngles: [{ vertex: [0, 0, 0], a: [0, 0, -3], b: [4, 0, 0], size: .3 }],
      sphere: { center: [0, 0, -3], R: 5 }, labelOffsets: { O: [12, 15], M: [-14, -8] }
    },
    figureCaption: '六个顶点都在球 O 上，R=OA=OA₁=5；球心在底面下方、OM=3，底面外接圆半径 MA=4，由 OM²+MA²=OA² 求得 R。',
    solution: [
      '正三角形外接圆半径等于边长除以 \\(\\sqrt3\\)，所以上、下底面的外接圆半径分别为 \\(r_1=3,r_2=4\\)。',
      '把下底面中心置于 \\(z=0\\)，上底面中心置于 \\(z=1\\)。球心在两底面中心连线上，设其坐标为 \\(z=t\\)，球半径为 \\(R\\)。',
      '由六个顶点到球心等距，\\(R^2=t^2+4^2=(t-1)^2+3^2\\)，解得 \\(t=-3,R^2=25\\)。球心位于棱台外部、下底面的另一侧。',
      '所以球的表面积 \\(S=4\\pi R^2=100\\pi\\)。'
    ],
    answer: '选 A，\\(100\\pi\\)。',
    source: { title: '中国教育在线 · 2022年新高考Ⅱ卷原卷第2页', url: 'https://gaokao.eol.cn/shiti/zhenti/202206/t20220608_2230674_1.shtml' }
  },
  {
    id: '2023-newstandard1-18', year: 2023, paper: '新课标Ⅰ卷', number: '18', chapter: 'angle', subtype: '向量证明平行与二面角',
    statement: [
      '如图，在正四棱柱 \\(ABCD-A_1B_1C_1D_1\\) 中，\\(AB=2,AA_1=4\\)。点 \\(A_2,B_2,C_2,D_2\\) 分别在棱 \\(AA_1,BB_1,CC_1,DD_1\\) 上，\\(AA_2=1,BB_2=DD_2=2,CC_2=3\\)。',
      '（1）证明：\\(B_2C_2\\parallel A_2D_2\\)；',
      '（2）点 \\(P\\) 在棱 \\(BB_1\\) 上，当二面角 \\(P-A_2C_2-D_2\\) 为 \\(150^\\circ\\) 时，求 \\(B_2P\\)。'
    ],
    figure: {
      title: '正四棱柱与侧棱上的给定点',
      points: { C: [0, 0, 0], D: [2, 0, 0], B: [0, 2, 0], A: [2, 2, 0], 'C₁': [0, 0, 4], 'D₁': [2, 0, 4], 'B₁': [0, 2, 4], 'A₁': [2, 2, 4], 'C₂': [0, 0, 3], 'D₂': [2, 0, 2], 'B₂': [0, 2, 2], 'A₂': [2, 2, 1], P: [0, 2, 3] },
      edges: [['A', 'B'], ['B', 'C'], ['C', 'D'], ['D', 'A'], ['A₁', 'B₁'], ['B₁', 'C₁'], ['C₁', 'D₁'], ['D₁', 'A₁'], ['A', 'A₁'], ['B', 'B₁'], ['C', 'C₁'], ['D', 'D₁']],
      hidden: ['CD', 'DA', 'DD₁'], aux: [['B₂', 'C₂'], ['A₂', 'D₂'], ['A₂', 'C₂'], ['D₂', 'C₂'], ['P', 'A₂'], ['P', 'C₂']], faces: [['A', 'B', 'B₁', 'A₁']],
      labelOffsets: { C: [-17, 20], 'A₂': [18, 14], 'A₁': [-17, -11], 'C₂': [18, -12] }
    },
    figureCaption: '坐标与正四棱柱尺寸一致；P 取第（2）问的一个满足条件的位置 \\(P(0,2,3)\\)，另一位置 \\(P(0,2,1)\\) 也给出相同的 \\(B_2P\\)。',
    solution: [
      '以 C 为原点，\\(CD,CB,CC_1\\) 分别为 x、y、z 轴，则 \\(C_2(0,0,3),B_2(0,2,2),A_2(2,2,1),D_2(2,0,2)\\)。',
      '因为 \\(\\overrightarrow{B_2C_2}=(0,-2,1)=\\overrightarrow{A_2D_2}\\)，且两直线不重合，所以 \\(B_2C_2\\parallel A_2D_2\\)。',
      '设 \\(P(0,2,t),0\\leq t\\leq4\\)。平面 \\(A_2C_2D_2\\) 的一个法向量为 \\(\\vec n_0=(1,1,2)\\)，平面 \\(PA_2C_2\\) 的一个法向量可取 \\(\\vec n=(t-1,3-t,2)\\)。',
      '二面角为 \\(150^\\circ\\)，故法向量夹角余弦的绝对值为 \\(\\cos30^\\circ\\)。于是 \\(\\frac{|\\vec n\\cdot\\vec n_0|}{|\\vec n||\\vec n_0|}=\\frac6{\\sqrt6\\sqrt{2t^2-8t+14}}=\\frac{\\sqrt3}{2}\\)。',
      '化简得 \\(t^2-4t+3=0\\)，所以 \\(t=1\\) 或 \\(3\\)，均在棱 \\(BB_1\\) 上。两种位置均有 \\(B_2P=|t-2|=1\\)。'
    ],
    answer: '（1）见证明；（2）\\(B_2P=1\\)。',
    source: { title: '中国教育在线 · 2023年新课标Ⅰ卷原卷及原图', url: 'https://gaokao.eol.cn/zhidao/jingyan/202306/t20230612_2435570_2.shtml' }
  },
  {
    id: '2024-newstandard1-17', year: 2024, paper: '新课标Ⅰ卷', number: '17', chapter: 'angle', subtype: '位置关系与法向量求角',
    statement: [
      '如图，四棱锥 \\(P-ABCD\\) 中，\\(PA\\perp\\) 底面 \\(ABCD\\)，\\(PA=AC=2,BC=1,AB=\\sqrt3\\)。',
      '（1）若 \\(AD\\perp PB\\)，证明：\\(AD\\parallel\\) 平面 \\(PBC\\)；',
      '（2）若 \\(AD\\perp DC\\)，且二面角 \\(A-CP-D\\) 的正弦值为 \\(\\dfrac{\\sqrt{42}}7\\)，求 \\(AD\\)。'
    ],
    figure: {
      title: '四棱锥第二问的准确坐标模型',
      points: { D: [0, 0, 0], A: [Math.sqrt(3), 0, 0], C: [0, 1, 0], B: [Math.sqrt(3) / 2, 1.5, 0], P: [Math.sqrt(3), 0, 2] },
      edges: [['P', 'A'], ['P', 'B'], ['P', 'C'], ['P', 'D'], ['A', 'B'], ['B', 'C'], ['C', 'D'], ['D', 'A']],
      hidden: ['PC', 'CD'], aux: [['A', 'C']], faces: [['P', 'A', 'B'], ['P', 'B', 'C']]
    },
    figureCaption: '仅按第（2）问及所得 \\(AD=\\sqrt3\\) 绘制，保持凸四边形顺序；第（1）问的 \\(AD\\perp PB\\) 没有叠加到本图。',
    solution: [
      '第（1）问：因为 \\(PA\\perp\\) 底面，所以 \\(PA\\perp AD\\)。又有 \\(AD\\perp PB\\)，而 \\(PA,PB\\) 是平面 \\(PAB\\) 内两条相交直线，因此 \\(AD\\perp\\) 平面 \\(PAB\\)，从而 \\(AD\\perp AB\\)。',
      '另一方面，\\(AB^2+BC^2=3+1=4=AC^2\\)，所以 \\(AB\\perp BC\\)。底面内 \\(AD,BC\\) 均垂直于 AB，故 \\(AD\\parallel BC\\)。又 \\(BC\\subset\\) 平面 \\(PBC\\)，而 \\(AD\\not\\subset\\) 平面 \\(PBC\\)，所以 \\(AD\\parallel\\) 平面 \\(PBC\\)。',
      '第（2）问只使用本问的 \\(AD\\perp DC\\)，不叠加第（1）问条件。设 \\(AD=a,DC=c=\\sqrt{4-a^2}\\)，取 \\(D(0,0,0),A(a,0,0),C(0,c,0),P(a,0,2)\\)。',
      '平面 \\(ACP\\) 的法向量可取 \\(\\vec m=(c,a,0)\\)，平面 \\(CPD\\) 的法向量可取 \\(\\vec n=(2,0,-a)\\)。由二面角正弦值，得其余弦绝对值为 \\(\\sqrt{1-\\frac{42}{49}}=\\frac{\\sqrt7}{7}\\)。',
      '所以 \\(\\frac{|\\vec m\\cdot\\vec n|}{|\\vec m||\\vec n|}=\\frac{c}{\\sqrt{a^2+4}}=\\frac{\\sqrt{4-a^2}}{\\sqrt{a^2+4}}=\\frac{\\sqrt7}{7}\\)。平方化简得 \\(a^2=3\\)，故 \\(AD=\\sqrt3\\)。'
    ],
    answer: '（1）见证明；（2）\\(AD=\\sqrt3\\)。',
    source: { title: '中国教育在线 · 2024年新课标Ⅰ卷原卷第4页', url: 'https://gaokao.eol.cn/shiti/sx/202406/t20240612_2616028_3.shtml' }
  }
  ,{
    id: '2023-new1-14', year: 2023, paper: '新课标Ⅰ卷', number: '14', chapter: 'measure', subtype: '正四棱台的体积',
    statement: ['在正四棱台 \\(ABCD-A_1B_1C_1D_1\\) 中，\\(AB=2\\)，\\(A_1B_1=1\\)，\\(AA_1=\\sqrt{2}\\)，则该棱台的体积为________。'],
    solution: [
      '下底面是边长为 \\(2\\) 的正方形、上底面是边长为 \\(1\\) 的正方形。上、下底面中心的水平偏移等于侧棱在底面上的投影长度 \\(\\frac{\\sqrt{2}}{2}\\)，',
      '所以棱台的高 \\(h=\\sqrt{AA_1^2-\\left(\\frac{\\sqrt{2}}{2}\\right)^2}=\\sqrt{2-\\frac{1}{2}}=\\frac{\\sqrt{6}}{2}\\)。',
      '由棱台体积公式 \\(V=\\frac{h}{3}\\left(S_1+S_2+\\sqrt{S_1S_2}\\right)=\\frac{1}{3}\\cdot\\frac{\\sqrt{6}}{2}\\times(4+1+2)=\\frac{7\\sqrt{6}}{6}\\)。'
    ],
    answer: '\\(\\dfrac{7\\sqrt{6}}{6}\\)。',
    source: { title: '人人文库 · 2023年新课标Ⅰ卷第14题', url: 'https://m.renrendoc.com/paper/323153274.html' }
  },
  {
    id: '2023-new2-14', year: 2023, paper: '新课标Ⅱ卷', number: '14', chapter: 'measure', subtype: '四棱锥截成棱台的体积',
    statement: ['底面边长为 \\(4\\) 的正四棱锥被平行于其底面的平面所截，截去一个底面边长为 \\(2\\)、高为 \\(3\\) 的正四棱锥，所得棱台的体积为________。'],
    solution: [
      '截去的小棱锥底面边长为 \\(2\\)，是原棱锥底面边长的一半，所以原棱锥的高为 \\(2\\times 3=6\\)，棱台的高为 \\(6-3=3\\)。',
      '由棱台体积公式，\\(V=\\frac{h}{3}\\left(S_1+S_2+\\sqrt{S_1S_2}\\right)=\\frac{3}{3}\\times(16+4+\\sqrt{16\\times 4})=16+4+8=28\\)。'
    ],
    answer: '\\(28\\)。',
    source: { title: '人人文库 · 2023年新课标Ⅱ卷第14题', url: 'https://m.renrendoc.com/paper/330307658.html' }
  },
  {
    id: '2022-new2-11', year: 2022, paper: '新高考Ⅱ卷', number: '11（多选）', chapter: 'measure', subtype: '三棱锥的体积关系',
    statement: [
      '如图，四边形 \\(ABCD\\) 为正方形，\\(ED\\perp\\) 平面 \\(ABCD\\)，\\(FB\\parallel ED\\)，\\(AB=ED=2FB\\)，记三棱锥 \\(E-ACD\\)，\\(F-ABC\\)，\\(F-ABD\\) 的体积分别为 \\(V_1\\)，\\(V_2\\)，\\(V_3\\)，则（　　）',
      'A．\\(V_3=2V_2\\)　　B．\\(V_3=V_1\\)　　C．\\(V_1=V_2+V_3\\)　　D．\\(2V_1=3V_2\\)'
    ],
    solution: [
      '设正方形边长为 \\(a\\)，则 \\(ED=a\\)，\\(FB=\\dfrac{a}{2}\\)。\\(\\triangle ACD\\)，\\(\\triangle ABC\\)，\\(\\triangle ABD\\) 的面积均为 \\(\\dfrac{a^2}{2}\\)。',
      '\\(V_1=\\dfrac{1}{3}\\cdot\\dfrac{a^2}{2}\\cdot ED=\\dfrac{a^3}{6}\\)，\\(V_2=V_3=\\dfrac{1}{3}\\cdot\\dfrac{a^2}{2}\\cdot FB=\\dfrac{a^3}{12}\\)。',
      '所以 \\(V_1=V_2+V_3\\)，选 C。'
    ],
    answer: 'C',
    source: { title: '人人文库 · 2022年新高考Ⅱ卷第11题', url: 'https://m.renrendoc.com/paper/317266808.html' }
  },
  {
    id: '2019-national2-li-17', year: 2019, paper: '全国Ⅱ卷 · 理科', number: '17', chapter: 'perpendicular', subtype: '线面垂直与二面角',
    statement: [
      '如图，长方体 \\(ABCD-A_1B_1C_1D_1\\) 的底面 \\(ABCD\\) 是正方形，点 \\(E\\) 在棱 \\(AA_1\\) 上，\\(BE\\perp EC_1\\)。',
      '（1）证明：\\(BE\\perp\\) 平面 \\(EB_1C_1\\)；',
      '（2）若 \\(AE=A_1E\\)，求二面角 \\(B-EC-C_1\\) 的正弦值。'
    ],
    solution: [
      '（1）在长方体中，\\(B_1C_1\\perp\\) 平面 \\(ABB_1A_1\\)，而 \\(BE\\subset\\) 平面 \\(ABB_1A_1\\)，所以 \\(BE\\perp B_1C_1\\)。又已知 \\(BE\\perp EC_1\\)，且 \\(EC_1\\) 与 \\(B_1C_1\\) 是平面 \\(EB_1C_1\\) 内两条相交直线，所以 \\(BE\\perp\\) 平面 \\(EB_1C_1\\)。',
      '（2）设底面边长为 \\(a\\)，棱柱高为 \\(h\\)，\\(E(0,0,t)\\)。由 \\(BE\\perp EC_1\\) 得 \\(-a^2+t(h-t)=0\\)。由 \\(AE=A_1E\\) 得 \\(t=\\dfrac{h}{2}\\)，代入得 \\(h=2a\\)。',
      '取 \\(a=1\\)，则 \\(B(1,0,0)\\)，\\(C(1,1,0)\\)，\\(C_1(1,1,2)\\)，\\(E(0,0,1)\\)，\\(\\overrightarrow{EB}=(1,0,-1)\\)，\\(\\overrightarrow{EC}=(1,1,-1)\\)，\\(\\overrightarrow{EC_1}=(1,1,1)\\)。',
      '平面 \\(BEC\\) 的法向量 \\(\\boldsymbol n_1=\\overrightarrow{EB}\\times\\overrightarrow{EC}=(1,0,1)\\)，平面 \\(C_1EC\\) 的法向量 \\(\\boldsymbol n_2=\\overrightarrow{EC}\\times\\overrightarrow{EC_1}=(2,-2,0)\\)。',
      '所以 \\(\\cos\\theta=\\dfrac{|\\boldsymbol n_1\\cdot\\boldsymbol n_2|}{|\\boldsymbol n_1||\\boldsymbol n_2|}=\\dfrac{2}{\\sqrt{2}\\times 2\\sqrt{2}}=\\dfrac{1}{2}\\)，二面角为 \\(60^\\circ\\)，正弦值为 \\(\\dfrac{\\sqrt{3}}{2}\\)。'
    ],
    answer: '（2）\\(\\dfrac{\\sqrt{3}}{2}\\)。',
    source: { title: 'CSDN · 2019年全国Ⅱ卷理科第17题建系', url: 'https://blog.csdn.net/wanghai2018/article/details/140928231' }
  },
  {
    id: '2021-new1-12', year: 2021, paper: '新高考Ⅰ卷', number: '12（多选）', chapter: 'perpendicular', subtype: '正三棱柱中的动点',
    statement: [
      '在正三棱柱 \\(ABC-A_1B_1C_1\\) 中，\\(AB=AA_1=1\\)，点 \\(P\\) 满足 \\(\\overrightarrow{BP}=\\lambda\\overrightarrow{BC}+\\mu\\overrightarrow{BB_1}\\)，其中 \\(\\lambda\\in[0,1]\\)，\\(\\mu\\in[0,1]\\)，则（　　）',
      'A．当 \\(\\lambda=1\\) 时，\\(\\triangle AB_1P\\) 的周长为定值',
      'B．当 \\(\\mu=1\\) 时，三棱锥 \\(P-A_1BC\\) 的体积为定值',
      'C．当 \\(\\lambda=\\dfrac{1}{2}\\) 时，有且仅有一个点 \\(P\\)，使得 \\(AP\\perp BP\\)',
      'D．当 \\(\\mu=\\dfrac{1}{2}\\) 时，有且仅有一个点 \\(P\\)，使得 \\(A_1P\\perp BP\\)'
    ],
    solution: [
      '设 \\(B(0,0,0)\\)，\\(C(1,0,0)\\)，\\(A\\left(\\dfrac{1}{2},\\dfrac{\\sqrt{3}}{2},0\\right)\\)，\\(B_1(0,0,1)\\)，\\(A_1\\left(\\dfrac{1}{2},\\dfrac{\\sqrt{3}}{2},1\\right)\\)，则 \\(P=(\\lambda,0,\\mu)\\)。',
      'A 错误：\\(\\lambda=1\\) 时，\\(AP+PB_1=\\sqrt{1+\\mu^2}+\\sqrt{1+(1-\\mu)^2}\\)，随 \\(\\mu\\) 变化，周长不为定值。',
      'B 正确：\\(\\mu=1\\) 时 \\(P\\) 在线段 \\(B_1C_1\\) 上，\\(B_1C_1\\parallel BC\\)，所以 \\(P\\) 到平面 \\(A_1BC\\) 的距离为定值，体积为定值。',
      'C 正确：\\(\\lambda=\\dfrac{1}{2}\\) 时，\\(\\overrightarrow{AP}=\\left(0,-\\dfrac{\\sqrt{3}}{2},\\mu\\right)\\)，\\(\\overrightarrow{BP}=\\left(\\dfrac{1}{2},0,\\mu\\right)\\)，数量积为 \\(\\mu^2\\)，仅当 \\(\\mu=0\\) 时垂直，恰有一个点。',
      'D 正确：\\(\\mu=\\dfrac{1}{2}\\) 时，\\(\\overrightarrow{A_1P}=\\left(\\lambda-\\dfrac{1}{2},-\\dfrac{\\sqrt{3}}{2},-\\dfrac{1}{2}\\right)\\)，\\(\\overrightarrow{BP}=\\left(\\lambda,0,\\dfrac{1}{2}\\right)\\)，数量积为 \\(\\lambda^2-\\dfrac{\\lambda}{2}-\\dfrac{1}{4}=0\\)，解得 \\(\\lambda=\\dfrac{1+\\sqrt{5}}{4}\\in[0,1]\\)，恰有一个点。'
    ],
    answer: 'BCD',
    source: { title: '人人文库 · 2021年新高考Ⅰ卷第12题', url: 'https://m.renrendoc.com/paper/317266808.html' }
  }
]

/* ===== sphere-questions.js ===== */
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

/* ===== geometry.js ===== */
(function (global) {
  'use strict';

  const NS = 'http://www.w3.org/2000/svg';
  const EPS = 1e-8;

  function svgNode(tag, attrs, text) {
    const node = document.createElementNS(NS, tag);
    Object.entries(attrs || {}).forEach(([key, value]) => node.setAttribute(key, value));
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function add(a, b) { return a.map((value, i) => value + b[i]); }
  function subtract(a, b) { return a.map((value, i) => value - b[i]); }
  function scale(a, factor) { return a.map(value => value * factor); }
  function dot(a, b) { return a.reduce((sum, value, i) => sum + value * b[i], 0); }
  function cross(a, b) {
    return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  }
  function length(a) { return Math.sqrt(dot(a, a)); }
  function normalize(a) { return scale(a, 1 / length(a)); }

  function projectionBasis(options = {}) {
    const azimuth = (options.azimuth ?? 42) * Math.PI / 180;
    const elevation = (options.elevation ?? 24) * Math.PI / 180;
    return {
      x: [Math.cos(azimuth), -Math.sin(azimuth), 0],
      y: [Math.sin(azimuth) * Math.sin(elevation), Math.cos(azimuth) * Math.sin(elevation), -Math.cos(elevation)],
      depth: [Math.sin(azimuth) * Math.cos(elevation), Math.cos(azimuth) * Math.cos(elevation), Math.sin(elevation)],
      elevation
    };
  }

  function project(point, basis) {
    return [dot(point, basis.x), dot(point, basis.y)];
  }

  function cubeModel() {
    return {
      points: {
        A: [0, 0, 0], B: [1, 0, 0], C: [1, 1, 0], D: [0, 1, 0],
        'A₁': [0, 0, 1], 'B₁': [1, 0, 1], 'C₁': [1, 1, 1], 'D₁': [0, 1, 1]
      },
      edges: [['A', 'B'], ['B', 'C'], ['C', 'D'], ['D', 'A'], ['A₁', 'B₁'], ['B₁', 'C₁'], ['C₁', 'D₁'], ['D₁', 'A₁'], ['A', 'A₁'], ['B', 'B₁'], ['C', 'C₁'], ['D', 'D₁']],
      hidden: ['CD', 'DA', 'DD₁'],
      faces: [['A', 'B', 'B₁', 'A₁'], ['B', 'C', 'C₁', 'B₁']]
    };
  }

  function cuboidModel(params = {}) {
    const [w, d, h] = params.dimensions || [1.8, 1.15, 1.25];
    const model = cubeModel();
    Object.keys(model.points).forEach(key => {
      const p = model.points[key];
      model.points[key] = [p[0] * w, p[1] * d, p[2] * h];
    });
    return model;
  }

  function triangularPrismModel(params = {}) {
    const h = params.height || 1.5;
    return {
      points: { A: [0, 0, 0], B: [1.4, 0, 0], C: [0, 1, 0], 'A₁': [0, 0, h], 'B₁': [1.4, 0, h], 'C₁': [0, 1, h] },
      edges: [['A', 'B'], ['B', 'C'], ['C', 'A'], ['A₁', 'B₁'], ['B₁', 'C₁'], ['C₁', 'A₁'], ['A', 'A₁'], ['B', 'B₁'], ['C', 'C₁']],
      hidden: ['AC', 'CC₁'],
      faces: [['A', 'B', 'B₁', 'A₁'], ['B', 'C', 'C₁', 'B₁']]
    };
  }

  function pyramidModel(params = {}) {
    const h = params.height || 1.55;
    return {
      points: { P: [.5, .5, h], A: [0, 0, 0], B: [1.35, 0, 0], C: [1.35, 1, 0], D: [0, 1, 0] },
      edges: [['P', 'A'], ['P', 'B'], ['P', 'C'], ['P', 'D'], ['A', 'B'], ['B', 'C'], ['C', 'D'], ['D', 'A']],
      hidden: ['PC', 'CD', 'DA'],
      faces: [['P', 'A', 'B'], ['P', 'B', 'C']],
      aux: params.diagonal ? [['A', 'C'], ['B', 'D']] : []
    };
  }

  function tetrahedronModel(params = {}) {
    return {
      points: { P: params.apex || [.25, .2, 1.55], A: [0, 0, 0], B: [1.45, 0, 0], C: [.35, 1.1, 0] },
      edges: [['P', 'A'], ['P', 'B'], ['P', 'C'], ['A', 'B'], ['B', 'C'], ['C', 'A']],
      hidden: ['AC'],
      faces: [['P', 'A', 'B'], ['P', 'B', 'C']],
      aux: params.altitude ? [['P', 'O']] : [],
      extraPoints: params.altitude ? { O: [.25, .2, 0] } : {}
    };
  }

  function triangularFrustumModel() {
    const bottom = [[4, 0, 0], [-2, 2 * Math.sqrt(3), 0], [-2, -2 * Math.sqrt(3), 0]];
    const top = [[3, 0, 1], [-1.5, 1.5 * Math.sqrt(3), 1], [-1.5, -1.5 * Math.sqrt(3), 1]];
    return {
      points: { A: bottom[0], B: bottom[1], C: bottom[2], 'A₁': top[0], 'B₁': top[1], 'C₁': top[2] },
      edges: [['A', 'B'], ['B', 'C'], ['C', 'A'], ['A₁', 'B₁'], ['B₁', 'C₁'], ['C₁', 'A₁'], ['A', 'A₁'], ['B', 'B₁'], ['C', 'C₁']],
      hidden: ['BC', 'B₁C₁', 'BB₁'],
      faces: [['A', 'B', 'B₁', 'A₁'], ['A', 'C', 'C₁', 'A₁']]
    };
  }

  function getModel(figure) {
    if (figure.points && figure.edges) return { ...figure, hidden: figure.hidden || [], faces: figure.faces || [], aux: figure.aux || [] };
    const preset = figure.preset || 'cube';
    if (preset === 'cube') return cubeModel();
    if (preset === 'cuboid') return cuboidModel(figure.params);
    if (preset === 'triangularPrism') return triangularPrismModel(figure.params);
    if (preset === 'triangularFrustum') return triangularFrustumModel();
    if (preset === 'pyramid') return pyramidModel(figure.params);
    if (preset === 'tetrahedron') return tetrahedronModel(figure.params);
    return cubeModel();
  }

  function createBaseSvg(title) {
    const svg = svgNode('svg', { viewBox: '0 0 480 330', role: 'img', 'aria-label': title || '立体几何示意图' });
    const titleNode = svgNode('title', {}, title || '立体几何示意图');
    svg.appendChild(titleNode);
    return svg;
  }

  function fitProjection(points, basis, width = 480, height = 330, padding = 50) {
    const projected = points.map(point => project(point, basis));
    const xs = projected.map(p => p[0]);
    const ys = projected.map(p => p[1]);
    const minX = Math.min(...xs), maxX = Math.max(...xs);
    const minY = Math.min(...ys), maxY = Math.max(...ys);
    const unit = Math.min((width - 2 * padding) / Math.max(maxX - minX, .01), (height - 2 * padding) / Math.max(maxY - minY, .01));
    const cx = (minX + maxX) / 2, cy = (minY + maxY) / 2;
    return point => {
      const p = project(point, basis);
      return [width / 2 + (p[0] - cx) * unit, height / 2 + (p[1] - cy) * unit];
    };
  }

  function appendPolyhedron(svg, figure) {
    const model = getModel(figure);
    Object.assign(model.points, model.extraPoints || {});
    const basis = projectionBasis(figure.view);
    const values = Object.values(model.points);
    const map = figure.map || fitProjection(values, basis, 480, 330, figure.padding || 48);
    const hidden = new Set(model.hidden || []);

    function edgeKey(a, b) { return a + b; }
    function isHidden(a, b) { return hidden.has(edgeKey(a, b)) || hidden.has(edgeKey(b, a)); }

    (model.faces || []).forEach(face => {
      const points = face.map(key => map(model.points[key]).join(',')).join(' ');
      svg.appendChild(svgNode('polygon', { points, class: 'geometry-face' }));
    });

    (model.aux || []).forEach(([a, b]) => {
      const p1 = map(model.points[a]), p2 = map(model.points[b]);
      svg.appendChild(svgNode('line', { x1: p1[0], y1: p1[1], x2: p2[0], y2: p2[1], class: 'geometry-aux' }));
    });

    model.edges.forEach(([a, b]) => {
      const p1 = map(model.points[a]), p2 = map(model.points[b]);
      svg.appendChild(svgNode('line', { x1: p1[0], y1: p1[1], x2: p2[0], y2: p2[1], class: isHidden(a, b) ? 'geometry-hidden' : 'geometry-edge' }));
    });

    const projectedCenter = values.reduce((center, point) => add(center, project(point, basis)), [0, 0]).map(value => value / values.length);
    Object.entries(model.points).forEach(([label, point]) => {
      const p = map(point);
      if (model.extraPoints && model.extraPoints[label]) svg.appendChild(svgNode('circle', { cx: p[0], cy: p[1], r: 2.6, class: 'geometry-point' }));
      const raw = project(point, basis);
      let dx = raw[0] - projectedCenter[0], dy = raw[1] - projectedCenter[1];
      const magnitude = Math.hypot(dx, dy) || 1;
      dx = dx / magnitude * 13;
      dy = dy / magnitude * 13;
      const custom = (figure.labelOffsets || {})[label];
      if (custom) [dx, dy] = custom;
      svg.appendChild(svgNode('text', { x: p[0] + dx, y: p[1] + dy + 4, class: 'geometry-label', 'text-anchor': 'middle' }, label));
    });
    return { model, basis, map };
  }

  function renderSphereBox(container, figure) {
    const svg = createBaseSvg(figure.title || '长方体与其外接球');
    const model = cuboidModel(figure.params);
    const points = Object.values(model.points);
    const min = [0, 1, 2].map(i => Math.min(...points.map(p => p[i])));
    const max = [0, 1, 2].map(i => Math.max(...points.map(p => p[i])));
    const center = min.map((value, i) => (value + max[i]) / 2);
    const radius = length(subtract(max, center));
    const basis = projectionBasis(figure.view);
    const allPoints = points.concat([add(center, [radius, 0, 0]), add(center, [-radius, 0, 0]), add(center, [0, radius, 0]), add(center, [0, -radius, 0]), add(center, [0, 0, radius]), add(center, [0, 0, -radius])]);
    const map = fitProjection(allPoints, basis, 480, 330, 36);
    const c = map(center);
    const projectedRadius = Math.abs(map(add(center, [radius, 0, 0]))[0] - c[0]) / Math.abs(basis.x[0]);
    svg.appendChild(svgNode('circle', { cx: c[0], cy: c[1], r: projectedRadius, fill: '#eee5d8', 'fill-opacity': .35, stroke: '#b28a68', 'stroke-width': 1.35 }));
    svg.appendChild(svgNode('ellipse', { cx: c[0], cy: c[1], rx: projectedRadius, ry: projectedRadius * Math.sin(basis.elevation), fill: 'none', stroke: '#b28a68', 'stroke-width': 1, 'stroke-dasharray': '4 4' }));
    appendPolyhedron(svg, { ...figure, points: model.points, edges: model.edges, hidden: model.hidden, faces: [], view: figure.view, map });
    Object.values(model.points).forEach(point => {
      const p = map(point);
      svg.appendChild(svgNode('circle', { cx: p[0], cy: p[1], r: 4.8, fill: 'none', stroke: '#a56433', 'stroke-width': 1.3, 'stroke-opacity': .8 }));
    });
    const diagonalStart = map(model.points.A), diagonalEnd = map(model.points['C₁']);
    svg.appendChild(svgNode('line', { x1: diagonalStart[0], y1: diagonalStart[1], x2: diagonalEnd[0], y2: diagonalEnd[1], class: 'geometry-aux' }));
    const labelPoint = map(add(model.points.A, scale(subtract(model.points['C₁'], model.points.A), .2)));
    svg.appendChild(svgNode('text', { x: labelPoint[0] + 7, y: labelPoint[1] + 4, class: 'geometry-label', fill: '#8b5227' }, '2R'));
    const o = map(center);
    svg.appendChild(svgNode('circle', { cx: o[0], cy: o[1], r: 2.8, class: 'geometry-point' }));
    svg.appendChild(svgNode('text', { x: o[0] + 10, y: o[1] - 7, class: 'geometry-label' }, 'O'));
    container.replaceChildren(svg);
  }

  function renderCone(container, figure) {
    const svg = createBaseSvg(figure.title || '圆锥示意图');
    const cx = 240, top = 48, baseY = 248, rx = 118, ry = 37;
    svg.appendChild(svgNode('ellipse', { cx, cy: baseY, rx, ry, fill: '#eee5d8', 'fill-opacity': .45, stroke: '#777970', 'stroke-width': 1.4 }));
    svg.appendChild(svgNode('path', { d: `M ${cx - rx} ${baseY} L ${cx} ${top} L ${cx + rx} ${baseY}`, class: 'geometry-edge' }));
    svg.appendChild(svgNode('path', { d: `M ${cx - rx} ${baseY} A ${rx} ${ry} 0 0 0 ${cx + rx} ${baseY}`, class: 'geometry-hidden' }));
    svg.appendChild(svgNode('line', { x1: cx, y1: top, x2: cx, y2: baseY, class: 'geometry-aux' }));
    svg.appendChild(svgNode('line', { x1: cx, y1: baseY, x2: cx + rx * .72, y2: baseY + ry * .69, class: 'geometry-aux' }));
    [['P', cx, top - 12], ['O', cx - 12, baseY - 8], ['A', cx + rx * .72 + 12, baseY + ry * .69 + 8], ['h', cx + 10, (top + baseY) / 2], ['r', cx + rx * .39, baseY + 25]].forEach(([text, x, y]) => svg.appendChild(svgNode('text', { x, y, class: 'geometry-label' }, text)));
    container.replaceChildren(svg);
  }

  function renderSphereSection(container, figure) {
    const svg = createBaseSvg(figure.title || '球及其截面圆');
    const R = 4, r = 2, d = 2 * Math.sqrt(3);
    const O = [0, 0, 0], O1 = [0, 0, -d];
    const triangle = [[2, 0, -d], [-1, Math.sqrt(3), -d], [-1, -Math.sqrt(3), -d]];
    const basis = projectionBasis(figure.view || { azimuth: 35, elevation: 25 });
    const extrema = [[R, 0, 0], [-R, 0, 0], [0, R, 0], [0, -R, 0], [0, 0, R], [0, 0, -R]];
    const map = fitProjection(extrema, basis, 480, 330, 32);
    const center = map(O), sectionCenter = map(O1);
    const projectedRadius = Math.abs(map([R, 0, 0])[0] - center[0]) / Math.abs(basis.x[0]);
    const sectionRx = Math.abs(map([r, 0, -d])[0] - sectionCenter[0]) / Math.abs(basis.x[0]);
    svg.appendChild(svgNode('circle', { cx: center[0], cy: center[1], r: projectedRadius, fill: '#eee5d8', 'fill-opacity': .32, stroke: '#9c7d60', 'stroke-width': 1.4 }));
    svg.appendChild(svgNode('ellipse', { cx: sectionCenter[0], cy: sectionCenter[1], rx: sectionRx, ry: sectionRx * Math.sin(basis.elevation), fill: '#e4d4c0', 'fill-opacity': .48, stroke: '#966038', 'stroke-width': 1.5 }));
    const labels = ['A', 'B', 'C'];
    triangle.forEach((point, i) => {
      const next = map(triangle[(i + 1) % 3]), current = map(point);
      svg.appendChild(svgNode('line', { x1: current[0], y1: current[1], x2: next[0], y2: next[1], class: 'geometry-edge' }));
    });
    [[O, O1], [O1, triangle[0]], [O, triangle[0]]].forEach(([a, b], index) => {
      const p1 = map(a), p2 = map(b);
      svg.appendChild(svgNode('line', { x1: p1[0], y1: p1[1], x2: p2[0], y2: p2[1], class: index === 2 ? 'geometry-edge' : 'geometry-aux' }));
    });
    [[O, 'O', 10, -8], [O1, 'O₁', -31, 10]].forEach(([point, label, dx, dy]) => {
      const p = map(point);
      svg.appendChild(svgNode('circle', { cx: p[0], cy: p[1], r: 2.8, class: 'geometry-point' }));
      svg.appendChild(svgNode('text', { x: p[0] + dx, y: p[1] + dy, class: 'geometry-label' }, label));
    });
    const offsets = [[15, 2], [-12, -9], [-12, 16]];
    triangle.forEach((point, i) => {
      const p = map(point);
      const ring = svgNode('circle', { cx: p[0], cy: p[1], r: 4.6, fill: 'none', stroke: '#a56433', 'stroke-width': 1.2, 'stroke-opacity': .8 });
      svg.appendChild(ring);
      svg.appendChild(svgNode('text', { x: p[0] + offsets[i][0], y: p[1] + offsets[i][1], class: 'geometry-label' }, labels[i]));
    });
    const radiusEnd = map(triangle[0]);
    svg.appendChild(svgNode('text', { x: (center[0] + radiusEnd[0]) / 2 + 8, y: (center[1] + radiusEnd[1]) / 2 - 7, class: 'geometry-small-label' }, 'R = 4'));
    const smallEnd = map(triangle[0]);
    svg.appendChild(svgNode('text', { x: (sectionCenter[0] + smallEnd[0]) / 2 + 6, y: (sectionCenter[1] + smallEnd[1]) / 2 - 3, class: 'geometry-small-label' }, 'r = 2'));
    container.replaceChildren(svg);
  }

  function renderThreeViews(container, figure) {
    const svg = createBaseSvg(figure.title || '几何体三视图');
    svg.setAttribute('viewBox', '0 0 540 380');
    const unit = figure.scale || 30;
    const origins = figure.origins || { front: [90, 155], side: [350, 155], top: [90, 335] };
    figure.views.forEach(view => {
      const origin = origins[view.key];
      const map = point => [origin[0] + point[0] * unit, origin[1] - point[1] * unit];
      if (view.grid) {
        const [width, height] = view.grid;
        for (let x = 0; x <= width + EPS; x++) {
          const a = map([x, 0]), b = map([x, height]);
          svg.appendChild(svgNode('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], stroke: '#e5ded3', 'stroke-width': .7 }));
        }
        for (let y = 0; y <= height + EPS; y++) {
          const a = map([0, y]), b = map([width, y]);
          svg.appendChild(svgNode('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], stroke: '#e5ded3', 'stroke-width': .7 }));
        }
      }
      if (view.closed) {
        svg.appendChild(svgNode('polygon', { points: view.points.map(point => map(point).join(',')).join(' '), fill: '#e9dfd0', 'fill-opacity': .35, stroke: 'none' }));
      }
      view.edges.forEach(([a, b, hidden]) => {
        const p1 = map(view.points[a]), p2 = map(view.points[b]);
        svg.appendChild(svgNode('line', { x1: p1[0], y1: p1[1], x2: p2[0], y2: p2[1], class: hidden ? 'geometry-hidden' : 'geometry-edge' }));
      });
      const labelX = origin[0] + (view.labelX || 0) * unit;
      const labelY = origin[1] + (view.labelY ?? 1) * unit;
      svg.appendChild(svgNode('text', { x: labelX, y: labelY, class: 'geometry-small-label', 'text-anchor': 'middle' }, view.title));
      (view.labels || []).forEach(label => {
        const p = map(label.at);
        svg.appendChild(svgNode('text', { x: p[0], y: p[1], class: 'geometry-small-label', 'text-anchor': 'middle' }, label.text));
      });
    });
    container.replaceChildren(svg);
  }

  function renderSphereTrihedron(container, figure) {
    const svg = createBaseSvg(figure.title || '球面上的三条两两垂直半径');
    const R = 6, O = [0, 0, 0], A = [R, 0, 0], B = [0, R, 0], C = [0, 0, R];
    const basis = projectionBasis(figure.view || { azimuth: 40, elevation: 25 });
    const map = fitProjection([[R, 0, 0], [-R, 0, 0], [0, R, 0], [0, -R, 0], [0, 0, R], [0, 0, -R]], basis, 480, 330, 36);
    const center = map(O);
    const projectedRadius = Math.abs(map(A)[0] - center[0]) / Math.abs(basis.x[0]);
    svg.appendChild(svgNode('circle', { cx: center[0], cy: center[1], r: projectedRadius, fill: '#eee5d8', 'fill-opacity': .3, stroke: '#9c7d60', 'stroke-width': 1.4 }));
    svg.appendChild(svgNode('ellipse', { cx: center[0], cy: center[1], rx: projectedRadius, ry: projectedRadius * Math.sin(basis.elevation), fill: 'none', stroke: '#b18a69', 'stroke-width': .9, 'stroke-dasharray': '4 4' }));
    svg.appendChild(svgNode('polygon', { points: [A, B, C].map(point => map(point).join(',')).join(' '), fill: '#e7eee9', 'fill-opacity': .32, stroke: '#788b81', 'stroke-width': 1 }));
    [[O, A], [O, B], [O, C]].forEach(([a, b]) => {
      const p1 = map(a), p2 = map(b);
      svg.appendChild(svgNode('line', { x1: p1[0], y1: p1[1], x2: p2[0], y2: p2[1], class: 'geometry-edge' }));
    });
    [A, B, C].forEach(point => {
      const p = map(point);
      svg.appendChild(svgNode('circle', { cx: p[0], cy: p[1], r: 4.8, fill: 'none', stroke: '#a56433', 'stroke-width': 1.3, 'stroke-opacity': .8 }));
    });
    const radiusMid = map(scale(A, .55));
    svg.appendChild(svgNode('text', { x: radiusMid[0] - 3, y: radiusMid[1] - 10, class: 'geometry-label', fill: '#8b5227' }, 'R'));
    [[O, 'O', 10, 17], [A, 'A', 15, 5], [B, 'B', -14, 8], [C, 'C', 0, -12]].forEach(([point, label, dx, dy]) => {
      const p = map(point);
      svg.appendChild(svgNode('circle', { cx: p[0], cy: p[1], r: 2.8, class: 'geometry-point' }));
      svg.appendChild(svgNode('text', { x: p[0] + dx, y: p[1] + dy, class: 'geometry-label' }, label));
    });
    container.replaceChildren(svg);
  }

  function renderStaticCubeSection(container, figure) {
    const t = figure.params?.t ?? 1.5;
    const vertices = cubeSection(t);
    if (!verifySection(vertices, t)) throw new Error('截面校验未通过');
    const svg = createBaseSvg(figure.title || '正方体截面');
    const basis = projectionBasis(figure.view || { azimuth: 42, elevation: 24 });
    const map = fitProjection(Object.values(CUBE.points), basis, 480, 330, 52);
    CUBE.edges.forEach(([a, b]) => {
      const p1 = map(CUBE.points[a]), p2 = map(CUBE.points[b]);
      const hidden = CUBE.hidden.includes(a + b) || CUBE.hidden.includes(b + a);
      svg.appendChild(svgNode('line', { x1: p1[0], y1: p1[1], x2: p2[0], y2: p2[1], class: hidden ? 'geometry-hidden' : 'geometry-edge' }));
    });
    svg.appendChild(svgNode('polygon', { points: vertices.map(point => map(point).join(',')).join(' '), fill: '#b77345', 'fill-opacity': .3, stroke: '#966038', 'stroke-width': 2.2 }));
    vertices.forEach(point => {
      const p = map(point);
      svg.appendChild(svgNode('circle', { cx: p[0], cy: p[1], r: 3, fill: '#966038' }));
    });
    container.replaceChildren(svg);
  }

  function renderSpherePoly(container, figure) {
    const svg = createBaseSvg(figure.title || '多面体与球');
    const model = getModel(figure);
    const basis = projectionBasis(figure.view);
    const sphere = figure.sphere;
    const extrema = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]].map(axis => add(sphere.center, scale(axis, sphere.R)));
    const map = fitProjection(Object.values(model.points).concat(extrema), basis, 480, 330, 38);
    function drawSphere() {
      const c = map(sphere.center);
      const edge = map(add(sphere.center, [sphere.R, 0, 0]));
      const radius = Math.hypot(edge[0] - c[0], edge[1] - c[1]);
      svg.appendChild(svgNode('circle', { cx: c[0], cy: c[1], r: radius, fill: '#eee5d8', 'fill-opacity': .28, stroke: '#a57b59', 'stroke-width': 1.4 }));
      const planes = [[[1, 0, 0], [0, 1, 0]], [[1, 0, 0], [0, 0, 1]], [[0, 1, 0], [0, 0, 1]]];
      planes.forEach(([u, v], planeIndex) => {
        const points = [];
        for (let i = 0; i < 48; i++) {
          const angle = i * Math.PI * 2 / 48;
          const world = add(sphere.center, add(scale(u, sphere.R * Math.cos(angle)), scale(v, sphere.R * Math.sin(angle))));
          points.push(map(world).join(','));
        }
        svg.appendChild(svgNode('polygon', { points: points.join(' '), fill: 'none', stroke: '#b18a69', 'stroke-width': planeIndex === 0 ? .9 : .75, 'stroke-opacity': .32, 'stroke-dasharray': planeIndex === 0 ? '4 4' : 'none' }));
      });
    }
    if (sphere.type !== 'in') drawSphere();
    appendPolyhedron(svg, { ...figure, map, faces: model.faces || [] });
    if (sphere.type === 'in') drawSphere();
    const onSphere = figure.highlightVertices || Object.entries(model.points).filter(([, point]) => Math.abs(length(subtract(point, sphere.center)) - sphere.R) < 1e-6).map(([name]) => name);
    onSphere.forEach(name => {
      if (!model.points[name]) return;
      const p = map(model.points[name]);
      svg.appendChild(svgNode('circle', { cx: p[0], cy: p[1], r: 4.8, fill: 'none', stroke: '#a56433', 'stroke-width': 1.3, 'stroke-opacity': .8 }));
    });
    (figure.radii || []).forEach(entry => {
      const [a, b, label, labelOffset] = entry;
      const p1 = map(model.points[a]), p2 = map(model.points[b]);
      if (!p1 || !p2) return;
      svg.appendChild(svgNode('line', { x1: p1[0], y1: p1[1], x2: p2[0], y2: p2[1], class: 'geometry-aux' }));
      if (label) {
        const offset = labelOffset || [7, -5];
        svg.appendChild(svgNode('text', { x: (p1[0] + p2[0]) / 2 + offset[0], y: (p1[1] + p2[1]) / 2 + offset[1], class: 'geometry-label', fill: '#8b5227' }, label));
      }
    });
    (figure.rightAngles || []).forEach(item => {
      const u = normalize(subtract(item.a, item.vertex)), v = normalize(subtract(item.b, item.vertex));
      const size = item.size || .14;
      const p1 = map(add(item.vertex, scale(u, size)));
      const p2 = map(add(item.vertex, add(scale(u, size), scale(v, size))));
      const p3 = map(add(item.vertex, scale(v, size)));
      svg.appendChild(svgNode('polyline', { points: [p1, p2, p3].map(p => p.join(',')).join(' '), fill: 'none', stroke: '#9c5d30', 'stroke-width': 1.3, 'stroke-linejoin': 'round', 'stroke-opacity': .85 }));
    });
    if (!model.points.O) {
      const center = map(sphere.center);
      svg.appendChild(svgNode('circle', { cx: center[0], cy: center[1], r: 2.7, class: 'geometry-point' }));
      svg.appendChild(svgNode('text', { x: center[0] + 10, y: center[1] - 7, class: 'geometry-label' }, figure.centerLabel || 'O'));
    }
    (figure.tangents || []).forEach(point => {
      const p = map(point);
      svg.appendChild(svgNode('circle', { cx: p[0], cy: p[1], r: 3.2, fill: '#b66731', stroke: '#fffdf9', 'stroke-width': 1.2 }));
    });
    container.replaceChildren(svg);
  }

  function renderFigure(container, figure = {}) {
    if (!container) return;
    if (figure.preset === 'labSnapshot' && global.SphereLab) {
      global.SphereLab.renderStatic(container, figure.modelId, { azimuth: figure.azimuth ?? 38, elevation: figure.elevation ?? 24 }, figure.showAux !== false);
      return;
    }
    if (figure.preset === 'spherePoly') return renderSpherePoly(container, figure);
    if (figure.preset === 'labModel' && global.SphereLab) {
      const model = global.SphereLab.buildModel(figure.modelId, figure.params?.h);
      container.innerHTML = global.SphereLab.buildSvg(model, { azimuth: (figure.azimuth ?? 34) * Math.PI / 180, elevation: (figure.elevation ?? 22) * Math.PI / 180 }, figure.showAux !== false);
      return;
    }
    if (figure.preset === 'sphereBox') return renderSphereBox(container, figure);
    if (figure.preset === 'sphereSection') return renderSphereSection(container, figure);
    if (figure.preset === 'sphereTrihedron') return renderSphereTrihedron(container, figure);
    if (figure.preset === 'threeViews') return renderThreeViews(container, figure);
    if (figure.preset === 'sectionCube') return renderStaticCubeSection(container, figure);
    if (figure.preset === 'cone') return renderCone(container, figure);
    const svg = createBaseSvg(figure.title);
    appendPolyhedron(svg, figure);
    container.replaceChildren(svg);
  }

  const CUBE = cubeModel();
  const CUBE_EDGES = CUBE.edges.map(([a, b]) => [CUBE.points[a], CUBE.points[b]]);

  function cubeSection(t) {
    const intersections = [];
    CUBE_EDGES.forEach(([a, b]) => {
      const da = a[0] + a[1] + a[2] - t;
      const db = b[0] + b[1] + b[2] - t;
      if (Math.abs(da) < EPS) intersections.push([...a]);
      if (Math.abs(db) < EPS) intersections.push([...b]);
      if (da * db < -EPS * EPS) {
        const ratio = da / (da - db);
        intersections.push(add(a, scale(subtract(b, a), ratio)));
      }
    });
    const unique = [];
    intersections.forEach(point => {
      if (!unique.some(other => length(subtract(point, other)) < EPS)) unique.push(point);
    });
    if (unique.length < 3) return unique;
    const center = scale(unique.reduce((sum, point) => add(sum, point), [0, 0, 0]), 1 / unique.length);
    const normal = normalize([1, 1, 1]);
    const u = normalize(cross(normal, [0, 0, 1]));
    const v = cross(normal, u);
    return unique.sort((a, b) => {
      const pa = subtract(a, center), pb = subtract(b, center);
      return Math.atan2(dot(pa, v), dot(pa, u)) - Math.atan2(dot(pb, v), dot(pb, u));
    });
  }

  function verifySection(vertices, t) {
    if (vertices.length < 3) return false;
    const onCubeAndPlane = vertices.every(p => p.every(x => x >= -EPS && x <= 1 + EPS) && Math.abs(p[0] + p[1] + p[2] - t) < EPS);
    if (!onCubeAndPlane) return false;
    const u = normalize(cross(normalize([1, 1, 1]), [0, 0, 1]));
    const v = cross(normalize([1, 1, 1]), u);
    let orientation = 0;
    for (let i = 0; i < vertices.length; i++) {
      const a = subtract(vertices[(i + 1) % vertices.length], vertices[i]);
      const b = subtract(vertices[(i + 2) % vertices.length], vertices[(i + 1) % vertices.length]);
      const z = dot(a, u) * dot(b, v) - dot(a, v) * dot(b, u);
      if (Math.abs(z) > EPS) {
        if (orientation && Math.sign(z) !== orientation) return false;
        orientation = Math.sign(z);
      }
    }
    return true;
  }

  function mountSectionDemo(container, controls) {
    const svg = createBaseSvg('单位正方体被平面x加y加z等于t所截的截面动画');
    container.replaceChildren(svg);
    const basis = projectionBasis({ azimuth: 42, elevation: 24 });
    const map = fitProjection(Object.values(CUBE.points), basis, 480, 340, 60);
    const cubeGroup = svgNode('g');
    CUBE.edges.forEach(([a, b]) => {
      const p1 = map(CUBE.points[a]), p2 = map(CUBE.points[b]);
      const hidden = CUBE.hidden.includes(a + b) || CUBE.hidden.includes(b + a);
      cubeGroup.appendChild(svgNode('line', { x1: p1[0], y1: p1[1], x2: p2[0], y2: p2[1], class: hidden ? 'geometry-hidden' : 'geometry-edge' }));
    });
    Object.entries(CUBE.points).forEach(([label, point]) => {
      const p = map(point);
      const offsets = { A: [-13, 18], B: [0, 20], C: [15, 9], D: [-15, 2], 'A₁': [-13, -8], 'B₁': [0, -10], 'C₁': [14, -5], 'D₁': [-15, -5] };
      const offset = offsets[label];
      cubeGroup.appendChild(svgNode('text', { x: p[0] + offset[0], y: p[1] + offset[1], class: 'geometry-label', 'text-anchor': 'middle' }, label));
    });
    const sectionGroup = svgNode('g');
    svg.appendChild(cubeGroup);
    svg.appendChild(sectionGroup);
    let animationFrame = 0;
    let lastTime = 0;
    let direction = 1;

    function update(value) {
      const t = Math.max(.01, Math.min(2.99, Number(value)));
      controls.input.value = t;
      controls.readout.textContent = `t = ${t.toFixed(2)}`;
      const vertices = cubeSection(t);
      sectionGroup.replaceChildren();
      if (!verifySection(vertices, t)) {
        controls.status.textContent = '图形校验未通过，已停止绘制截面。';
        return false;
      }
      const points = vertices.map(point => map(point).join(',')).join(' ');
      sectionGroup.appendChild(svgNode('polygon', { points, fill: '#b77345', 'fill-opacity': .3, stroke: '#966038', 'stroke-width': 2.2, 'stroke-linejoin': 'round' }));
      vertices.forEach(point => {
        const p = map(point);
        sectionGroup.appendChild(svgNode('circle', { cx: p[0], cy: p[1], r: 3, fill: '#966038' }));
      });
      const name = vertices.length === 3 ? '三角形' : vertices.length === 6 ? '六边形' : `${vertices.length}边形`;
      controls.status.textContent = `${name}截面 · ${vertices.length} 个顶点\n双重校验通过：顶点在棱上，且满足共面条件`;
      controls.status.style.whiteSpace = 'pre-line';
      return true;
    }

    function stop() {
      cancelAnimationFrame(animationFrame);
      animationFrame = 0;
      controls.button.textContent = '播放演示';
      controls.button.setAttribute('aria-pressed', 'false');
    }

    function tick(time) {
      if (!lastTime) lastTime = time;
      const delta = Math.min((time - lastTime) / 1000, .05);
      lastTime = time;
      let next = Number(controls.input.value) + direction * delta * .48;
      if (next >= 2.94 || next <= .06) direction *= -1;
      next = Math.max(.06, Math.min(2.94, next));
      update(next);
      animationFrame = requestAnimationFrame(tick);
    }

    controls.input.addEventListener('input', event => { stop(); update(event.target.value); });
    controls.button.addEventListener('click', () => {
      if (animationFrame) return stop();
      lastTime = 0;
      controls.button.textContent = '暂停演示';
      controls.button.setAttribute('aria-pressed', 'true');
      animationFrame = requestAnimationFrame(tick);
    });
    update(controls.input.value || 1.5);
    return { update, stop, cubeSection, verifySection };
  }

  global.Geo = { renderFigure, cubeSection, verifySection, mountSectionDemo, project, projectionBasis };
})(typeof window !== 'undefined' ? window : globalThis);

/* ===== sphere-lab.js ===== */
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

/* ===== exam-figures.js ===== */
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

/* ===== app.js ===== */
(function () {
  'use strict';

  const data = window.SITE_DATA;
  const app = document.getElementById('app');
  const chapterNav = document.getElementById('chapter-nav');
  const searchInput = document.getElementById('global-search');
  const sidebar = document.getElementById('sidebar');
  const menuButton = document.getElementById('menu-button');
  const scrim = document.getElementById('sidebar-scrim');
  const archiveState = { year: 'all', chapter: 'all', query: '' };
  let activeCleanup = null;
  let toastTimer = null;

  function escapeHTML(value) {
    return String(value ?? '').replace(/[&<>'"]/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' })[char]);
  }

  function safeUrl(value) {
    try {
      const url = new URL(value);
      return ['http:', 'https:'].includes(url.protocol) ? url.href : '#';
    } catch { return '#'; }
  }

  function arrowIcon() {
    return '<svg class="button-arrow" viewBox="0 0 20 20" aria-hidden="true"><path d="M3 10h13M11 5l5 5-5 5"/></svg>';
  }

  function externalIcon() {
    return '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M11 3h6v6M17 3l-8 8M15 11v6H3V5h6"/></svg>';
  }

  function showToast(message) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
  }

  let mathQueue = Promise.resolve();

  function mathReady() {
    if (window.MathJax?.startup?.promise) return window.MathJax.startup.promise;
    return new Promise(resolve => {
      let tries = 0;
      const timer = setInterval(() => {
        if (window.MathJax?.startup?.promise) {
          clearInterval(timer);
          resolve(window.MathJax.startup.promise);
        } else if (++tries >= 100) {
          clearInterval(timer);
          resolve(null);
        }
      }, 80);
    });
  }

  function typeset(element = app) {
    mathQueue = mathQueue
      .then(() => mathReady())
      .then(async () => {
        if (!window.MathJax?.typesetPromise) return;
        window.MathJax.typesetClear?.([element]);
        await window.MathJax.typesetPromise([element]);
      })
      .catch(() => {});
  }

  function renderChapterNav() {
    chapterNav.innerHTML = data.chapters.map(chapter => `
      <a href="#/chapter/${chapter.id}" data-chapter-link="${chapter.id}">
        <span class="nav-number">${String(chapter.number).padStart(2, '0')}</span>
        <span>${escapeHTML(chapter.shortTitle)}</span>
      </a>`).join('');
  }

  function setActiveNavigation(route, chapterId) {
    document.querySelectorAll('[data-nav]').forEach(link => link.classList.toggle('active', link.dataset.nav === route));
    document.querySelectorAll('[data-chapter-link]').forEach(link => link.classList.toggle('active', link.dataset.chapterLink === chapterId));
  }

  function closeSidebar() {
    sidebar.classList.remove('open');
    scrim.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  }

  function renderHome() {
    setActiveNavigation('home');
    const years = [...new Set(data.questions.map(question => question.year))].sort();
    app.innerHTML = `
      <section class="hero">
        <div>
          <div class="eyebrow">GAOKAO · SOLID GEOMETRY</div>
          <h1>把空间关系，<br>看得更清楚。</h1>
          <p>以 ${years[0]}—${years.at(-1)} 年高考真题为线索，将立体几何拆解为八类核心题型。先读懂结构，再掌握方法，最后用真题检验。</p>
          <div class="hero-actions">
            <a class="primary-button" href="#/chapter/${data.chapters[0].id}">开始第一讲 ${arrowIcon()}</a>
            <a class="secondary-button" href="#/archive">按年份查找真题</a>
          </div>
        </div>
        <div class="hero-visual"><div id="hero-geometry"></div></div>
        <span class="hero-stamp">LECTURE NOTES · 2007—2024</span>
      </section>
      <div class="stats-row">
        <div class="stat"><strong>08</strong><span>核心题型 · 从结构到综合</span></div>
        <div class="stat"><strong>${String(data.questions.length).padStart(2, '0')}</strong><span>道来源可回查的真题典例</span></div>
        <div class="stat"><strong>100%</strong><span>几何图按坐标参数生成</span></div>
      </div>
      <section>
        <div class="section-heading">
          <div><span class="section-index">Contents / 目录</span><h2>八类题型，建立完整空间观</h2><p>每一讲均包含知识梳理、解题流程、易错提醒与真题精讲。</p></div>
        </div>
        <div class="chapter-grid">
          ${data.chapters.map(chapter => {
            const count = data.questions.filter(question => question.chapter === chapter.id).length;
            return `<a class="chapter-card" href="#/chapter/${chapter.id}">
              <span class="card-number">${String(chapter.number).padStart(2, '0')}</span>
              <span class="card-tag">${escapeHTML(chapter.english)}</span>
              <h3>${escapeHTML(chapter.title)}</h3>
              <p>${escapeHTML(chapter.summary)}</p>
              <div class="card-footer"><span>${count} 道真题精讲</span>${arrowIcon()}</div>
            </a>`;
          }).join('')}
        </div>
      </section>
      <section class="method-strip" aria-label="推荐学习路径">
        ${[
          ['01', '识体', '辨认柱、锥、台、球及其组合关系'],
          ['02', '译题', '把文字条件落到点、线、面与长度'],
          ['03', '定法', '几何论证优先，坐标向量兜底'],
          ['04', '复核', '检查定义、计算与图形是否一致']
        ].map(([number, title, text]) => `<div class="method-step"><small>STEP ${number}</small><h3>${title}</h3><p>${text}</p></div>`).join('')}
      </section>`;
    window.Geo.renderFigure(document.getElementById('hero-geometry'), { preset: 'cube', title: '正方体参数化线框图', view: { azimuth: 42, elevation: 24 } });
    document.title = '几何观象｜高考立体几何题型讲义';
  }

  function renderChapter(chapter) {
    if (!chapter) return renderNotFound();
    setActiveNavigation('', chapter.id);
    const questions = data.questions.filter(question => question.chapter === chapter.id).sort((a, b) => a.year - b.year || a.id.localeCompare(b.id));
    app.innerHTML = `
      <header class="chapter-header">
        <div class="eyebrow">TYPE ${String(chapter.number).padStart(2, '0')} · ${escapeHTML(chapter.english)}</div>
        <h1>${escapeHTML(chapter.title)}</h1>
        <p>${escapeHTML(chapter.description)}</p>
        <div class="chapter-meta">${chapter.tags.map(tag => `<span class="meta-chip">${escapeHTML(tag)}</span>`).join('')}<span class="meta-chip">${questions.length} 道典例</span></div>
      </header>
      <div class="chapter-layout">
        <section class="knowledge-card">
          <div class="knowledge-intro">
            <div>
              <div class="eyebrow">01 · 方法讲解</div>
              <h2>先掌握这些核心结论</h2>
              <ul class="knowledge-list">${chapter.knowledge.map(item => `<li>${escapeHTML(item)}</li>`).join('')}</ul>
              <div class="formula-box">${escapeHTML(chapter.formula)}</div>
            </div>
            <div class="diagram-panel">
              <div data-chapter-figure="${chapter.id}"></div>
              <p class="figure-caption">${escapeHTML(chapter.figureCaption || '示意图由三维坐标投影生成，点线连接关系与标注可逐项复核。')}</p>
            </div>
          </div>
        </section>
        <section class="process-card">
          <div class="eyebrow">02 · 解题流程</div>
          <h2>把方法变成稳定的四个步骤</h2>
          <ol class="process-list">${chapter.flow.map(step => `<li><strong>${escapeHTML(step.title)}</strong><span>${escapeHTML(step.text)}</span></li>`).join('')}</ol>
        </section>
        <aside class="pitfall"><strong>易错提醒</strong><p>${escapeHTML(chapter.pitfall)}</p></aside>
        ${chapter.lab3d ? sphereLabMarkup() : ''}
        ${chapter.lab ? sectionLabMarkup() : ''}
      </div>
      <section class="question-section">
        <div class="section-heading"><div><span class="section-index">03 · Past Exam Questions</span><h2>真题精讲</h2><p>先独立作答，再展开解析；点击出处可回查原题页面。</p></div><span class="question-count">本章 ${questions.length} 题</span></div>
        <div>${questions.length ? questions.map(questionTemplate).join('') : '<div class="empty-state">本章真题正在复核，暂未上线。</div>'}</div>
      </section>`;
    const figureContainer = app.querySelector('[data-chapter-figure]');
    window.Geo.renderFigure(figureContainer, chapter.figure);
    if (chapter.lab) {
      const demo = window.Geo.mountSectionDemo(document.getElementById('section-demo'), {
        input: document.getElementById('section-range'),
        button: document.getElementById('section-play'),
        readout: document.getElementById('section-readout'),
        status: document.getElementById('section-status')
      });
      activeCleanup = () => demo.stop();
    }
    if (chapter.lab3d) {
      const lab = window.SphereLab.mount(document.getElementById('sphere-lab'));
      activeCleanup = () => lab.destroy();
    }
    document.title = `${chapter.title}｜几何观象`;
  }

  function sphereLabMarkup() {
    const models = window.SphereLab.models;
    const groups = ['棱柱', '棱锥'].map(group => `<div class="sphere-model-group"><span>${group}</span><div class="sphere-model-tabs">${models.filter(model => model.group === group).map(model => `<button type="button" class="sphere-model-tab" data-sphere-model="${model.id}" aria-pressed="false">${model.short}</button>`).join('')}</div></div>`).join('');
    return `<section class="sphere-lab" id="sphere-lab" aria-labelledby="sphere-lab-heading">
      <div class="sphere-lab-header">
        <div><div class="eyebrow">INTERACTIVE 3D · 旋转切接球实验室</div><h2 id="sphere-lab-heading">转一转，看清球心、半径与切点</h2><p>拖拽模型自由旋转，或使用方向键观察。切换棱柱、棱锥及内切球、外接球，比较球心位置与半径关系；五面全切等模型明确作为教材拓展，不冒充高考原题。</p></div>
        <span class="lab-badge">三维实时渲染</span>
      </div>
      <div class="sphere-lab-layout">
        <div class="sphere-stage-column">
          <div class="sphere-model-picker" role="group" aria-label="选择切接球模型">${groups}</div>
          <div class="sphere-stage-wrap">
            <div id="sphere-stage" class="sphere-stage" tabindex="0" role="img" aria-label="可旋转的三维切接球模型"></div>
            <div class="stage-hint"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M7.5 10V5.2a1.2 1.2 0 0 1 2.4 0v3.6M9.9 8.8V7.9a1.2 1.2 0 0 1 2.4 0v1.3M12.3 9.2v-.4a1.2 1.2 0 0 1 2.4 0v3.4c0 2.5-1.8 4.2-4.3 4.2h-.9c-2.7 0-4.5-2-4.5-4.7V9.3a1.2 1.2 0 0 1 2.4 0"/></svg>按住拖动旋转 · 方向键微调 · 双击重置</div>
          </div>
        </div>
        <aside class="sphere-readout">
          <div class="sphere-readout-meta"><span class="relation-chip" id="sphere-relation"></span><span id="sphere-angle"></span></div>
          <h3 id="sphere-readout-title">正三棱柱 · 外接球</h3>
          <div class="sphere-formula" id="sphere-formula"></div>
          <div class="sphere-values" id="sphere-values"></div>
          <p class="sphere-note" id="sphere-note"></p>
          <div class="sphere-range-wrap" id="sphere-range-wrap">
            <label for="sphere-range" id="sphere-range-label">棱柱高 h = 2.40（底边 a = 2）</label>
            <input id="sphere-range" type="range" min="1.2" max="4.6" step="0.05" value="2.4">
          </div>
          <div class="sphere-actions">
            <button type="button" class="sphere-action primary" id="sphere-auto" aria-pressed="true">暂停旋转</button>
            <button type="button" class="sphere-action" id="sphere-reset">重置视角</button>
            <button type="button" class="sphere-action" id="sphere-aux" aria-pressed="true">辅助线：开</button>
          </div>
          <div class="sphere-check"><span></span>几何约束实时校验：共球顶点等距 / 相切各面到球心等距</div>
        </aside>
      </div>
    </section>`;
  }

  function sectionLabMarkup() {
    return `<section class="section-lab">
      <div class="section-lab-header"><div><div class="eyebrow">INTERACTIVE · 截面实验</div><h2>一个平面，如何截出三角形与六边形？</h2><p>单位正方体 \\(ABCD-A_1B_1C_1D_1\\)，截面为 \\(x+y+z=t\\)。拖动滑块或播放演示，观察截面变化。</p></div></div>
      <div class="lab-layout">
        <div id="section-demo"></div>
        <div class="lab-controls">
          <label for="section-range">截面参数 \\(t\\)，取值范围 \\(0&lt;t&lt;3\\)</label>
          <input id="section-range" type="range" min="0.05" max="2.95" step="0.01" value="1.50">
          <div class="lab-readout" id="section-readout">t = 1.50</div>
          <button class="primary-button" id="section-play" aria-pressed="false">播放演示</button>
          <div class="lab-status" id="section-status"></div>
          <div class="lab-check">运行校验：截面顶点须位于正方体棱上。<br>二次校验：所有顶点须满足同一平面方程，并按凸多边形顺序连接。</div>
        </div>
      </div>
    </section>`;
  }

  function questionTemplate(question) {
    const chapter = data.chapters.find(item => item.id === question.chapter);
    return `<article class="question-card" id="question-${question.id}" data-question-card="${question.id}">
      <div class="question-topline">
        <div class="question-source"><span class="year-badge">${question.year}</span><span>${escapeHTML(question.paper)} · 第 ${escapeHTML(question.number)} 题</span></div>
        <span class="question-type">${escapeHTML(question.subtype)}</span>
      </div>
      <div class="question-body">
        <div class="question-statement">${question.statement.map(paragraph => `<p>${escapeHTML(paragraph)}</p>`).join('')}</div>
        ${question.options?.length ? `<div class="options-grid">${question.options.map((option, index) => `<div class="option">${String.fromCharCode(65 + index)}. ${escapeHTML(option)}</div>`).join('')}</div>` : ''}
        ${question.figure ? `<figure class="question-figure"><div data-question-figure="${question.id}"></div><figcaption class="figure-caption">${escapeHTML(question.figureCaption || '根据题干条件绘制的示意图，非等比例作图；几何关系以题目文字为准。')}</figcaption></figure>` : ''}
        <div class="question-actions">
          <button class="solution-toggle" data-solution-toggle="${question.id}" aria-expanded="false" aria-controls="solution-${question.id}"><span>展开解析</span><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m3 6 5 5 5-5"/></svg></button>
          <a class="source-link" href="${safeUrl(question.source.url)}" target="_blank" rel="noopener noreferrer">原题出处：${escapeHTML(question.source.title)} ${externalIcon()}</a>
        </div>
      </div>
      <div class="solution" id="solution-${question.id}">
        <h3>思路与解答</h3>
        <ol class="solution-steps">${question.solution.map(step => `<li>${escapeHTML(step)}</li>`).join('')}</ol>
        <p class="answer-line"><strong>结论：</strong>${escapeHTML(question.answer)}</p>
        <p class="verification-note">内容归属：${escapeHTML(chapter.title)}。题干、题号、答案与来源已核对；配图仅还原题设中的空间关系。</p>
      </div>
    </article>`;
  }

  function renderFigures(container = app) {
    container.querySelectorAll('[data-question-figure]').forEach(element => {
      const question = data.questions.find(item => item.id === element.dataset.questionFigure);
      if (question?.figure) window.Geo.renderFigure(element, question.figure);
    });
  }

  function filteredQuestions() {
    const query = archiveState.query.trim().toLowerCase();
    return data.questions.filter(question => {
      if (archiveState.year !== 'all' && String(question.year) !== archiveState.year) return false;
      if (archiveState.chapter !== 'all' && question.chapter !== archiveState.chapter) return false;
      if (!query) return true;
      const chapter = data.chapters.find(item => item.id === question.chapter);
      const haystack = [question.year, question.paper, question.number, question.subtype, chapter?.title, ...question.statement, ...(question.options || [])].join(' ').toLowerCase();
      return haystack.includes(query);
    }).sort((a, b) => b.year - a.year || a.id.localeCompare(b.id));
  }

  function renderArchive() {
    setActiveNavigation('archive');
    const years = [...new Set(data.questions.map(question => question.year))].sort((a, b) => b - a);
    app.innerHTML = `
      <header class="archive-header"><div class="eyebrow">PAST EXAM ARCHIVE</div><h1>真题档案</h1><p>按年份、题型或关键词定位典例。本站收录的是按讲编排的代表题，不宣称穷尽所有试卷；题目出处均随题给出。</p></header>
      <section class="filter-panel" aria-label="真题筛选">
        <div class="filter-field"><label for="year-filter">年份</label><select id="year-filter"><option value="all">全部年份</option>${years.map(year => `<option value="${year}">${year} 年</option>`).join('')}</select></div>
        <div class="filter-field"><label for="type-filter">题型</label><select id="type-filter"><option value="all">全部题型</option>${data.chapters.map(chapter => `<option value="${chapter.id}">${escapeHTML(chapter.shortTitle)}</option>`).join('')}</select></div>
        <div class="filter-field"><label for="archive-query">关键词</label><input id="archive-query" type="search" placeholder="如：外接球、二面角、体积"></div>
        <button class="filter-reset" id="filter-reset">重置筛选</button>
      </section>
      <div class="archive-summary" id="archive-summary"></div>
      <div id="archive-results"></div>`;
    const yearFilter = document.getElementById('year-filter');
    const typeFilter = document.getElementById('type-filter');
    const query = document.getElementById('archive-query');
    yearFilter.value = archiveState.year;
    typeFilter.value = archiveState.chapter;
    query.value = archiveState.query;
    yearFilter.addEventListener('change', () => { archiveState.year = yearFilter.value; updateArchiveResults(); });
    typeFilter.addEventListener('change', () => { archiveState.chapter = typeFilter.value; updateArchiveResults(); });
    query.addEventListener('input', () => { archiveState.query = query.value; updateArchiveResults(); });
    document.getElementById('filter-reset').addEventListener('click', () => {
      archiveState.year = 'all'; archiveState.chapter = 'all'; archiveState.query = '';
      yearFilter.value = 'all'; typeFilter.value = 'all'; query.value = ''; searchInput.value = '';
      updateArchiveResults();
    });
    updateArchiveResults();
    document.title = '真题档案｜几何观象';
  }

  function updateArchiveResults() {
    const results = document.getElementById('archive-results');
    if (!results) return;
    const questions = filteredQuestions();
    document.getElementById('archive-summary').textContent = `找到 ${questions.length} 道符合条件的真题`;
    results.innerHTML = questions.length ? questions.map(questionTemplate).join('') : '<div class="empty-state">没有找到匹配的真题，请更换年份、题型或关键词。</div>';
    renderFigures(results);
    typeset(results);
  }

  function renderMethod() {
    setActiveNavigation('method');
    app.innerHTML = `
      <header class="method-header"><div class="eyebrow">METHOD OVERVIEW</div><h1>方法总览</h1><p>立体几何的核心不是背模型，而是完成三次翻译：把图形翻译为关系，把关系翻译为定理或坐标，再把计算结果翻译回几何结论。</p></header>
      <div class="method-table"><table><thead><tr><th>题型</th><th>优先识别</th><th>核心方法</th><th>复核重点</th></tr></thead><tbody>
        ${data.chapters.map(chapter => `<tr><td><a class="text-link" href="#/chapter/${chapter.id}">${escapeHTML(chapter.shortTitle)}</a></td><td>${escapeHTML(chapter.method.identify)}</td><td>${escapeHTML(chapter.method.solve)}</td><td>${escapeHTML(chapter.method.check)}</td></tr>`).join('')}
      </tbody></table></div>
      <div class="principle-grid">
        <div class="principle-card"><small>01 / GEOMETRY</small><h3>综合几何法</h3><p>适合结构清晰、辅助线自然的题。关键是把异面、线面、面面问题转化到同一平面内。</p></div>
        <div class="principle-card"><small>02 / VECTOR</small><h3>空间向量法</h3><p>适合存在两两垂直直线或可建立直角坐标系的题。方向向量、法向量与角公式必须一一对应。</p></div>
        <div class="principle-card"><small>03 / CHECK</small><h3>双重检验</h3><p>计算后检查角的范围、余弦符号、距离非负与数量级；图形检查点线面关系，不用视觉猜测代替证明。</p></div>
      </div>`;
    document.title = '方法总览｜几何观象';
  }

  function renderNotFound() {
    setActiveNavigation('');
    app.innerHTML = '<div class="empty-state"><h1>没有找到这一页</h1><p>目录可能已调整，请返回学习首页。</p><a class="primary-button" href="#/">返回首页</a></div>';
  }

  function route() {
    if (activeCleanup) { activeCleanup(); activeCleanup = null; }
    closeSidebar();
    const path = location.hash.replace(/^#/, '') || '/';
    const parts = path.split('/').filter(Boolean);
    window.scrollTo({ top: 0, behavior: 'instant' });
    if (parts.length === 0) renderHome();
    else if (parts[0] === 'chapter') renderChapter(data.chapters.find(chapter => chapter.id === parts[1]));
    else if (parts[0] === 'archive') renderArchive();
    else if (parts[0] === 'method') renderMethod();
    else renderNotFound();
    renderFigures();
    typeset();
  }

  app.addEventListener('click', event => {
    const button = event.target.closest('[data-solution-toggle]');
    if (!button) return;
    const solution = document.getElementById(`solution-${button.dataset.solutionToggle}`);
    const open = button.getAttribute('aria-expanded') !== 'true';
    button.setAttribute('aria-expanded', String(open));
    button.querySelector('span').textContent = open ? '收起解析' : '展开解析';
    solution.classList.toggle('open', open);
    if (open) typeset(solution);
  });

  menuButton.addEventListener('click', () => {
    const open = !sidebar.classList.contains('open');
    sidebar.classList.toggle('open', open);
    scrim.classList.toggle('open', open);
    menuButton.setAttribute('aria-expanded', String(open));
  });
  scrim.addEventListener('click', closeSidebar);
  document.getElementById('print-button').addEventListener('click', () => window.print());

  function performGlobalSearch() {
    archiveState.query = searchInput.value;
    archiveState.year = 'all';
    archiveState.chapter = 'all';
    if (location.hash !== '#/archive') location.hash = '#/archive';
    else renderArchive();
  }

  searchInput.addEventListener('keydown', event => {
    if (event.key === 'Enter') performGlobalSearch();
    if (event.key === 'Escape') { searchInput.value = ''; searchInput.blur(); }
  });
  document.querySelector('.search-box').addEventListener('click', () => {
    if (window.innerWidth <= 600) {
      document.querySelector('.search-box').classList.add('mobile-open');
      searchInput.focus();
    }
  });
  searchInput.addEventListener('blur', () => {
    if (!searchInput.value) document.querySelector('.search-box')?.classList.remove('mobile-open');
  });
  document.addEventListener('keydown', event => {
    if (event.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) {
      event.preventDefault();
      document.querySelector('.search-box').classList.add('mobile-open');
      searchInput.focus();
    }
    if (event.key === 'Escape') closeSidebar();
  });

  renderChapterNav();
  window.addEventListener('hashchange', route);
  route();
})();
