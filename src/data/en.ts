import * as zh from './profile';
import { works as chineseWorks } from './works';
import type { Work } from './works';

export const profile = {
  ...zh.profile,
  name: 'Xiangyu Guo',
  role: 'Doctoral student in Internal Medicine',
  institution: 'Huashan Hospital, Fudan University',
  intro: 'Building experience in clinical practice and exploring questions through data and tools. This is a record of what I learn, make, and think about along the way.',
};

export const education = [
  { ...zh.education[0], period: 'Entered 2024 · Expected graduation 2028', school: 'Huashan Hospital, Fudan University', degree: 'Internal Medicine · Direct-entry doctoral program', note: 'Zhuobo Program' },
  { ...zh.education[1], period: 'Entered 2019 · Five-year program', school: 'Shanghai Medical College, Fudan University', degree: 'Clinical Medicine · Undergraduate degree', note: 'Where my medical education began' },
];

export const experiences = [
  {
    ...zh.experiences[0], label: 'Clinical practice',
    title: 'Learning from\nreal clinical work.',
    description: 'Passed China’s National Medical Licensing Examination and obtained the physician qualification certificate during postgraduate study, with over 1,400 hours of clinical work.',
    details: ['Coordinated ward admissions and bed allocation for six months.', 'Worked in outpatient clinics for three months.', 'Worked as a ward resident for two months.'],
    tags: ['Physician qualification', 'Inpatient & outpatient care'],
  },
  {
    ...zh.experiences[1], label: 'Research & data',
    title: 'Finding methods\nfor meaningful questions.',
    description: 'Conduct experiments and data analysis independently, using R and Python for bioinformatics in everyday research.',
    details: ['Contributed to two National Natural Science Foundation of China (NSFC) grant proposals during postgraduate study. Both received funding: one General Program grant and one Young Scientists Fund grant.', 'Proficient in Microsoft Office for academic presentations and reports.'],
    tags: ['R', 'Python', 'Bioinformatics'],
  },
  {
    ...zh.experiences[2], label: 'Community & leadership',
    title: 'Working together.\nTurning ideas into action.',
    description: 'Served as head of the Culture and Sports Department and later as president of the Huashan Hospital Graduate Student Association, organizing cultural and sporting events.',
    details: ['Led planning, team coordination, and communication in student activities.'],
    tags: ['Student leadership', 'Event coordination'],
  },
  {
    ...zh.experiences[3], label: 'Language & communication',
    title: 'Connecting\nacross languages.',
    description: 'Read research papers and write academic manuscripts in English, and have provided accompanying interpretation for an invited academic speaker.',
    details: ['Provided accompanying interpretation for Professor Dan Duda of Harvard Medical School during a visit around Shanghai.', 'College English Test Band 6 (CET-6): 598.', 'Fudan English Test (FET): overall A; listening A−, writing A−, reading A−, speaking A.'],
    tags: ['CET-6 · 598', 'FET · A'],
  },
];

export const outreach = {
  ...zh.outreach,
  title: 'Helping medical knowledge\nreach more people.',
  role: 'Administrator · Huashan Gastroenterology on WeChat',
  description: 'Manage the department’s Huashan Gastroenterology WeChat account. Launched the “Hua Xiaoxiao Health Education” and “Digestive Detective” series, and contributed to writing and editing more than 20 health education articles.',
  achievement: 'A recent article I wrote was reposted by Huashan Hospital’s official WeChat account, reaching a wider audience.',
  scope: 'Reads and shares are combined totals for the featured article’s original post and hospital repost.',
  stats: [
    { value: '20+', label: 'health education articles written or edited' },
    { value: '84k+', label: 'reads of the featured article' },
    { value: '4k+', label: 'shares of the featured article' },
  ],
};

export const honors = [
  { ...zh.honors[0], title: 'Outstanding Student Leader, Fudan University', note: 'October awards' },
  { ...zh.honors[1], title: 'Outstanding Communist Youth League Member, Fudan University', note: 'May awards' },
  { ...zh.honors[2], title: 'Graduate Excellence Scholarship, Fudan University', note: 'Scholarship' },
  { ...zh.honors[3], title: 'Xu Zengshou Scholarship', note: 'Second-class undergraduate merit scholarship' },
  { ...zh.honors[4], title: 'Dong Family Scholarship', note: 'First-class undergraduate merit scholarship' },
  { ...zh.honors[5], title: 'Outstanding Student, Fudan University', note: 'October awards' },
  { ...zh.honors[6], title: 'Second-class Undergraduate Merit Scholarship, Fudan University', note: 'Scholarship' },
];

const translations: Record<string, Pick<Work, 'title' | 'description' | 'label' | 'tags' | 'sourceLabel'>> = {
  'huashan-wechat': {
    label: 'Health education',
    title: 'Nighttime acid reflux is more than “eating too much”: self-care, when to seek help, and a reflux self-check card to keep',
    description: 'Published on Huashan Gastroenterology’s WeChat account and reposted by Huashan Hospital. The original and repost together received 84k+ reads and 4k+ shares. Article in Chinese.',
    tags: ['Huashan Gastroenterology', 'Reposted by Huashan Hospital'], sourceLabel: 'Hospital repost',
  },
  'ai-preclin': {
    label: 'Interactive prototype', title: 'Yujian · The right care, at the right time.',
    description: 'A concept for patient pre-screening and targeted appointments in breast and thyroid surgery. Patient, clinician, and administrator prototypes explore how to connect the steps of care.',
    tags: ['Healthcare services', 'Interaction design'],
  },
  'complexlab': {
    label: 'Lab tool prototype', title: 'ComplexLab · Simpler lab calculations.',
    description: 'A web prototype for calculating respiratory chain Complex I, II, and IV enzyme activity, with plate configuration, BCA standard curves, and result export.',
    tags: ['Research tools', 'Data analysis'],
  },
  'ai-mdt': {
    label: 'Research report', title: 'AI MDT · Bringing evidence into focus.',
    description: 'An exploration of AI-assisted workflows, evidence presentation, and copyright considerations in multidisciplinary breast cancer care.',
    tags: ['Medical AI', 'Evidence presentation'],
  },
  'kepu': {
    label: 'Product research', title: 'Helping health education reach people.',
    description: 'Exploring content creation, interactive learning, and question feedback through a health education agent for clinicians, patients, and content teams.',
    tags: ['Health education', 'AI agents'],
  },
};

export const works: Work[] = chineseWorks.map(work => {
  const translation = translations[work.slug];
  if (!translation) throw new Error(`Missing English translation for work: ${work.slug}`);
  return { ...work, ...translation };
});
