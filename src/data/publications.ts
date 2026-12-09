// 论文列表。名字等于 me 的作者会加粗；* 表示共同一作
export type Pub = {
  title: string;
  authors: string[];
  venue: string;
  year: number;
  topic: string;
  summary?: string;
  links?: { label: string; href: string }[];
  selected?: boolean;
};

export const me = 'Zhenfeng Gan';

export const publications: Pub[] = [
  {
    title: 'Language-Guided Terrain-Adaptive Neural MPC for Autonomous Traversal of Articulated Tracked Robots',
    authors: ['Zhenfeng Gan*', 'Yanbo Chen*', 'Lirong Che', 'Yongyi Ma', 'Rongkai Zhu', 'Xueqian Wang'],
    venue: 'arXiv preprint',
    year: 2026,
    topic: 'Robot Learning',
    summary:
      'A neural kinematic model inside MPC, tuned from language by an LLM, lets articulated tracked robots cross discontinuous terrain; stair-descent traversal quality improves by 71%.',
    links: [{ label: 'arXiv', href: 'https://arxiv.org/abs/2609.13083' }],
    selected: true,
  },
  {
    title: 'ActSWM: Action-Sensitive World Models for Long-Horizon Planning in Open-World Games',
    authors: ['Zhenfeng Gan', 'ZiTong Zeng', 'Jiajun Cheng', 'Yeke Song', 'Yongyi Tang', 'Xueqian Wang'],
    venue: 'arXiv preprint',
    year: 2026,
    topic: 'World Model',
    summary:
      'A world model that keeps the futures of different action sequences apart, so long-horizon rollouts stay faithful to the actions taken; evaluated with closed-loop planning in Minecraft.',
    links: [{ label: 'arXiv', href: 'https://arxiv.org/abs/2607.26712' }],
    selected: true,
  },
  {
    title: 'PhotoAgent: A Robotic Photographer with Spatial and Aesthetic Understanding',
    authors: ['Lirong Che*', 'Zhenfeng Gan*', 'Yanbo Chen', 'Junbo Tan', 'Xueqian Wang'],
    venue: 'IEEE International Conference on Robotics and Automation (ICRA)',
    year: 2026,
    topic: 'Agent',
    summary:
      'A robot photographer that turns aesthetic goals into geometric constraints and rehearses shots in a 3D Gaussian Splatting world model before taking them.',
    links: [{ label: 'arXiv', href: 'https://arxiv.org/abs/2603.22796' }],
    selected: true,
  },
  {
    title: 'STAR-FER: Adaptive Selective Restoration for Edge-Based Low-Resolution Facial Expression Recognition',
    authors: ['ZhongYang Wu', 'Zhenfeng Gan', 'Di Zhao', 'XiaoJun Zhu', 'HouDe Liu'],
    venue: 'arXiv preprint',
    year: 2026,
    topic: 'Vision',
    links: [{ label: 'arXiv', href: 'https://arxiv.org/abs/2610.41310' }],
  },
];
