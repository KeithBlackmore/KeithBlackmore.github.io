// 论文列表。名字等于 me 的作者会加粗；* 表示共同一作
export type Pub = {
  title: string;
  authors: string[];
  venue: string;
  year: number;
  topic: string;
  topicZh?: string;
  venueZh?: string;
  summary?: string;
  summaryZh?: string;
  links?: { label: string; href: string }[];
  selected?: boolean;
};

export const me = 'Zhenfeng Gan';

export const publications: Pub[] = [
  {
    title: 'TerraPlan: An Agentic Terrain Adaptation Framework for Robot Navigation Across Platforms',
    authors: ['Zhenfeng Gan*', 'ZhongYang Wu*', 'Zilong Chen*', 'Yanbo Chen', 'Xueqian Wang', 'Houde Liu'],
    venue: 'arXiv preprint',
    year: 2026,
    topic: 'Robot Navigation',
    summary: 'TerraPlan learns how much effort it takes to cross different terrain and replans after probing uncertain ground. We tested it on a wheeled vehicle, a quadruped and an articulated tracked robot.',
    links: [{ label: 'arXiv', href: 'https://arxiv.org/abs/2612.34900' }, { label: 'HTML', href: 'https://arxiv.org/html/2612.34900v1' }],
    selected: true,
  },
  {
    title: 'Language-Guided Terrain-Adaptive Neural MPC for Autonomous Traversal of Articulated Tracked Robots',
    authors: ['Zhenfeng Gan*', 'Yanbo Chen*', 'Lirong Che', 'Yongyi Ma', 'Rongkai Zhu', 'Xueqian Wang'],
    venue: 'arXiv preprint',
    year: 2026,
    topic: 'Robot Learning',
    topicZh: '机器人学习',
    venueZh: 'arXiv 预印本',
    summaryZh: '在 MPC 中嵌入神经运动学模型，并由大模型根据语言调节控制参数，让铰接式履带机器人在非连续地形上自主通行；下台阶的通过质量提升 71%。',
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
    topicZh: '世界模型',
    venueZh: 'arXiv 预印本',
    summaryZh: '一个对动作敏感的世界模型：让不同动作序列对应的未来保持可区分，使长程推演忠实于所执行的动作；在 Minecraft 中通过闭环规划验证。',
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
    topicZh: '智能体',
    venueZh: 'IEEE 国际机器人与自动化会议（ICRA）',
    summaryZh: '机器人摄影师：把审美目标转化为几何约束，并在 3D 高斯泼溅构建的世界模型中预演拍摄，再一次拍出想要的照片。',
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
    topicZh: '视觉',
    venueZh: 'arXiv 预印本',
    links: [{ label: 'arXiv', href: 'https://arxiv.org/abs/2610.41310' }],
  },
];
