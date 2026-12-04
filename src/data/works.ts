export type Work = {
  slug: string;
  category: 'project' | 'paper' | 'writing';
  label: string;
  title: string;
  description: string;
  date?: string;
  tags: string[];
  url: string;
  source?: string;
  sourceLabel?: string;
  visual: 'preclin' | 'complex' | 'mdt' | 'kepu' | 'document';
};

// Add published papers or articles here. Keep descriptions tied to their sources.
export const works: Work[] = [
  {
    slug: 'huashan-wechat', category: 'writing', label: '科普推文',
    title: '夜里反酸，不只是“吃多了”：一文读懂反酸自救与就医边界（文末“反酸自查卡”请收好）',
    description: '发表于「华山消化」，获华山医院公众号转载。原文与转载合计阅读 84k+、转发 4k+。',
    tags: ['华山消化', '华山医院转载'],
    url: 'https://mp.weixin.qq.com/s/kep_an4imEllhf-k_7isRg',
    source: 'https://mp.weixin.qq.com/s/kZ7o8pX6B1DC2hUMY8MFbg',
    sourceLabel: '医院转载', visual: 'kepu',
  },
  {
    slug: 'ai-preclin', category: 'project', label: '交互原型',
    title: '予见 · 让合适的就医，及时发生。',
    description: '甲乳外科患者预筛选与精准预约方案。用患者、医生与管理端的交互原型，探索就医衔接流程。',
    date: '2026-12-04', tags: ['医疗服务', '交互设计'],
    url: 'https://kylokuo.github.io/AI-preclin/',
    source: 'https://github.com/kylokuo/AI-preclin', visual: 'preclin',
  },
  {
    slug: 'complexlab', category: 'project', label: '实验工具原型',
    title: 'ComplexLab · 让实验计算更顺手。',
    description: '呼吸链 Complex I / II / IV 酶活性计算网页原型，支持孔板配置、BCA 标准曲线与结果导出。',
    date: '2026-11-06', tags: ['科研工具', '数据分析'],
    url: 'https://github.com/kylokuo/ComplexLab',
    source: 'https://github.com/kylokuo/ComplexLab', visual: 'complex',
  },
  {
    slug: 'ai-mdt', category: 'writing', label: '调研报告',
    title: 'AI MDT · 让证据更清晰。',
    description: '围绕乳腺肿瘤多学科诊疗，梳理 AI 提效流程、Evidence 展示方式与版权边界。',
    date: '2026-12-03', tags: ['医学 AI', '证据展示'],
    url: 'https://kylokuo.github.io/AI-MDT/',
    source: 'https://github.com/kylokuo/AI-MDT', visual: 'mdt',
  },
  {
    slug: 'kepu', category: 'writing', label: '产品调研',
    title: '医疗科普，如何更好地抵达。',
    description: '面向医生、患者和内容团队，探索医疗科普智能体的内容生产、互动学习与问题反馈。',
    date: '2026-11-24', tags: ['医疗科普', '智能体'],
    url: 'https://github.com/kylokuo/KePu',
    source: 'https://github.com/kylokuo/KePu', visual: 'kepu',
  },
];
