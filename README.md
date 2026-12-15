# 联大·拾光 · 校园生活主题站

> 《软件工程专业导论》课程大作业 —— 前端网页设计与云端部署

一个以北京联合大学校园生活为主题的多页面静态网站，记录学习、美食、住宿、运动与社团活动。
纯手写 HTML5 + CSS3 + 原生 JavaScript，无框架、无构建步骤，可直接部署到 GitHub Pages。

---

## 一、页面结构

| 文件 | 页面 | 主要内容 |
| --- | --- | --- |
| `index.html` | 首页 | 首屏主视觉、校园速览、活动倒计时、一日时间轴、精选活动、影像墙 |
| `life.html` | 校园生活 | 学 / 食 / 住 / 动 / 乐 五个场景，页面内锚点导航 |
| `activities.html` | 精彩活动 | 活动倒计时、分类筛选、8 场活动卡片、在线报名表单 |
| `about.html` | 关于我们 | 站点故事、设计原则、技术栈、开发历程、个人信息、FAQ |
| `assets/css/style.css` | 样式 | 设计变量、布局、组件、深色主题、响应式适配 |
| `assets/js/main.js` | 脚本 | 导航、主题、动画、倒计时、筛选、表单校验、FAQ |
| `assets/img/` | 图片 | 4 张校园主题配图 |

## 二、功能清单

- **响应式布局**：桌面 / 平板 / 手机三档断点，移动端汉堡菜单
- **深色模式**：CSS 变量切换，localStorage 记忆，首次跟随系统偏好
- **滚动动画**：IntersectionObserver 实现元素进场与数字滚动
- **活动倒计时**：根据目标时间实时计算天 / 时 / 分 / 秒
- **分类筛选**：纯 JS 过滤活动卡片，带空状态提示
- **表单校验**：姓名、学号、活动、联系方式四项校验，实时错误提示与成功反馈
- **FAQ 折叠**：点击展开，自动收起其他项
- **其他**：吸顶导航、返回顶部、页脚年份自动更新、`prefers-reduced-motion` 适配

## 三、本地预览

直接双击 `index.html` 即可打开。也可以在项目目录执行：

```bash
# Python 3
python -m http.server 8080

# 或 Node.js
npx serve .
```

然后访问 `http://localhost:8080`。

## 四、部署到 GitHub Pages

### 方式一：网页操作（推荐新手）

1. 注册 / 登录 GitHub，点击右上角 **+ → New repository**。
2. 仓库名填写 `campus-life`（可自定义），可见性选择 **Public**，点击 **Create repository**。
3. 在仓库页点击 **Add file → Upload files**，把本项目所有文件和文件夹拖进去（确保 `index.html` 在根目录）。
4. 填写提交信息，点击 **Commit changes**。
5. 进入仓库 **Settings → Pages**：
   - **Source** 选择 `Deploy from a branch`
   - **Branch** 选择 `main`，目录选择 `/ (root)`，点击 **Save**。
6. 等待 1–2 分钟，页面顶部会出现访问地址：
   `https://你的用户名.github.io/campus-life/`

### 方式二：命令行

```bash
cd campus-life-site
git init
git add .
git commit -m "feat: 校园生活主题网站第一版"
git branch -M main
git remote add origin https://github.com/你的用户名/campus-life.git
git push -u origin main
```

推送后在 **Settings → Pages** 中开启 Pages 即可。

> 注意：GitHub Pages 免费版要求仓库为 Public；若页面 404，先检查文件名大小写和 `index.html` 是否在根目录。

## 五、交付前需要替换的占位信息

| 位置 | 占位符 |
| --- | --- |
| `about.html` 个人信息表 | 【姓名】【学号】【班级】【学院】【专业】 |
| 实验报告封面 | 题目、班级、姓名、学号、学院、专业、日期 |

## 六、目录预览

```
campus-life-site/
├── index.html
├── life.html
├── activities.html
├── about.html
├── README.md
└── assets/
    ├── css/style.css
    ├── js/main.js
    └── img/
        ├── hero.jpg
        ├── library.jpg
        ├── canteen.jpg
        └── club.jpg
```

---

本站为课程作业演示站点，页面内活动、价格等数据均为示例，表单不会真实提交。
