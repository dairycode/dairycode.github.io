interface Project {
  name: string;
  category: string;
  description: string;
  href: string;
  image?: string; // 为空时展示占位图形
  imageAlt?: string;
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
  description: '分享喜欢的照片、正在玩的技术，以及自己做的实用小工具。',
};

export const profile = {
  name,
  headline: '做些好用的小东西。',
  introduction: '这里放一些喜欢的照片，以及自己做的个人项目。做工具时，我希望它们实用、好上手，也没有广告。',
  cover: {
    src: '/images/horse.webp',
    mobileSrc: '/images/horse-mobile.webp',
    alt: '一匹黑白花马站在草地上，身后是石墙和远山',
    caption: '一张我很喜欢的马的照片。',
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
      { name: '小程序', note: '顺手给朋友聚会做了个记账工具。' },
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
    description: '把 Pi Agent 放进 VS Code 侧栏。写代码时可以继续对话，也能直接把文件或选中的代码放进会话。',
    href: 'https://marketplace.visualstudio.com/items?itemName=dairycode.pi-sidebar',
    image: '/images/project-pi.webp',
    imageAlt: 'Pi Agent Sidebar 在 VS Code 侧栏里展示对话和项目介绍',
  },
  {
    name: '开发工具包',
    category: '网页工具',
    description: '把 JSON 格式化、时间戳转换、编码和二维码这些常用操作放在一起，输入只在浏览器里处理。',
    href: 'https://dairycode.top/',
    image: '/images/project-devtools.webp',
    imageAlt: '开发工具包的时间戳转换页面',
  },
  {
    name: '蒸蚌桌游',
    category: '微信小程序',
    description: '朋友聚在一起打牌、玩桌游时，可以在同一个房间里记分，散场前自动算出怎么结算。',
    href: 'https://github.com/dairycode/play-tools',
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
