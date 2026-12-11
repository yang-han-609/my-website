# 计算机学习平台（my_website）

一个纯前端的计算机课程学习网站。它使用 Bootstrap 5 搭建界面，用原生 JavaScript 处理交互，用浏览器 localStorage 保存账号、收藏和课程进度，不需要任何后端服务。

---

## 一、项目概览

| 项目 | 说明 |
| --- | --- |
| 项目名称 | 计算机学习平台 |
| 项目目录 | `my_website` |
| 项目类型 | 多页面静态网站（MPA，非单页应用） |
| 面向场景 | 计算机专业课程展示、学习文章阅读、个人学习记录管理 |
| 技术形态 | HTML5 + Bootstrap 5 + 原生 JavaScript + localStorage |
| 是否需要后端 | 不需要 |
| 是否需要构建工具 | 不需要，源码即运行文件 |
| 默认入口 | `index.html`（未登录会跳转到 `user/login.html`） |

---

## 二、功能清单

| 模块 | 已实现能力 | 实现位置 |
| --- | --- | --- |
| 用户注册 | 用户名 3~16 字符、查重、密码 ≥6 位、两次密码一致性校验，注册成功写本地存储并跳转登录页 | `user/register.html`、`user/js/login.js`（`initRegister`） |
| 用户登录 | 用户名校验、密码校验、"记住我"记住用户名、登录状态写入 localStorage | `user/login.html`、`user/js/login.js`（`initLogin`） |
| 登录拦截 | 未登录访问主站页面时自动跳转登录页 | `js/index.js` 第 1–3 行 |
| 首页 | 三张轮播 Banner、三张功能入口卡片、统一页脚 | `index.html` |
| 课程图库 | 8 门课程卡片、点击弹窗查看详情、本地图片上传后即时新增卡片 | `gallery.html` |
| 学习文章 | 4 篇文章卡片、按「全部 / 前端开发 / 后端开发 / 职业成长」标签筛选、收藏状态图标 | `blog.html` |
| 文章详情 | 通过 URL 参数 `id` 渲染标题、日期、分类、配图与正文，支持收藏 / 取消收藏 | `article.html` |
| 个人中心 | 个人信息、我的课程（进度条）、收藏文章、账号设置四个面板 | `profile.html` |
| 主题切换 | 5 套主题循环切换并持久化 | `js/index.js`（`themes`、`toggleTheme`）、`css/index.css` |
| 响应式布局 | 基于 Bootstrap 栅格与 `sm / md / lg` 断点 | 全站 |
| 退出登录 | 清除登录状态并回到登录页 | `js/index.js`（`logout`） |

---

## 三、页面与导航关系

| 页面文件 | 页面标题 | 地址栏参数 | 依赖脚本 |
| --- | --- | --- | --- |
| `index.html` | 首页 | 无 | `js/index.js` |
| `gallery.html` | 课程图库 | 无 | `js/index.js` + 页内脚本 |
| `blog.html` | 学习文章 | 无 | `js/index.js` + 页内脚本 |
| `article.html` | 文章详情 | `?id=1` ~ `?id=4` | `js/index.js` + 页内脚本 |
| `about.html` | 技术介绍 | 无 | `js/index.js` |
| `profile.html` | 个人中心 | 无 | `js/index.js` + 页内脚本 |
| `user/login.html` | 用户登录 | 无 | `user/js/login.js` |
| `user/register.html` | 用户注册 | 无 | `user/js/login.js` |

导航栏在六个主站页面中保持一致，包含首页、课程图库、学习文章、技术介绍、个人中心五个入口，右侧区域由 `renderNavbarUser()` 动态生成（显示用户名、主题按钮、退出登录按钮；未登录时显示主题按钮与登录按钮）。

页面流转关系如下：

```
user/register.html --注册成功--> user/login.html --登录成功--> index.html
index.html / gallery.html / blog.html / about.html / profile.html
                    └── 未登录时统一跳转 --> user/login.html
blog.html --点击卡片--> article.html?id=N --返回--> blog.html
profile.html --收藏文章--> article.html?id=N
```

---

