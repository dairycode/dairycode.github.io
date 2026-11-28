interface Project {
  name: string;
  category: string;
  description: string;
  href: string;
  repo?: string; // GitHub 源码地址，展示在卡片标题旁
  images?: { src: string; alt: string }[]; // 为空时展示占位图形；多张时并排展示
}

interface TechGroup {
  label: string;
  items: { name: string; note: string }[];
}

interface TripPhoto {
  src: string;
  alt: string;
}

interface TripPlace {
  name: string;
  coords: [number, number]; // [经度, 纬度]
}

interface Trip {
  year: number;
  title: string;
  places: TripPlace[];
  photos: TripPhoto[];
}

const name = 'dairycode';

export const site = {
  title: `${name} · 个人主页`,
  description: '分享个人项目、在用的技术与旅行照片。',
};

export const profile = {
  name,
  headline: '做些好用的小东西。',
  introduction: '这里记录我的旅行照片和个人项目。做工具时，希望它们实用、易上手、没有广告。',
  cover: {
    src: '/images/horse.webp',
    mobileSrc: '/images/horse-mobile.webp',
    alt: '一匹黑白花马站在草地上，身后是石墙和远山',
    caption: '旅途中遇见的马，很喜欢的一张。',
  },
};

// "想试"目前是占位：换成最近真想动手的技术即可。
export const techInterests: TechGroup[] = [
  {
    label: '在用',
    items: [
      { name: 'Go', note: '服务端首选，标准库够用，写起来省心。' },
      { name: 'TypeScript', note: '项目一大就离不开。' },
      { name: 'Astro', note: '你现在看的这个页面就是用它搭的。' },
    ],
  },
  {
    label: '在玩',
    items: [
      { name: 'AI Coding', note: '围绕 pi 在写 VS Code 插件。' },
      { name: '小程序', note: '为朋友聚会写的记账工具。' },
    ],
  },
  {
    label: '想试',
    items: [{ name: '占位', note: '最近想碰但还没动手的技术，写在这里。' }],
  },
];

export const projects: Project[] = [
  {
    name: 'Pi Agent Sidebar',
    category: 'VS Code 扩展',
    description: '把 Pi Agent 常驻 VS Code 侧栏，写代码时随时对话，文件或选中的代码可直接加入会话。',
    href: 'https://marketplace.visualstudio.com/items?itemName=dairycode.pi-sidebar',
    repo: 'https://github.com/dairycode/pi-agent-sidebar',
    images: [{ src: '/images/project-pi.webp', alt: 'Pi Agent Sidebar 在 VS Code 侧栏里展示对话和项目介绍' }],
  },
  {
    name: '开发工具包',
    category: '网页工具',
    description: 'JSON 格式化、时间戳转换、编码、二维码等常用工具的集合，所有输入只在浏览器本地处理。',
    href: 'https://dairycode.top/',
    repo: 'https://github.com/dairycode/dev-tools',
    images: [{ src: '/images/project-devtools.webp', alt: '开发工具包的 URL 编码/解码页面' }],
  },
  {
    name: '蒸蚌桌游',
    category: '微信小程序',
    description: '朋友聚会打牌、玩桌游时，同房间实时记分，散场前自动算好结算。',
    href: 'https://github.com/dairycode/play-tools',
    repo: 'https://github.com/dairycode/play-tools',
    images: [
      { src: '/images/project-playtools-home.webp', alt: '蒸蚌桌游（游戏助手）的首页' },
      { src: '/images/project-playtools-create.webp', alt: '蒸蚌桌游的创建房间页' },
      { src: '/images/project-playtools-room.webp', alt: '蒸蚌桌游的房间记账页，展示成员余额和转账记录' },
    ],
  },
];

// 旅行行程：按年份倒序排列。坐标为 [经度, 纬度]，新增行程时地球会自动画出航线。
export const trips: Trip[] = [
  {
    year: 2026,
    title: '新西兰南岛',
    places: [
      { name: '基督城', coords: [172.636, -43.532] },
      { name: '蒂卡波湖', coords: [170.282, -44.005] },
      { name: '瓦纳卡', coords: [169.15, -44.703] },
      { name: '格林诺奇', coords: [168.393, -44.854] },
      { name: '皇后镇', coords: [168.663, -45.031] },
      { name: '米尔福德峡湾', coords: [167.925, -44.672] },
    ],
    photos: [
      { src: '/images/photo-1.webp', alt: '蓝绿色的湖水和远处的雪山' },
      { src: '/images/photo-2.webp', alt: '湖边的石砌小教堂' },
      { src: '/images/photo-3.webp', alt: '湖水中的一棵孤树' },
      { src: '/images/photo-4.webp', alt: '湖边的红色小木屋' },
      { src: '/images/photo-5.webp', alt: '山谷上空的粉色晚霞' },
      { src: '/images/photo-6.webp', alt: '草地上的苏格兰高地牛' },
    ],
  },
];

export const navItems = [
  { label: '个人项目', href: '#projects' },
  { label: '技术', href: '#tech' },
  { label: '旅行', href: '#travel' },
];
