/* ============================================================
   高中物理仿真实验 · 专题注册表
   ------------------------------------------------------------
   新增专题只需两步：
     1) 把仿真页放进 sims/ 目录（单文件 HTML，自带样式与脚本）
     2) 在下面 SIMS 数组末尾追加一条记录
   刷新页面即生效；部署到静态托管后，已分享的链接刷新即可见新专题。
   ============================================================ */

window.PHYSICS_REGISTRY = {
  /* 章节结构：一级 = 分区，二级 = 章节。order 决定显示顺序 */
  chapters: [
    { id: 'mechanics',    title: '力学',     icon: '力',  order: 1,
      sections: [
        { id: 'mech-linear',    title: '直线运动' },
        { id: 'mech-force',     title: '相互作用' },
        { id: 'mech-newton',    title: '牛顿定律' },
        { id: 'mech-curve',     title: '曲线运动' },
        { id: 'mech-circular',  title: '圆周运动' },
        { id: 'mech-gravity',   title: '天体' },
        { id: 'mech-energy',    title: '功能关系' },
        { id: 'mech-momentum',  title: '动量' },
        { id: 'mech-wave',      title: '机械波' }
      ] },
    { id: 'electromagnetism', title: '电磁学', icon: '磁', order: 2,
      sections: [
        { id: 'em-field',      title: '电场' },
        { id: 'em-magnetic',   title: '磁场' },
        { id: 'em-induction',  title: '电磁感应' },
        { id: 'em-ac',         title: '交变电流' }
      ] },
    { id: 'optics', title: '光学', icon: '光', order: 3,
      sections: [ { id: 'optics-main', title: '光学' } ] },
    { id: 'atomic', title: '原子物理', icon: '原', order: 4,
      sections: [ { id: 'atomic-main', title: '原子物理' } ] },
    { id: 'elab',   title: '电学实验', icon: '验', order: 5,
      sections: [ { id: 'elab-main', title: '电学实验' } ] }
  ],

  /* 专题清单 */
  sims: [
    {
      id: 'board-critical',
      title: '板块临界滑动',
      subtitle: '叠放体模型的临界分离与相对滑动',
      chapter: 'mechanics',
      section: 'mech-newton',
      file: 'sims/board-critical.html',
      tags: ['牛顿第二定律', '摩擦力', '临界问题', '叠放体'],
      brief: '调节拉力 F、摩擦因数与质量，观察物块与木板是一起运动还是发生相对滑动，并给出临界拉力 F₀。',
      points: [
        '静摩擦力达到最大值时是「刚好一起运动」的临界点',
        'F₀ = μmg(1 + m/M)：地面光滑、拉力作用在物块上',
        '地面粗糙时临界拉力还要加上地面摩擦 μ₂(m+M)g'
      ],
      ac: '牛顿定律',
      accent: '#e0b077',
      thumb: 'board-critical'
    },
    {
      id: 'magnetic-particle',
      title: '带电粒子在磁场中的运动',
      subtitle: '洛伦兹力提供向心力 · 九种磁场边界',
      chapter: 'electromagnetism',
      section: 'em-magnetic',
      file: 'sims/magnetic-particle.html',
      tags: ['洛伦兹力', '圆周运动', '磁场边界', '残影轨迹'],
      brief: '在九种磁场边界下调整入射速度与方向，观察粒子轨迹、偏转方向、出射点与运动时间，支持残影对比和自定义边界。',
      points: [
        '洛伦兹力始终垂直于速度，只改变方向不改变速率',
        '半径 r = mv/(qB)，周期 T = 2πm/(qB) 与速度无关',
        'q 与 B 的方向共同决定偏转方向，两者同时反向则轨迹不变'
      ],
      ac: '磁场',
      accent: '#60a5fa',
      thumb: 'magnetic-particle'
    },
    {
      id: 'mechanical-wave',
      title: '机械波 · 交互式探究',
      subtitle: '波的形成传播 · 干涉 / 衍射 / 多普勒 / 双缝干涉',
      chapter: 'mechanics',
      section: 'mech-wave',
      file: 'sims/mechanical-wave.html',
      tags: ['机械波', '波的干涉', '波的衍射', '多普勒效应', '双缝干涉'],
      brief: '五页交互实验：拖动波长、频率与缝宽，观察波的形成与传播、干涉加强减弱、衍射展角与多普勒频移；新增双缝干涉演示，可调双缝间距、波长与缝屏距，放探针读光程差与明暗判定。',
      points: [
        '波传播的是振动形式与能量，介质质点只在平衡位置附近振动',
        '干涉加强/减弱取决于波程差：Δr = kλ 加强，Δr = (k+½)λ 减弱',
        '缝宽 d 接近波长 λ 时衍射最明显，展角 θ = asin(λ/d)',
        '观察者与波源相对运动导致接收频率改变，即多普勒效应',
        '双缝干涉光程差 δ = d sinθ，明纹 δ = nλ、暗纹 δ = (2n+1)λ/2，近轴条纹间距 Δx ≈ Lλ/d'
      ],
      ac: '机械波',
      accent: '#5eead4',
      thumb: 'mechanical-wave'
    }
  ]
};