## 四、目录结构

```
my_website/
├── index.html              首页
├── gallery.html            课程图库
├── blog.html               学习文章列表
├── article.html            文章详情
├── about.html              技术介绍
├── profile.html            个人中心
├── README.md               项目说明（本文件）
├── bootstrap/
│   ├── css/bootstrap.css           Bootstrap v5.3.8 样式
│   └── js/bootstrap.bundle.js      Bootstrap v5.3.8 脚本（含 Popper）
├── css/
│   └── index.css           全站自定义样式与五套主题变量
├── js/
│   └── index.js            全站公共脚本（登录校验、主题、收藏、进度、导航栏）
├── img/                    课程与文章配图（jpg）
│   ├── banner-web.jpg / banner-python.jpg / banner-career.jpg
│   ├── html5.jpg / css3.jpg / javascript.jpg / python.jpg
│   ├── java.jpg / database.jpg / network.jpg / photoshop.jpg
│   └── article-web.jpg / article-js.jpg / article-python.jpg / article-career.jpg
└── user/
    ├── login.html          登录页
    ├── register.html       注册页
    ├── css/login.css       登录、注册页的渐变侧栏样式
    └── js/login.js         登录与注册逻辑
```

---

## 五、技术栈

| 技术 | 版本 / 说明 | 引入方式 |
| --- | --- | --- |
| HTML5 | 语义化标签、`lang="zh-CN"`、`viewport` 响应式声明 | 原生 |
| Bootstrap | v5.3.8（文件头部版权注释可查） | 本地 `bootstrap/css/bootstrap.css`、`bootstrap/js/bootstrap.bundle.js` |
| Bootstrap Icons | 1.11.3 | CDN：`cdn.bootcdn.net`，离线环境图标会失效 |
| 原生 JavaScript | ES5/ES6 混用（`var` 与 `const` 并存），无框架、无打包 | `js/index.js`、`user/js/login.js` |
| CSS 变量 | 通过 `data-theme` 属性切换主题色板 | `css/index.css` |
| localStorage | 账号、登录态、收藏、课程进度、主题偏好 | 浏览器本地 |
| FileReader API | 读取本地图片转 DataURL 预览 | `gallery.html` |

---

## 六、快速开始

### 方式一：直接打开

1. 双击 `index.html`，浏览器会跳转到 `user/login.html`。
2. 点击「立即注册」，填写用户名（3~16 位）和密码（至少 6 位）。
3. 注册成功后自动回到登录页，登录即可进入首页。

### 方式二：本地静态服务器（推荐）

在 `my_website` 目录下启动任意静态服务器，例如：

```bash
python -m http.server 8000
```

然后访问 `http://localhost:8000/index.html`。使用服务器方式可以避免部分浏览器对 `file://` 协议的本地存储与跳转限制。

> 注意：数据保存在浏览器 localStorage 中，与「域名 + 端口」绑定。换端口或换浏览器后，之前注册的账号不会出现，需要重新注册。

---

## 七、本地数据存储规范

所有数据均存放在浏览器 localStorage，键名与结构如下：

| 键名 | 类型 | 写入时机 | 用途 |
| --- | --- | --- | --- |
| `users` | JSON 数组 | 注册成功 | 全部账号记录，元素为 `{ username, password, registerTime }` |
| `isLoggedIn` | 字符串 `"true"` | 登录成功 | 判断是否已登录；退出时删除 |
| `currentUser` | JSON 对象 | 登录成功 | 当前用户 `{ username, registerTime }` |
| `remember_me` | 字符串（用户名） | 勾选「记住我」登录时 | 下次打开登录页自动填充用户名；取消勾选时删除 |
| `theme` | 字符串 | 点击主题按钮 | 主题名：`light` / `dark` / `ocean` / `forest` / `sunset` |
| `favorites` | JSON 数组 | 收藏或取消收藏 | 文章收藏列表，元素为 `{ id, title, category, date }` |
| `courseProgress` | JSON 对象 | 拖动进度条 | 课程进度，键为 `html5` / `js` / `python`，值为 0~100 |

示例：

