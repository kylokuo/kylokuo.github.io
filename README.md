# 郭翔宇 · 个人主页

网站：[kylokuo.github.io](https://kylokuo.github.io/) · 源码：[kylokuo/kylokuo.github.io](https://github.com/kylokuo/kylokuo.github.io)

围绕临床、科研、个人作品与写作建立的响应式网站。采用 Astro 静态生成，无需数据库或登录服务。页面自动跟随系统深浅色，并提供作品筛选、经历展开、邮箱复制、公开简历下载及 Markdown 文章页面。

## 浏览与运行

`dist/` 是已构建的网站，可直接部署到静态托管服务。也可用浏览器打开 `dist/index.html` 查看。建议通过本地服务器或托管服务访问，获得完整的剪贴板支持。

源码运行需要 Node.js 22.23.4 或更高版本：

```sh
npm ci
npm run dev
```

生成与预览正式版本：

```sh
npm run build
npm run preview
```

预览地址默认是 http://127.0.0.1:4173/ 。构建后所有样式、脚本、图片和简历都保存在本地，无 CDN、外部字体或浏览时的 GitHub API 请求。

## 添加与修改内容

| 内容 | 文件 |
| --- | --- |
| 姓名、简介、邮箱、GitHub、ORCID、教育、经历与荣誉 | `src/data/profile.ts` |
| 外链作品、论文、推文或其他文章 | `src/data/works.ts` |
| 在本站阅读全文的 Markdown 文章 | `src/content/notes/` |
| Markdown 文章模板 | `templates/article.md` |
| 照片、立体图形、公开简历 | `public/assets/` |
| 中文首页入口 | `src/pages/index.astro` |
| 中英文共用页面布局 | `src/components/Homepage.astro` |
| 英文经历与项目介绍 | `src/data/en.ts` |
| 中英文界面文案、操作反馈 | `src/i18n/ui.ts` |
| 配色、字体、响应式样式 | `src/styles/global.css` |

### 添加作品、论文或公众号推文

在 `src/data/works.ts` 数组中增加一条记录。`category` 使用 `project`、`paper` 或 `writing`，对应“作品”“论文”“文章”筛选。`date` 使用 `YYYY-MM-DD` 格式，页面自动按日期倒序排列；日期未确认时可省略，不填写推测的发表日期。`source` 默认为 GitHub 仓库入口，其他来源可用 `sourceLabel` 指定名称。

```ts
{
  slug: 'my-new-article',
  category: 'writing',
  label: '公众号推文',
  title: '真实的文章标题',
  description: '一两句话说明内容。',
  date: '2026-12-04',
  tags: ['医学', '思考'],
  url: 'https://mp.weixin.qq.com/s/真实文章地址',
  visual: 'document',
},
```

论文可使用 `category: 'paper'`、`label: '研究论文'`，并将 `url` 指向已核实的 DOI 或期刊页面。未公开、未接收或作者身份尚未确认的内容，应在描述中准确注明状态。

### 添加本站长文章

1. 将 `templates/article.md` 复制到 `src/content/notes/`，例如 `a-clinical-note.md`。
2. 修改标题、摘要、日期、分类、标签与正文。`lang: zh` 对应中文首页；`lang: en` 对应英文首页。省略语言时默认为中文。
3. 发布前设置 `draft: false`。草稿不会出现在首页，也不会生成公开文章页面。
4. 运行 `npm run build`，更新部署的 `dist/`。

文章会自动加入首页列表，独立页面地址为 `notes/a-clinical-note/`。图片可放在 `public/assets/`，Markdown 中推荐使用相对于文章页面的地址，如 `../../assets/my-image.jpg`。当前尚无本站文章，构建时空集合提示属预期情况。

### 中英文版本

中文地址为 `/`，英文地址为 `/en/`。导航中的 `ZH / EN` 可切换语言，刷新后保持地址对应的语言；通过分区链接浏览时，切换语言会保留 `#work`、`#about` 等锚点。链接在 JavaScript 不可用时也能访问另一语言首页。

两种语言共用布局和资源，英文正文集中在 `src/data/en.ts`，界面翻译在 `src/i18n/ui.ts`。新增外链条目后需为对应 slug 添加英文翻译；缺少翻译时构建会报错，避免英文页混入未翻译的介绍。新增 Markdown 文章按 `lang` 归入对应首页，独立文章页的语言入口返回相应语言首页，不自动翻译正文。

英文页面已翻译导航、个人简介、经历、教育、荣誉、作品介绍、封面文字和操作反馈。公众号原文与现有下载简历仍为中文，英文页面明确标注其语言。机构、栏目和奖项译名用于介绍，不代表另有官方英文名称。

## 部署

- **GitHub Pages**：仓库已提供 `.github/workflows/deploy.yml`。在仓库 Settings → Pages 中选择 GitHub Actions，推送到 `main` 后会自动安装依赖、构建并部署；也可在 Actions 页面手动运行。构建使用 Node.js 24，只发布 `dist/`。
- **Cloudflare Pages / Netlify / Vercel**：使用 `npm run build`，输出目录填 `dist`，Node.js 版本需满足上述要求。
- 构建步骤会把样式和脚本链接改为相对路径，可用于主域名及 GitHub Pages 的仓库子目录。
- 已生成 `.nojekyll`，支持直接托管。

该仓库用于个人主页 `https://kylokuo.github.io/`。源码保存在 `main`，`node_modules/`、构建缓存和本地环境变量文件不提交到仓库。

## 已完成的验证

- 正式构建成功，生成的网站中所有本地资源链接均能对应到文件。
- 检查了 320、390、768、1440 CSS 像素宽度，未发现文档横向溢出；另以两倍根字号检查同一组宽度。
- 深色模式直接检查；浅色与文字放大通过临时验证页面检查，未改动系统偏好。
- 验证作品/文章筛选、论文空状态与恢复全部、经历与荣誉展开、手机菜单、Escape 关闭菜单。
- 邮箱复制反馈正常，并确认系统剪贴板内容为邮箱；下载 PDF 可由本地服务器访问。
- 临时加入一篇公开 Markdown 和一篇草稿，确认公开文章进入首页与独立页面，草稿不生成页面；随后将两篇测试内容移出交付版本。
- 公开 PDF 经文字检查与渲染检查，为一页，未包含电话或出生年月。

以上为本机浏览器与构建验证，未进行真实 iPhone/Safari 或屏幕阅读器用户测试。减少动效、减少透明度、增强对比度有对应 CSS；各浏览器对偏好媒体查询的支持可能不同。

2026-12-08 双语更新验证：中英文互切、刷新保留语言、锚点保留、英文手机菜单、作品筛选、空状态和邮箱复制反馈正常；检查英文 320、390、768、1440 像素布局及中文 320 像素导航。两种语言均预渲染完整内容，资源链接、语言元数据、Markdown 语言归类及草稿排除通过检查。

## 内容依据与公开范围

经历与教育信息来自提供的简历；项目介绍经核对以下公开仓库 README：

- https://github.com/kylokuo/AI-preclin
- https://github.com/kylokuo/ComplexLab
- https://github.com/kylokuo/AI-MDT
- https://github.com/kylokuo/KePu

项目保留“交互原型”“工具原型”“调研报告”的定位，不表示已经投入临床使用。科研课题表述为“参与撰写并获批”，不推定为主持项目。没有新增未经提供的论文、研究方向、合作单位或成果。

“医学科普”经历、文章标题与阅读、转发数据来自本人补充：担任「华山消化」公众号管理员，推出「华小消科普」「消侦探」等栏目，参与撰写、编辑科普推文二十余篇；近期推文获华山医院公众号转载，原文与转载合计阅读 84k+、转发 4k+。该经历同时收录于网页与公开 PDF。代表推文《夜里反酸，不只是“吃多了”：一文读懂反酸自救与就医边界（文末“反酸自查卡”请收好）》已加入“文章”筛选，原文及转载链接如下。微信页面要求验证，工具未独立核验文章标题、发表日期或传播数据；网页不填推测的发表日期。

- 原文：https://mp.weixin.qq.com/s/kep_an4imEllhf-k_7isRg
- 华山医院转载：https://mp.weixin.qq.com/s/kZ7o8pX6B1DC2hUMY8MFbg

网站与下载 PDF 展示邮箱、GitHub、ORCID 等职业联系信息。公开 PDF 重新制作，不包含原简历的电话、出生年月、民族、政治面貌和籍贯。原始 PDF 未放入网站或交付包。照片使用此次补充的证件照，并已适当压缩；环结图、项目封面与简写标识为本次制作。

## 设计与选型

Apple HIG 用于指导信息层级、字号、44px 操作区域、适应布局、无障碍与材料使用；网页保留浏览器交互习惯。轻透导航与实色内容卡片构成信息层次。首屏采用左侧标题、右侧肖像，立体环结以低透明度作为标题后的装饰背景，不再占据独立栏。小屏幕把照片与个人标识放在标题下方，避免压缩文字。

标题、正文和控件统一优先使用系统已安装的微软雅黑；未安装时依次回退到苹方及系统无衬线字体。不分发商业字体文件，不同设备上字体回退可能有细节差异。

关键规则：Accessibility › Vision / Mobility：支持文字放大、足够对比度与操作区域；Layout › Visual hierarchy / Adaptability：按重要性排序、布局适应可用空间；Typography › Ensuring legibility：“avoid light font weights”；Liquid Glass › The two layers：玻璃仅用于功能层；Motion › Best practices：“Make motion optional”。系统深浅色、减少动态效果、减少透明度及高对比度偏好均有对应样式，实际支持范围取决于浏览器。

主要配色的计算对比度：正文 `#1d1d1f` / `#f5f5f7` 为 15.46:1，次要文字 `#626269` / 白色为 6.05:1，蓝色 `#0066cc` / 白色为 5.57:1；深色次要文字 `#a8a8b0` / `#1c1c1f` 为 7.20:1。

实现前核对的开源参考（2026-12-04）：

| 项目 | Stars | 最近代码更新 | 许可与技术栈 | 可复用点、改造成本与风险 |
| --- | ---: | --- | --- | --- |
| [DevPortfolio](https://github.com/RyanFitzgerald/devportfolio) | 5,004 | 2026-05-14 | MIT；Astro / Tailwind CSS | 配置化内容、教育与经历组织可借鉴；视觉与医学内容需重做，成本中；静态部署简单，但依赖构建环境。 |
| [Simplefolio](https://github.com/cobiwave/simplefolio) | 14,234 | 2026-01-21 | MIT；HTML / SCSS / Parcel | 单页组织、作品与简历入口可借鉴；改造成本中；旧依赖和 README 与实际包版本的差异需留意。 |
| [Brittany Chiang v4](https://github.com/bchiang7/v4) | 8,297 | 2024-07-28 | MIT；Gatsby / React；作者另要求署名链接 | 经历导航可借鉴；原项目并非通用模板，重做视觉与升级依赖的成本高。 |

本项目只借鉴内容组织思路，没有复制上述模板代码或个人视觉资产。根据后续增加论文与长文章的需求，选择 Astro；客户端交互使用原生脚本。

需要重新评估该选择的条件：

1. **更新方式**：当前修改文件后重新构建；如果希望在手机上直接撰写、多人审核或定时发布，应接入 CMS。静态源码编辑对不熟悉代码的人有门槛。
2. **内容规模**：目前首页展示全部已录入条目；若内容增加到数十篇并需要检索、分页或复杂分类，应增加归档页和搜索。
3. **数据同步**：GitHub 项目与外链按当前核验结果录入，不会自动同步。仓库改名、下线或介绍变化后需更新；若自动同步成为核心要求，应引入构建期接口与链接检查。

最有力的另一种选择是纯 HTML：如果以后始终只有这一页、基本不更新，纯静态文件会省去构建维护。反之，如果在线编辑与自动同步成为硬性要求，应优先比较内容管理服务，而不只扩大当前文件配置。
