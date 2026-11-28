// 站点全部内容都在这里维护，页面组件只负责展示。
// 当前为占位数据，替换成真实内容即可，无需改动组件。

export interface Link {
  label: string;
  href: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface Project {
  name: string;
  description: string;
  tags: string[];
  href?: string;
}

export interface Experience {
  period: string;
  title: string;
  org: string;
  summary: string;
}

export interface Photo {
  src?: string; // 为空时展示占位块
  alt: string;
  caption: string;
}

export interface Hobby {
  name: string;
  description: string;
}

export const site = {
  title: 'Dairy Code · 个人主页',
  description: '一名后端工程师的个人主页：关于我、项目、经历与联系方式。',
};

export const profile = {
  name: 'Dairy Code',
  role: '后端工程师',
  tagline: '写简单可靠的代码，做长期有用的东西。',
  location: '上海',
  avatar: '', // 为空时展示姓名首字母
  resumeUrl: '', // 例如 '/resume.pdf'，文件放到 public/ 下；为空时按钮显示“待上传”
};

export const about: string[] = [
  '这里是一段占位介绍。你好，我是一名后端工程师，主要使用 Go 构建服务端系统，关注稳定性、可观测性和工程效率。',
  '工作之外喜欢阅读、摄影和长距离骑行。这个页面记录我做过的事和正在做的事。',
];

export const skills: SkillGroup[] = [
  { category: '语言', items: ['Go', 'Java', 'TypeScript', 'SQL'] },
  { category: '后端', items: ['gRPC', 'MySQL', 'Redis', 'Kafka'] },
  { category: '工程', items: ['Docker', 'Kubernetes', 'CI/CD', '可观测性'] },
  { category: '前端', items: ['Astro', 'React', 'Tailwind CSS'] },
];

export const projects: Project[] = [
  {
    name: '项目一',
    description: '占位描述：一句话说明这个项目解决了什么问题，以及你在其中的角色。',
    tags: ['Go', 'gRPC'],
    href: 'https://github.com/dairycode',
  },
  {
    name: '项目二',
    description: '占位描述：一个高并发场景下的服务优化，延迟从 X 降到 Y。',
    tags: ['MySQL', 'Redis'],
  },
  {
    name: '项目三',
    description: '占位描述：一个提升团队效率的小工具。',
    tags: ['TypeScript', 'CLI'],
    href: 'https://github.com/dairycode',
  },
  {
    name: '个人主页',
    description: '就是你正在看的这个页面，基于 Astro 与 Tailwind CSS 构建。',
    tags: ['Astro', 'Tailwind'],
    href: 'https://github.com/dairycode/dairycode.github.io',
  },
];

export const experiences: Experience[] = [
  {
    period: '2023 — 至今',
    title: '高级后端工程师',
    org: '某互联网公司',
    summary: '占位描述：负责核心业务服务的设计与维护。',
  },
  {
    period: '2021 — 2023',
    title: '后端工程师',
    org: '某科技公司',
    summary: '占位描述：参与交易系统从单体到微服务的拆分。',
  },
  {
    period: '2017 — 2021',
    title: '计算机科学与技术 · 本科',
    org: '某大学',
    summary: '占位描述：主修课程与在校经历。',
  },
];

export const photos: Photo[] = [
  { alt: '照片占位 1', caption: '城市 · 2024' },
  { alt: '照片占位 2', caption: '山野 · 2024' },
  { alt: '照片占位 3', caption: '海边 · 2023' },
  { alt: '照片占位 4', caption: '街头 · 2023' },
  { alt: '照片占位 5', caption: '旅途 · 2022' },
  { alt: '照片占位 6', caption: '日常 · 2022' },
];

export const hobbies: Hobby[] = [
  { name: '阅读', description: '偏爱非虚构和科幻。' },
  { name: '摄影', description: '用胶片和手机记录日常。' },
  { name: '骑行', description: '周末的长距离公路骑行。' },
  { name: '咖啡', description: '手冲爱好者。' },
];

export const contacts: Link[] = [
  { label: 'Email', href: 'mailto:hello@example.com' },
  { label: 'GitHub', href: 'https://github.com/dairycode' },
];

export const navItems: Link[] = [
  { label: '关于', href: '#about' },
  { label: '技能', href: '#skills' },
  { label: '项目', href: '#projects' },
  { label: '经历', href: '#experience' },
  { label: '照片', href: '#gallery' },
  { label: '爱好', href: '#hobbies' },
  { label: '联系', href: '#contact' },
];
