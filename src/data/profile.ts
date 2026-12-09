// 个人信息：改这里即可更新全站
export const profile = {
  name: 'Zhenfeng Gan',
  nameZh: '甘振锋',
  handle: 'zephyrgan',
  title: 'M.S. Student in Artificial Intelligence',
  affiliation: 'Tsinghua University',
  email: 'gzf24@mails.tsinghua.edu.cn',
  avatar: 'avatar.jpg', // public/ 下的头像文件
  // 首页顶部横幅图：放在 public/ 下，留空则不显示
  banner: 'bg.jpg',
  interests: ['Embodied AI', 'World Models', 'Agentic Robots', 'Robot Learning'],
  links: [
    { label: 'Email', href: 'mailto:gzf24@mails.tsinghua.edu.cn' },
    { label: 'Google Scholar', href: 'https://scholar.google.com/citations?user=jVFWR-oAAAAJ' },
    { label: 'GitHub', href: 'https://github.com/KeithBlackmore' },
    { label: 'CSDN', href: 'https://blog.csdn.net/Keitheasun' },
  ],
};

// 首页动态，最新的放最前
export const news = [
  { date: 'Now', text: 'Agentic robot intern at <b>Light Origins</b>.' },
  { date: '2026.05', text: 'Joined <b>ByteDance Seed</b> as an embodied AI research intern.' },
  { date: '2026', text: '<i>PhotoAgent</i> accepted to <b>ICRA 2026</b>.' },
  { date: '2025.09', text: 'Joined <b>Tencent IEG</b> as an applied research intern.' },
  { date: '2024.08', text: 'Started my M.S. at <b>Tsinghua University</b>.' },
];
