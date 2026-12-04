export const profile = {
  name: '郭翔宇',
  englishName: 'Xiangyu Guo',
  email: 'kylokuo@163.com',
  github: 'https://github.com/kylokuo',
  orcid: 'https://orcid.org/0009-0004-6148-9468',
  orcidId: '0009-0004-6148-9468',
  role: '内科学博士研究生',
  institution: '复旦大学附属华山医院',
  intro: '在临床实践中积累经验，用数据与工具探索问题。这里记录我的学习、作品，以及一路走来的思考。',
};

export const education = [
  {
    year: '2024', period: '2024 级 · 预计 2028 年毕业',
    school: '复旦大学附属华山医院',
    degree: '内科学 · 直接攻读博士学位',
    note: '卓博计划', current: true,
  },
  {
    year: '2019', period: '2019 级 · 五年制',
    school: '复旦大学上海医学院',
    degree: '临床医学 · 本科',
    note: '医学学习的起点', current: false,
  },
];

export const experiences = [
  {
    id: 'clinical', label: '临床实践', english: 'Clinical practice',
    title: '在真实的临床中，\n积累每一步。',
    description: '读研期间通过执业医师资格考试，获得医师资格证，累计临床工作 1400 余小时。',
    details: ['科室病房收治与排床工作：6 个月。', '门诊工作：3 个月。', '病房住院医工作：2 个月。'],
    tags: ['医师资格证', '病房与门诊'],
  },
  {
    id: 'research', label: '科研与数据', english: 'Research & data',
    title: '让问题，\n遇见方法。',
    description: '独立开展实验与数据分析，日常使用 R / Python 进行生物信息分析。',
    details: ['读研期间参与撰写国家自然科学基金课题 2 项，均获批资助：面上项目 1 项、青年项目 1 项。', '熟练使用 MS Office 制作学术汇报与报告。'],
    tags: ['R', 'Python', '生物信息分析'],
  },
  {
    id: 'community', label: '组织与协作', english: 'Community & leadership',
    title: '与人同行，\n把想法变成行动。',
    description: '先后担任华山医院研究生会文体部部长、主席，组织筹备多项文体活动。',
    details: ['在学生工作中承担统筹规划、团队协作与沟通协调。'],
    tags: ['学生工作', '活动统筹'],
  },
  {
    id: 'communication', label: '英语与交流', english: 'Language & communication',
    title: '让交流，\n跨过语言的边界。',
    description: '日常使用英文阅读文献、撰写学术论文，并曾为学术讲座嘉宾提供随行翻译。',
    details: ['曾作为哈佛大学医学院教授 Dan Duda 的随行翻译，陪同进行上海参观活动。', 'CET-6：598 分。', '复旦大学英语水平测试 FET：总评 A；听力 A-、写作 A-、阅读 A-、口语 A。'],
    tags: ['CET-6 · 598', 'FET · A'],
  },
];

export const outreach = {
  title: '让医学知识，\n更容易抵达。',
  role: '「华山消化」公众号管理员',
  description: '担任科室公众号「华山消化」管理员，推出「华小消科普」「消侦探」等科普栏目，参与撰写、编辑科普推文二十余篇。',
  achievement: '近期撰写的科普推文获华山医院公众号转载，进一步扩大了内容的传播范围。',
  scope: '阅读与转发量为代表推文原文及转载合计。',
  stats: [
    { value: '20+', label: '篇科普推文撰写与编辑' },
    { value: '84k+', label: '代表推文累计阅读' },
    { value: '4k+', label: '代表推文累计转发' },
  ],
  original: 'https://mp.weixin.qq.com/s/kep_an4imEllhf-k_7isRg',
  repost: 'https://mp.weixin.qq.com/s/kZ7o8pX6B1DC2hUMY8MFbg',
};

export const honors = [
  { year: '2025–2026', title: '复旦大学优秀学生干部', note: '十月评优' },
  { year: '2025–2026', title: '复旦大学优秀共青团员', note: '五月评优' },
  { year: '2024–2025', title: '复旦大学研究生优秀奖学金', note: '奖学金' },
  { year: '2021–2022', title: '徐增寿奖学金', note: '本科优秀学生奖学金二等奖' },
  { year: '2020–2021', title: '董氏奖学金', note: '本科优秀学生奖学金一等奖' },
  { year: '2020–2021', title: '复旦大学优秀学生', note: '十月评优' },
  { year: '2019–2020', title: '复旦大学本科优秀学生奖学金二等奖', note: '奖学金' },
];