```json
{
  "users": [{ "username": "student", "password": "123456", "registerTime": "2026/5/1 10:20:30" }],
  "favorites": [{ "id": "1", "title": "Web 前端学习指南", "category": "前端开发", "date": "2026-05-10" }],
  "courseProgress": { "html5": 60, "js": 30, "python": 0 }
}
```

---

## 八、主题系统

`css/index.css` 用 CSS 变量定义色板，`js/index.js` 的 `themes` 数组保存主题顺序，`applyTheme()` 把主题名写入 `<html data-theme="...">`，样式表随属性变化自动切换。

| 主题名 | 中文名 | 页面底色 `--bg` | 主色调 `--accent` |
| --- | --- | --- | --- |
| `light` | 浅色 | `#f8f9fa` | `#0d6efd` |
| `dark` | 深色 | `#12161c` | `#5c9bff` |
| `ocean` | 海洋 | `#eaf4fb` | `#0284c7` |
| `forest` | 森林 | `#f0fdf4` | `#16a34a` |
| `sunset` | 落日 | `#fff7ed` | `#ea580c` |

- 点击一次主题按钮，按 `light → dark → ocean → forest → sunset → light` 的顺序循环。
- 主题名写入 localStorage 的 `theme` 键，刷新后保持。
- 登录页、注册页只读取主题、不提供切换按钮，因此会沿用上次选择的主题。
- 新增主题的做法：在 `css/index.css` 中追加一段 `[data-theme="新主题名"]` 变量，再在 `js/index.js` 的 `themes` 数组中加入同名条目即可。

---

## 九、各页面实现要点

### 1. 首页 `index.html`

- 顶部为固定定位导航栏（`sticky-top`）。
- 主体为 Bootstrap 轮播（`#banner_carousel`），三张图分别为 Web 开发、Python 编程、职业成长方向。
- 三张入口卡片分别跳转课程图库、学习文章、技术介绍。
- 页面内有一个「切换主题」按钮，调用 `toggleTheme()`；导航栏由脚本生成的主题按钮会同步显示当前主题图标与文字。

### 2. 课程图库 `gallery.html`

- 初始 8 门课程：HTML5 网页设计、CSS3 网页样式、JavaScript 编程、Python 程序设计、Java 程序设计、数据库原理、计算机网络、Photoshop 图像处理。
- 每张卡片通过 `data-title`、`data-category`、`data-image`、`data-desc` 携带详情数据，点击后填入模态框展示。
- 上传区支持填写课程名称、选择分类、选择本地图片。图片经 `FileReader` 转成 DataURL 后插入网格首位，并以淡入位移动画出现，同时刷新「共 N 门课程」计数。
- 上传的课程只存在于当前页面内存中，刷新页面后会消失。

### 3. 学习文章 `blog.html`

- 四篇文章：Web 前端学习指南、JavaScript 入门精讲、Python 基础语法总结、计算机专业就业方向。
- 顶部四个标签页按 `data-category` 值（`frontend` / `backend` / `career`）过滤卡片，切换时只改 `display`，不重新请求数据。
- 已收藏的文章，右上角心形图标会变为实心红色。

### 4. 文章详情 `article.html`

- 文章内容内嵌在页面脚本的 `articles` 对象中，共 4 条记录，每条包含 `title`、`date`、`category`、`categoryClass`、`image`、`content`。
- 通过 `new URLSearchParams(location.search).get('id')` 取编号；编号不存在时回退显示第 1 篇。
- 正文按 `content` 数组循环生成小标题与段落，同时更新浏览器标签页标题与面包屑。
- 收藏按钮状态由 `isFavorited()` 判断，点击调用 `toggleFavorite()` 后刷新按钮样式。

### 5. 技术介绍 `about.html`

静态介绍四项技术能力：Bootstrap 网格系统、Bootstrap 组件、原生 JavaScript、响应式设计与多主题，并汇总完整技术栈标签。

### 6. 个人中心 `profile.html`

