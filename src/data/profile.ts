// 个人信息：改这里即可更新全站
export const profile = {
  name: 'Zhenfeng Gan',
  nameZh: '甘振锋',
  handle: 'zephyrgan',
  title: 'M.S. Student in Artificial Intelligence, Tsinghua University',
  titleZh: '清华大学 人工智能方向 硕士在读',
  email: 'gzf24@mails.tsinghua.edu.cn',
  avatar: 'avatar.jpg', // public/ 下的头像文件
  // 首页顶部横幅图：放在 public/ 下，留空则不显示
  banner: 'bg.jpg',
  interests: ['Embodied AI', 'World Models', 'Agentic Robots', 'Robot Learning'],
  interestsZh: ['具身智能', '世界模型', '智能体机器人', '机器人学习'],
  links: [
    { label: 'Email', labelZh: '邮箱', href: 'mailto:gzf24@mails.tsinghua.edu.cn' },
    { label: 'Google Scholar', href: 'https://scholar.google.com/citations?user=jVFWR-oAAAAJ' },
    { label: 'GitHub', href: 'https://github.com/KeithBlackmore' },
    { label: 'CSDN', href: 'https://blog.csdn.net/Keitheasun' },
  ],
};

// 首页动态，最新的放最前；text 是英文，zh 是中文
export const news = [
  { date: 'Now', dateZh: '现在', text: 'Agentic robot intern at <b>Light Origins</b>.', zh: '在<b>亮源新创（Light Origins）</b>做 Agentic Robot 实习。' },
  { date: '2026.05', text: 'Joined <b>ByteDance Seed</b> as an embodied AI research intern.', zh: '加入<b>字节跳动 Seed</b>，担任具身智能研究实习生。' },
  { date: '2026', text: '<i>PhotoAgent</i> accepted to <b>ICRA 2026</b>.', zh: '<i>PhotoAgent</i> 被 <b>ICRA 2026</b> 接收。' },
  { date: '2025.09', text: 'Joined <b>Tencent IEG</b> as an applied research intern.', zh: '加入<b>腾讯 IEG</b>，担任应用研究实习生。' },
  { date: '2024.08', text: 'Started my M.S. at <b>Tsinghua University</b>.', zh: '进入<b>清华大学</b>攻读硕士。' },
];
