interface Project {
  name: string;
  category: string;
  description: string;
  href: string;
  image?: string; // 为空时展示占位图形
  imageAlt?: string;
}

interface Note {
  date: string;
  text: string;
}

interface Photo {
  src: string;
  alt: string;
}

const name = 'dairycode';

export const site = {
  title: `${name} · 个人主页`,
  description: '分享喜欢的照片、一些想法，以及自己做的实用小工具。',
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

// 占位文案：想好之后直接替换，一行一条，按时间倒序排列。
export const notes: Note[] = [
  { date: '2026-09-20', text: '占位：这里放一条短想法，一句话就够。' },
  { date: '2026-08-12', text: '占位：也可以是对某个工具、某本书的只言片语。' },
  { date: '2026-07-01', text: '占位：写得随意一点，不用像文章。' },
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

// 在 New Zealand 拍的照片，点击可以放大。
export const photos: Photo[] = [
  { src: '/images/photo-1.webp', alt: '蓝绿色的湖水和远处的雪山' },
  { src: '/images/photo-2.webp', alt: '湖边的石砌小教堂' },
  { src: '/images/photo-3.webp', alt: '湖水中的一棵孤树' },
  { src: '/images/photo-4.webp', alt: '湖边的红色小木屋' },
  { src: '/images/photo-5.webp', alt: '山谷上空的粉色晚霞' },
  { src: '/images/photo-6.webp', alt: '草地上的苏格兰高地牛' },
];

export const navItems = [
  { label: '个人项目', href: '#projects' },
  { label: '想法', href: '#notes' },
  { label: '照片', href: '#photos' },
];