| 面板 | 内容 | 数据来源 |
| --- | --- | --- |
| 个人信息 | 用户名、注册时间、账号类型、登录状态 | `currentUser` |
| 我的课程 | HTML5、JavaScript、Python 三根进度条 | `courseProgress`，拖动即保存 |
| 收藏文章 | 收藏列表、数量徽标、取消收藏、空状态提示 | `favorites` |
| 账号设置 | 用户名只读展示、新密码与确认密码输入框（保存按钮为演示提示） | `currentUser` |

侧边栏最后一项为「退出登录」，点击后清除 `isLoggedIn` 与 `currentUser` 并返回登录页。

### 7. 登录与注册 `user/`

- 两个页面共用 `user/js/login.js`，通过检查页面元素是否存在决定初始化登录逻辑还是注册逻辑。
- 校验结果用 Bootstrap 的 `is-valid` / `is-invalid` 类配合表单下方的红色提示行展示。
- 输入框监听回车键，等价于点击按钮。
- 登录成功后按钮变文案「登录成功，跳转中...」，500 毫秒后跳转首页；注册成功后弹出成功提示，1200 毫秒后跳转登录页。

---

## 十、代码组织约定

| 约定 | 说明 |
| --- | --- |
| 结构与样式分离 | 页面只写结构与少量页内脚本，公共样式集中在 `css/index.css`，公共逻辑集中在 `js/index.js` |
| 全站统一头部 | 每个主站页面复制同一份导航栏结构，保证视觉一致 |
| 选中态标记 | 当前页对应的导航项加 `active` 类 |
| 数据驱动渲染 | 导航栏用户区、收藏列表、文章正文均由脚本拼接字符串后写入容器 |
| 主题变量优先 | 自定义样式尽量使用 `var(--bg)`、`var(--surface)` 等变量，避免写死颜色，保证换主题后不破样 |
| 图片统一规格 | 卡片图高 200px、轮播图高 450px，均使用 `object-fit: cover` 裁切 |
| 交互反馈 | 卡片悬停上浮、按钮状态变化、表单校验即时提示 |

---

## 十一、已知限制与风险

| 问题 | 具体表现 | 建议 |
| --- | --- | --- |
| 密码明文存储 | `users` 中直接保存明文密码，任何人打开开发者工具都能看到 | 仅用于教学演示；真实项目必须改为后端校验 + 加密存储 |
| 无真实鉴权 | 登录态只是一个布尔值，手动写入 localStorage 即可绕过 | 演示可接受；上线需服务端会话或令牌 |
| 上传内容不持久 | 图库上传的课程图片仅存在于内存，刷新即丢失 | 需要持久化时可写入 IndexedDB，或上传到服务器 |
| 密码修改未开放 | 账号设置里的「保存修改」只弹出提示 | 可按 `users` 结构补齐更新逻辑 |
| 图标依赖网络 | Bootstrap Icons 走 CDN，断网时图标不显示 | 可将图标字体下载到本地目录 |
| 主题按钮双入口 | 首页额外放了主题按钮，与导航栏按钮功能重复 | 保留其一即可，减少误操作 |
| macOS 残留文件 | `bootstrap/.DS_Store` 为系统缓存文件 | 可删除，或加入版本控制忽略列表 |
| 页面内容硬编码 | 课程、文章数据写在 HTML 或页内脚本中 | 数据量变大后可抽成独立 JSON 文件统一维护 |

---

## 十二、后续可扩展方向

1. 数据层：把课程与文章抽到 `data/courses.json`、`data/articles.json`，用 `fetch` 统一加载。
2. 账号体系：接入后端接口，改为令牌登录，补齐修改密码与找回密码。
3. 内容能力：增加文章搜索、分页、评论；课程增加章节与学习打卡。
4. 学习记录：把进度条升级为按章节记录，增加总进度统计与图表。
5. 工程化：引入 Vite 做本地开发与打包，把重复的导航栏与页脚抽成模板或组件。
6. 无障碍与性能：补充 `alt` 描述、键盘焦点样式，图片改为 WebP 并按需懒加载。

---

## 十三、更新记录

| 日期 | 内容 |
| --- | --- |
| 2026-12-12 | 新增本 README，梳理页面结构、存储规范、主题系统与已知限制 |