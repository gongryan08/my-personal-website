# 巩源一 · 个人作品集网站

一个纯手写的单页个人作品集网站，**零依赖、零构建**，双击 `index.html` 即可在浏览器中打开。
包含：自我介绍、作品集（可筛选）、GitHub 仓库链接、个人邮箱、App 下载入口。

```
.
├── index.html        # 页面结构（所有文案都在这里）
├── styles.css        # 样式（深色 / 浅色双主题 + 响应式）
├── script.js         # 交互（主题切换、筛选、复制邮箱、滚动动画…）
├── assets/
│   ├── favicon.svg   # 站点图标
│   └── avatar.svg    # 头像占位图（可换成自己的照片）
├── downloads/        # 放 App 安装包（见其中的 README）
├── .nojekyll         # 让 GitHub Pages 跳过 Jekyll 处理
└── README.md
```

## 一、上线前必须替换的内容

打开 `index.html`，按 `Ctrl + F` 搜索下面的占位内容逐一替换：

| 需要替换的内容 | 出现位置 | 说明 |
| --- | --- | --- |
| `gongyuanyi@example.com` | 导航之外的 hero、联系方式、脚本兜底值 | 你的真实邮箱（建议同时改 `script.js` 中的兜底值） |
| `https://github.com/gongyuanyi` | 导航、hero、作品链接、页脚 | 你的 GitHub 主页地址 |
| `gongyuanyi.github.io/xxx` | 作品卡片中的「在线演示」 | 你的演示站点地址 |
| 项目名称、描述、年份、技术栈 | `<section id="projects">` | 换成你的真实项目 |
| App 名称、版本号、大小、更新时间 | `<section id="apps">` | 与真实安装包保持一致 |
| `assets/avatar.svg` | hero 卡片 | 可直接换成 `assets/avatar.jpg` 并修改 `src` |
| `downloads/*.apk` | App 下载按钮 | 见 `downloads/README.md` |

> 强烈建议全部替换完成后再上线，避免访客点到无效链接。

## 二、本地预览

- 直接双击 `index.html`；或
- 用任意静态服务器（推荐，路径更接近线上环境）：

```powershell
# 方式一：Python
python -m http.server 8000

# 方式二：Node.js
npx serve .
```

然后访问 <http://localhost:8000>。

## 三、部署到 GitHub Pages

1. 新建仓库，例如 `gongyuanyi.github.io`（这样访问域名就是 `https://gongyuanyi.github.io/`）。
2. 推送代码：

```powershell
git add .
git commit -m "chore: init portfolio site"
git branch -M main
git remote add origin https://github.com/<你的用户名>/<仓库名>.git
git push -u origin main
```

3. 仓库 **Settings → Pages → Build and deployment**：
   - Source 选择 `Deploy from a branch`
   - Branch 选择 `main` / 根目录 `/ (root)`
4. 等待 1~2 分钟，即可通过 Pages 给出的地址访问。

`.nojekyll` 文件已包含在仓库中，可避免 Jekyll 处理静态资源。

## 四、功能说明

| 功能 | 实现 |
| --- | --- |
| 深色 / 浅色主题 | 点击右上角图标切换，选择保存在 `localStorage`，首次访问跟随系统偏好 |
| 移动端菜单 | ≤ 860px 显示汉堡按钮，支持 `Esc` 关闭、点击链接自动收起 |
| 作品筛选 | 按 `data-cat` 属性过滤，`web` / `app` / `oss` / `tool`，并在无视觉区域播报结果 |
| 复制邮箱 | 优先 `navigator.clipboard`，失败时回退到 `execCommand`，并弹出 Toast 提示 |
| 滚动动画 | `IntersectionObserver` 触发，自动按同级元素做延迟错峰，尊重 `prefers-reduced-motion` |
| 数字滚动 | 统计数字进入视口后从 0 递增 |
| 回到顶部 | 滚动超过 520px 后出现 |
| 打印样式 | 隐藏导航与按钮，链接自动补全 URL，方便导出 PDF 简历 |

## 五、自定义小技巧

- **改主题色**：只改 `styles.css` 顶部 `:root` 与 `[data-theme="light"]` 中的
  `--accent`、`--accent-2`、`--accent-3`、`--grad` 几个变量即可换整套配色。
- **改统计数字**：修改 `index.html` 中 `.stats` 里的 `data-count` 与显示文本，单位后缀用 `.plus` 控制。
- **新增作品**：复制一个 `<article class="card project-card reveal" data-cat="...">` 整块，
  改标题、描述、标签、链接；缩略图颜色用 `thumb-a` ~ `thumb-f`，表情用 `<span>` 内文字。
- **作品属于多个分类**：`data-cat` 里写多个值即可，用空格或逗号分隔，例如 `data-cat="app oss"`
  会让该作品同时出现在「App」和「开源项目」筛选下（可取 `web` / `app` / `oss` / `tool`）。
- **新增 App**：复制 `.app-card` 整块，注意同步修改 `href` 与 `version-badge`。

## 六、浏览器兼容性

面向现代浏览器（Chrome / Edge / Firefox / Safari 最新两个大版本）。
使用了 `:has` 之外的常规特性（CSS 变量、Grid、`clamp()`、`backdrop-filter`、
`IntersectionObserver`），旧版浏览器会优雅降级为可阅读的静态页面。
