---
title: "博客更新日志"
titleEn: "Blog Changelog"
date: 2026-12-23
author: "Merisk"
tags: [更新日志]
summary: "记录博客功能、样式与文章系统的变更（Astro 迁移、自定义域名、文章加密等）。"
summaryEn: "Changes to this blog's features, styling and article system (Astro migration, custom domain, post encryption)."
---

## 2026-12-23

### 暂停菜单版正式上线

- [中文首页](/)和[英文首页](/en.html)正式启用 GTA V 暂停菜单风格。原有文章链接继续有效，正式站沿用 Giscus 评论区。
- 点击[地图](/#map)就能查看洛圣都的 18 组任务。可以按角色或地区搜索，切换街道和卫星视图，按 F 全屏查看。完成进度保存在当前浏览器。
- 只有地图右侧的底图和图标会逐渐模糊，任务列表和详情保持清晰。
- 地图和[标签页](/tags.html)的页头、导航和页面宽度与首页对齐，切换栏目时标题不再跳动。

## 2026-12-22

### 暂停菜单风格 Demo

- 新增 [博客 Demo](/demo.html)，沿用 GTA V 暂停菜单的黑白选中条和绿色提示，页面使用纯色背景。原站首页保持不变。
- 首页展示最新 6 篇，归档用同一套双栏布局展示全部文章。搜索支持标题、摘要和标签，阅读后返回会保留关键词和选中项。
- 阅读页加入章节目录、阅读进度和字号调节。评论支持发表、回复和删除，只保存在当前浏览器，不会同步到原站评论区。
- 中英文版共用导航、项目顺序、归档和阅读页，加密文章保留中文原文。统一了标签、系列、近况、设备、链接和博客状态页的样式。
- [项目列表](/demo.html#projects)按时间从新到旧排列。新增洛圣都单机成就地图和对称表情包生成器入口，可直接打开生成器，或查看项目介绍和下载地址。

## 2026-10-25

### 新增

- **整站中英双语**：新增 `src/i18n.ts` 文案词典，英文版挂在 `/en` 路径下（`/en.html`、`/en/posts.html`、`/en/archive.html`、`/en/tags.html`、`/en/Articles/*.html`），根路径保持中文。`<html lang>`、`hreflang`（zh-CN / en / x-default）、`og:locale` 随语言输出，导航、页脚、面包屑、按钮文案全部由词典提供。
- **页脚语言切换**：`English · 中文` 一行，点一下记住到 `localStorage['pref-lang']`，之后访问任何页面都会自动跳到对应语言（带一次性防回环守卫）。
- 文章 front matter 新增可选字段 **`titleEn` / `summaryEn`**（11 篇均已填写），英文页优先用英文、缺省回落到中文；正文译文单独放在 `src/content/posts-en/`（`postsEn` 集合），目前译好 3 篇公开文章：博客更新日志、对称表情包、睿频地平线4。
- **列表页阅读次数**：每条元信息末尾显示 `N 次阅读`，用的是第三方计数服务 `abacus.jasoncameron.dev`；打开文章时给对应计数 +1（本地预览不计数），接口失败就整段隐藏，不影响其它内容。

### 调整

- **文章列表页改版**：从「卡片 + 左栏」改成纯底色的单栏列表，每条是「标题 → 简介 → 日期 · 字数 · 时长」三行；去掉左栏的 About Me、搜索框、标签胶囊，也去掉了「文章目录」标题，行距收紧。
- 列表条目的层次重新拉开：标题 1.16rem / 700 衬线，简介 0.95rem 用 muted 灰，元信息 0.8rem 再淡一档；「最新」标记改回紧凑胶囊（33×16px），不再是一行裸字。
- 摘要字号统一到 `--text-summary` 变量（桌面 0.95rem、手机 0.88rem），「最新」胶囊跟着它一起缩放。
- 加密文章不再在列表里输出重复的摘要行，只在元信息里标一个「已加密」。
- 英文版的加密文章只显示锁定提示与「阅读中文原文」按钮——密文与解密脚本只挂在中文页。

### 验证

- `npm run build` 通过，共 41 页（中文 26 + 英文 15），`/en.html`、`/en/posts.html`、`/en/archive.html`、`/en/tags.html`、`/en/Articles/mirror-symmetry-sticker.html` 等全部生成。
- 无头 Chrome 截图核对中英两种语言、浅色 / 深色、桌面与 420px 移动端；交互回归覆盖列表分页、归档年份筛选、标签搜索、阅读次数、语言切换与 `pref-lang` 记忆。

## 2026-10-17

### 新增

- **站点图标**：把用了几年的 Minecraft 像素头像换成手画的**像素蕨叶**。先用 18 对透镜形小叶加一条弯叶轴把蕨叶算成矢量，再落到 32×32 的像素网格上逐格上色（叶轴一格浅色、相邻小叶两档绿交替、叶尖一格提亮）——既接上头像那张蕨类照片，也保留原图标「像素方块」的味道。同一份几何另外导出了 `favicon.svg`、`favicon.png`、`apple-touch-icon.png` 和两个 manifest 图标。

### 修复

- **首页顶部导航比滚动后多出 16px**：首页的 `<body>` 也带 `class="profile"`，那条给内层 div 用的 `.profile { margin-top: 1rem; padding: 0 0.8rem }` 顺带套到了 body 上，页面顶端因此空出 1rem，导航被往下推；滚动后粘性导航贴回 0，看着就像导航条自己变高了。现在把规则限定成 `.main > .profile`，body 只留左右内边距，顶部到横幅在滚动前后都是 65px。

### 调整

- **文章页标签缩小、列表页「最新」改回紧凑胶囊**：新增 `--text-sm: 0.9rem`（标题下面那行简介 / 元信息的字号）和 `--text-summary: 0.95rem`（列表里每条下面那段摘要的字号）。文章页底部的标签用 `calc(var(--text-sm) * 0.82)`（11.8px，原来 13.1px），以后改简介字号会一起变。列表页标题前的「最新」不再是一行裸字：换回胶囊形状（`border-radius: 999px` + 12% 主题色底），但内边距用 em（`0.04em 0.42em`）、行高 1.35，整颗只有 33×16px，字号保持 0.72rem 不变。

## 2026-10-16

### 新增

- **整套版式重写**，参考 [chen-yingfa.github.io](https://chen-yingfa.github.io/) 的 PaperMod 风格：细边框代替阴影、直角小圆角、无衬线正文配衬线标题、全站胶囊扁平化。
- 首页改成 **profile 页**：顶部横幅 + 压边头像 + 名字 + 随机引用 + 简介 + 按钮 + 站点数据 + 社交链接。
- 新增 **`/posts.html`** 文章列表页（结构对齐参考站的 Blog 页）：面包屑 + 标题 + 条目 + 加载更多。
- 新增 **`/search.html`** 站内搜索页，替换原来的导航搜索浮层。
- 状态页重构为 **Google Scholar 风格**：纯文本键值表、细线分隔、蓝链接配灰元信息；「构成」用两个手写 SVG 环形图（加密占比 / 年份分布），鼠标悬浮显示更详细的数据。
- 文章页目录改成**宽屏右侧固定**：小字、72% 透明度、无边框（参考 xbmlz.github.io 文章页的 `post-toc`），滚动时自动高亮当前小节；中窄屏仍是正文上方的折叠目录，两套都由同一份 headings 渲染。
- 归档页把月日做成条目右侧的大号半透明水印；标签页条目不再显示日期。
- 导航新增搜索图标与汉堡菜单（≤640px 竖屏展开）。

### 优化

- 文章目录改为**构建时**渲染进 `<details>`，不再由前端脚本拼装。
- 代码块改为双主题高亮（`github-light` / `github-dark`），跟随 `body.dark` 切换。
- 修掉深色模式头像被挡住的问题：横幅的 `filter` 会生成层叠上下文，反过来盖住了压边上来的头像。
- 链接蓝降饱和：`#0b57d0` → `#416b8f`（深色 `#8ab4ff` → `#9bb6d0`）。
- 标签页去掉彩色的标签图标与专属颜色（`TAG_META` 暂时不再渲染），并清掉全站的彩色 emoji。
- 归档 / 标签两页收紧行距，条目内边距从 `0.85rem` 收到 `0.5rem`。
- 首页文案收成一栏（`max-width: 40rem`），引用移到名字下方并缩小字号。

### 性能

- **字体改为自托管**：去掉 Google Fonts 的 `<link>`（国内基本不可达，而且它是渲染阻塞资源，会让首屏一直等），改用两个 variable woff2（Inter、Cormorant Garamond，共约 84 KB）放在 `public/fonts/`。首页的第三方字体请求从 2 个变成 **0 个**，整页资源请求只剩 6 个。
- `theme.js` 加 `defer`，不再阻塞 HTML 解析。
- Service Worker 从「每次导航都强制走网络」改为 **stale-while-revalidate**：有缓存就先出页面、同时后台更新，回访基本瞬开（缓存版本升到 `merisk-blog-v9`，预缓存加入两个字体文件）。
- 状态页的 GitHub API 请求延后到页面空闲（`requestIdleCallback`）再发，不再和首屏抢带宽。
- 文章页的 giscus 评论改为**滚到评论区附近才注入**，不再一进文章页就请求 `giscus.app`。

### 整理

- 清掉全站 **16 个不再使用的 CSS 类**（`article-tags`、`data-row-bar`、`entry-cover`、`has-cover`、`section-head`、`status-grid`、`status-live`、`tag-title-wrap` 等）及其规则，并删掉整块只剩死规则的 `@media (max-width: 520px)`。
- **滚动位置记忆重做**：原来那段是只写不读的死代码（`backStateKey` 有人写、`restoreStateKey` 从来没人写），实际从没生效过。现在改成离开页面时把位置按路径存进 `sessionStorage`，**后退 / 前进 / 刷新**时恢复原位；带 `#` 锚点（标签页的 `#tag-xxx`、文章目录）或从别的页面点进来时不跳位置。
- 面包屑抽成 `src/components/Breadcrumbs.astro`，15 个页面共用，顺便把容器从 `div` 改成 `<nav aria-label="面包屑">`。
- 文章目录的列表抽成 `src/components/TocList.astro`，宽屏右侧目录与正文上方的折叠目录共用同一份渲染，不再各自复制一遍嵌套 `<ul>`。
- 删除三个无人引用的文件：`public/img/head.jpg`（736 KB）、`public/texture/*.zip`（4.1 MB，旧主题留下的贴图包）、`src/data/tags.ts`（标签图标已不渲染），以及 `formatDate` 之类不再使用的 import。
- 体积变化：`style.css` 1165 → 1135 行（39.5 → 38.2 KB）、`theme.js` 641 → 609 行（28.2 → 26.7 KB）、构建产物 `dist/` 6.66 → 1.91 MB。

### 调整

- **移除 RSS**：删除 `src/pages/feed.xml.ts`、`<link rel="alternate">`、页脚与关于页的入口，并卸载 `@astrojs/rss`；`/feed.xml` 现在 404（Sitemap 保留）。
- 加密文章不再显示 🔒 emoji，统一为纯文字「已加密，需要密码查看」。
- 删除 `public/Articles/Articles.css`，样式合并进 `public/style.css`。
- 修掉文章页「文章」面包屑指向 `/#posts` 的死链（首页改版后已没有这个锚点），改为指向 `/posts.html`。
- 全站面包屑统一为「只显示到上一级、不重复当前页」：文章详情页是「首页 › 文章」，「更多」的 5 个子页（链接 / 近况 / 项目 / 系列 / 设备与软件）是「首页 › 更多」，其余一级页面（文章列表 / 归档 / 标签 / 状态 / 关于我 / 更多 / 搜索 / 404 / 离线）只显示「首页」。
- **主题色从墨绿改为低饱和蓝**：`--brand` 用 `#416b8f`（深色 `#9bb6d0`），和正文链接同族；导航小圆点、引用条、最新标记、状态页环形图一起换成蓝色。
- **深色模式背景不再用纯黑**：改成带蓝调的 `#131b24`，表面色、分隔线、文字灰阶同步偏冷，`theme-color` 与 PWA manifest 的背景色一并更新。
- 深色背景再压深到 **`#0f151c`**，`--surface` / `--line` 跟着下调，深色下的搜索框与代码块底色改用 token。
- **首页横幅换成新的夜景照片**（`/img/banner-night.webp`，1600×900 WebP、78 KB，原来那张 `head2.webp` 已删除），深色下的压暗从 0.82 收到 0.92，避免夜景再被压死。
- **文章标题改用衬线体**：`--font-serif` 的中文回退从无衬线换成 Noto Serif SC / 宋体 / Songti（不额外下载字体），文章页 h1 与 `/posts.html` 列表标题都跟着变。
- **站点图标重做**：原来的 Minecraft 像素头像换成「像素蕨叶」——深蓝圆角方标上一片用 32×32 方块画的蕨叶（弯叶轴 + 18 对小叶，三档蕨绿 + 叶尖一点亮），结构取自头像那张蕨类照片，画法保留原头像的像素网格。矢量源是 `public/favicon.svg`，`favicon.png` / `apple-touch-icon.png` / `img/icon-192.png` / `img/icon-512.png` 都由它渲染；`BaseLayout.astro` 同时声明 SVG 与 PNG 两条 `<link rel="icon">`，老的浏览器退回 PNG。
- 新增头像 `public/img/portrait.webp`（由 `head.jpg` 居中裁切为 420×420）。
- PWA 缓存版本升级到 `merisk-blog-v8`，预缓存加入 `/posts.html` 与头像。

### 安全

- 全仓扫描：已跟踪文件中**没有** API key、访问令牌、私钥或 `.env`；`_private/` 从未进入 git 历史；Decap CMS 配置里没有凭据；GitHub Actions 使用 OIDC 与内置 `GITHUB_TOKEN`，无 Personal Access Token。
- 已确认**加密文章的旧明文仍留在迁移前的 git 历史里**（受影响的提交与篇目不在这里列出，说明见 README「加密文章 → 注意」）。要彻底清除需改写历史并强推，之后让读者重新克隆；若担心密码外泄，可 `npm run lock -- 新密码` 轮换。
- `_drafts/` 目录会被提交（其中的 `114514.md` 是空的文章模板），后续不要把敏感草稿放在这里。

### 验证

- `npm run build` 通过，共 26 个页面；`/`、`/posts.html`、`/archive.html`、`/tags.html`、`/status.html`、`/search.html`、`/Articles/1.html` 全部 200。
- 无头 Chrome 截图核对浅色 / 深色 / 431px 移动端；交互回归覆盖列表分页、归档年份筛选、标签搜索、站内搜索、目录展开、代码复制、汉堡菜单、主题持久化与状态页悬浮气泡。

## 2026-10-10

### 新增

- 绑定自定义域名 `merisk.top`，全站启用 HTTPS，旧地址 `merisk0.github.io` 自动 301 跳转到新域名。
- 新增**全局返回键**：所有页面左下角可用，与右下角的「回到顶部」左右对称；点击会优先回到真实来源页并恢复滚动位置。
- 新增**文章加密**：8 篇文章的正文以 AES-256-GCM 密文存放，读者输入密码后在浏览器本地解密。
- 加密文章统一归入「🔒 加密」标签，方便集中浏览。

### 优化

- 重绘首页邮箱图标，改用跟随主题的内联 SVG（浅绿底 + 绿色描边），替换原来的黑底 PNG。
- 加密文章的**摘要不再公开**：首页、归档、标签、搜索和 RSS 中统一显示「🔒 已加密，需要密码查看」。
- 解锁状态改为**滑动有效期**：10 分钟无操作后自动重新上锁；滚动、点击、按键等操作会重置计时。

### 调整

- 加密文章的明文移出仓库（保存在本地 `_private/`），仓库中只保留密文，该目录已加入 `.gitignore`。
- 新增 `npm run lock` 命令，用于重新加密文章或更换密码。
- PWA 缓存版本升级到 `merisk-blog-v5`。

## 2026-10-09

### 迁移

- 博客从 Jekyll 迁移到 Astro，改由 GitHub Actions 构建并发布到 GitHub Pages。
- 所有旧地址保持不变：首页、归档、标签、状态、更多等页面，以及 `/Articles/1.html` 至 `/Articles/9.html`。
- 文章改用 Astro 内容集合（Content Collections）管理，正文仍是 Markdown，front matter 基本不变。
- 搜索、RSS、Sitemap 改为构建时生成，地址仍为 `/search.json`、`/feed.xml`、`/sitemap.xml`。
- 保留深色/浅色主题、文章目录、代码复制、图片灯箱、阅读进度、分享、giscus 评论与 PWA。

### 优化

- 文章地址通过 `build.format: 'file'` 输出为 `xxx.html`，与旧站保持一致。
- 构建流程改为 Node 环境（`npm ci && npm run build`），产物目录为 `dist/`。
- Decap CMS 配置指向新的文章目录 `src/content/posts`。
- 状态页「构建方式」更新为 Astro / GitHub Pages，PWA 缓存升级到 `merisk-blog-v4`。

### 调整

- 写作目录由 `_posts` 改为 `src/content/posts`，新增文章仍用 `YYYY-MM-DD-slug.md` 命名。
- 未发布的草稿继续放在 `_drafts`，也可以在 front matter 里用 `draft: true` 标记。
- 需要固定地址时，在 front matter 里加 `permalink`。

### 验证

- 本地 `astro check` 与 `npm run build` 通过（0 错误 / 0 警告）。
- 逐个请求全部路由，首页、文章页、归档、标签、状态、搜索、RSS、Sitemap 等均返回 200。
- GitHub Actions 构建与部署成功，线上站点已更新为 Astro 版本。

## 2026-10-04

### 新增

- 博客文章正式迁移为 Markdown，后续可以直接在 `_posts` 中写作和发布。
- 首页文章卡片改为根据 `site.posts` 自动生成。
- 新增「更新日志」标签，并接入首页和标签页。
- 接入 giscus 评论系统，支持 GitHub Discussions 和深色模式同步。
- 新增状态页，统计文章、分类、标签、最近更新和系统信息。
- 新增归档页，支持标题、摘要、分类和标签搜索，以及年份筛选。
- 新增标签总览页，按标签展示文章数量和文章列表。
- 文章页新增自动目录、上一篇/下一篇和相关文章。
- 新增代码复制按钮和图片灯箱预览。
- 默认主题改为深色模式，同时保留手动切换。

### 优化

- 文章图片转换为 WebP，并改为响应式 `srcset`。
- 图片体积从约 14.8 MB 降至约 0.82 MB。
- 接入 SEO、Sitemap、RSS 和 robots.txt。
- 移除阻塞式字体导入，改为预连接加载。
- 移除重复 CSS 加载，并为文章图片增加懒加载。
- 返回按钮优先返回真实来源页面，例如从状态页进入文章时返回状态页。

### 调整

- 保留原有文章网址 `/Articles/1.html` 至 `/Articles/9.html`。
- 将 `文化` 分类显示调整为 `文学`。
- 整理标签体系，避免分类和标签重复。
- 游戏相关标签统一显示为 `游戏`。
- 移除旧文章中的 Gitalk 评论配置。

### 当前标签

- `生活`：2 篇
- `测试`：2 篇
- `游戏`：4 篇
- `文学`：1 篇
- `更新日志`：1 篇

### 验证

- 完成本地预览和 GitHub Pages 构建验证。
- 已验证首页、归档页、标签页、状态页、文章页、RSS、Sitemap 和 giscus 评论资源均可访问。
