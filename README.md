# 王者荣耀后台管理系统 + 官网

> 一个基于 Vue2 + Express + MongoDB 的全栈项目，实现王者荣耀游戏内容的后台管理及前端官网展示。

---

## 📁 项目结构

```
王者/
├── admin/                      # 前端 - Vue2 后台管理系统
│   ├── public/
│   │   ├── favicon.ico
│   │   └── index.html          # SPA 入口 HTML
│   ├── src/
│   │   ├── assets/             # 静态资源（logo等）
│   │   ├── components/         # 公共组件
│   │   ├── plugins/
│   │   │   └── element.js      # Element UI 按需引入配置
│   │   ├── router/
│   │   │   └── index.js        # 路由配置（含登录守卫）
│   │   ├── views/              # 页面视图组件
│   │   │   ├── Login.vue       # 登录页
│   │   │   ├── MainView.vue    # 主布局（侧边栏+顶栏+内容区）
│   │   │   ├── HomeView.vue    # 首页
│   │   │   ├── AboutView.vue   # 关于页
│   │   │   ├── CategoryEdit.vue / CategoryList.vue   # 分类管理
│   │   │   ├── ItemEdit.vue / ItemList.vue           # 物品管理
│   │   │   ├── HeroesEdit.vue / HeroesList.vue       # 英雄管理
│   │   │   ├── ArticleEdit.vue / ArticleList.vue     # 文章管理
│   │   │   ├── AdEdit.vue / AdList.vue               # 广告位管理
│   │   │   └── AdminUserEdit.vue / AdminUserList.vue # 管理员管理
│   │   ├── App.vue             # 根组件
│   │   ├── http.js             # Axios 封装（拦截器、Token注入）
│   │   ├── main.js             # 入口文件
│   │   ├── style.css           # 全局样式
│   │   ├── element-variables.scss  # Element UI 主题变量
│   │   └── .env.development    # 开发环境变量
│   ├── package.json
│   ├── vue.config.js           # Vue CLI 构建配置
│   └── babel.config.js
│
├── server/                     # 后端 - Express + MongoDB
│   ├── admin/                  # 前端构建产物（admin后台静态文件）
│   ├── web/                    # 官网前端静态文件
│   ├── data/
│   │   └── heroData.json       # 英雄初始化数据
│   ├── middleware/
│   │   └── auth.js             # JWT 登录校验中间件
│   ├── models/                 # Mongoose 数据模型
│   │   ├── Category.js         # 分类模型（支持父子层级）
│   │   ├── Hero.js             # 英雄模型（含技能、评分、出装等）
│   │   ├── Item.js             # 物品/装备模型
│   │   ├── Article.js          # 文章模型
│   │   ├── Ad.js               # 广告位模型
│   │   └── AdminUser.js        # 管理员模型（bcrypt 密码加密）
│   ├── plugins/
│   │   └── db.js               # MongoDB 连接 + 自动加载模型
│   ├── routes/
│   │   ├── admin/
│   │   │   └── index.js        # 后台 API 路由（通用CRUD + 登录 + 上传）
│   │   └── web/
│   │       └── index.js        # 官网 API 路由（新闻/英雄列表+详情）
│   ├── uploads/                # 文件上传目录
│   ├── index.js                # Express 服务入口
│   └── package.json
│
└── .gitignore
```

---

## 🛠 技术栈

### 前端（admin/）

| 技术 | 版本 | 说明 |
|------|------|------|
| **Vue** | 2.6.14 | 渐进式前端框架，使用 Options API |
| **Vue Router** | 3.5.1 | SPA 路由管理，支持路由守卫 |
| **Element UI** | 2.15.14 | 饿了么桌面端组件库，提供表单/表格/上传/弹窗等组件 |
| **Axios** | 1.18.1 | HTTP 请求库，封装拦截器统一处理 Token 和错误 |
| **vue2-editor** | 2.10.3 | 富文本编辑器，用于文章内容编辑 |
| **Sass/SCSS** | 1.101.0 | CSS 预处理器 |
| **Vue CLI** | 5.0 | 项目脚手架及构建工具 |

### 后端（server/）

| 技术 | 版本 | 说明 |
|------|------|------|
| **Express** | 5.2.1 | Node.js Web 框架 |
| **Mongoose** | 9.7.3 | MongoDB ODM，Schema 建模与数据操作 |
| **jsonwebtoken** | 9.0.3 | JWT Token 签发与校验 |
| **bcrypt** | 6.0.0 | 密码哈希加密（SHA-256 + Salt） |
| **multer** | 2.2.0 | multipart/form-data 文件上传中间件 |
| **cors** | 2.8.6 | 跨域资源共享 |
| **inflection** | 3.0.2 | 字符串转换（单复数/驼峰命名） |
| **require-all** | 3.0.0 | 批量加载目录下的所有模块 |
| **http-assert** | 1.5.0 | HTTP 断言错误处理 |

### 数据库

| 技术 | 说明 |
|------|------|
| **MongoDB** | NoSQL 文档数据库，本地运行于 `mongodb://localhost:27017` |
| **数据库名** | `node-vue-moba` |

---

## 📦 数据模型设计

### Category（分类）
```
{ name, parent }           # 支持无限层级，通过 virtual 关联 children 和 newsList
```

### Hero（英雄）
```
{
  name, avatar, banner, title,           # 基础信息
  categories[],                           # 关联分类（战士/法师/刺客等）
  score: { difficulty, skills, attack, survive },  # 四维评分
  skills: [{ icon, name, delay, cost, description, tips }],  # 技能列表
  items1[], items2[],                    # 顺风/逆风出装
  usageTips, battleTips, teamTips,       # 使用/对抗/团战技巧
  partners: [{ hero, description }]       # 最佳搭档
}
```

### Item（物品/装备）
```
{ name, icon }             # 装备名称和图标
```

### Article（文章）
```
{ title, body, categories[], timestamps }  # 文章标题、富文本内容、分类、时间戳
```

### Ad（广告位）
```
{ name, items: [{ image, url }] }  # 广告位名称及轮播图列表
```

### AdminUser（管理员）
```
{ username, password }     # 密码通过 bcrypt setter 自动哈希存储
```

---

## 🔌 API 接口设计

### 后台接口（/admin/api）

| 方法 | 路径 | 说明 | 认证 |
|------|------|------|------|
| POST | `/login` | 管理员登录，返回 JWT Token | ❌ |
| POST | `/upload` | 文件上传（图片） | ✅ |
| GET | `/rest/:resource` | 通用资源列表查询 | ✅ |
| GET | `/rest/:resource/:id` | 通用资源详情查询 | ✅ |
| POST | `/rest/:resource` | 通用资源创建 | ✅ |
| PUT | `/rest/:resource/:id` | 通用资源更新 | ✅ |
| DELETE | `/rest/:resource/:id` | 通用资源删除 | ✅ |

> 通用 CRUD 通过 `inflection.classify()` 将 URL 中的资源名（如 `heroes`）自动转换为模型名（`Hero`），实现一套代码管理所有资源的增删改查。

### 官网接口（/web/api）

| 方法 | 路径 | 说明 |
|------|------|------|
| GET | `/news/init` | 初始化新闻数据（20条预设新闻） |
| GET | `/news/list` | 获取新闻列表（按分类聚合，含热门） |
| GET | `/heroes/init` | 初始化英雄数据（从 heroData.json 导入） |
| GET | `/heroes/list` | 获取英雄列表（按分类聚合，含热门） |
| GET | `/articles/:id` | 文章详情（含关联推荐） |
| GET | `/heroes/:id` | 英雄详情（含分类、出装、搭档） |

---

## 🎯 功能模块

### 后台管理系统

1. **登录认证**
   - JWT Token 登录，Token 有效期 24 小时
   - 路由守卫：未登录自动跳转登录页
   - Axios 拦截器自动注入 Authorization 头

2. **内容管理**
   - **物品管理**：新建/编辑/删除/列表展示游戏装备
   - **英雄管理**：完整的英雄信息编辑（基础信息、技能配置、评分、出装推荐、技巧文案、搭档推荐）

3. **运营管理**
   - **文章管理**：富文本编辑器（vue2-editor）撰写文章，支持图片上传，关联分类
   - **广告位管理**：管理首页轮播广告图及跳转链接

4. **系统设置**
   - **分类管理**：支持父子层级分类（如"英雄分类"→"战士"）
   - **管理员管理**：账号创建/编辑/删除，密码自动 bcrypt 加密

5. **通用能力**
   - 图片上传（Element UI Upload + 后端 multer）
   - 数据表格分页展示与操作
   - 确认删除弹窗提示

### 官网前端

1. **新闻资讯**：分类展示游戏新闻，支持热门推荐
2. **英雄展示**：按职业分类展示英雄列表，支持热门推荐
3. **文章详情**：文章正文 + 关联文章推荐
4. **英雄详情**：完整展示英雄信息（技能、评分、出装、搭档、技巧）
5. **数据初始化**：提供一键导入新闻和英雄数据接口

---

## 🚀 快速开始

### 环境要求

- Node.js >= 16
- MongoDB >= 5.0（需本地运行）

### 1. 克隆项目

```bash
cd 王者
```

### 2. 启动数据库

确保 MongoDB 服务已启动，默认连接 `mongodb://localhost:27017/node-vue-moba`

### 3. 启动后端服务

```bash
cd server
npm install
npm run serve
# 服务运行在 http://localhost:3000
```

### 4. 启动前端开发服务

```bash
cd admin
npm install
npm run serve
# 开发服务运行在 http://localhost:8080
```

### 5. 初始化数据

在浏览器中访问以下接口初始化数据：

```
http://localhost:3000/web/api/heroes/init   # 初始化英雄数据
http://localhost:3000/web/api/news/init     # 初始化新闻数据
```

### 6. 构建生产版本

```bash
cd admin
npm run build
# 构建产物自动输出到 ../server/admin/
```

构建后，直接访问 `http://localhost:3000/admin/` 即可使用后台，`http://localhost:3000/` 访问官网。

---

## 🔒 安全设计

- **密码加密**：使用 bcrypt 进行哈希存储，`select: false` 禁止默认查询返回密码字段
- **JWT 认证**：Token 有效期 24 小时，中间件校验每个受保护接口
- **路由守卫**：前端 `router.beforeEach` 检查 Token 存在性，未登录跳转登录页
- **错误处理**：统一错误中间件捕获异常，返回结构化错误信息

---

## 🏗 架构亮点

1. **通用 CRUD 设计**：通过 URL 动态参数 `:resource` + `inflection` 库，一套路由代码处理所有模型的增删改查
2. **自动模型加载**：使用 `require-all` 在数据库连接后自动加载 `models/` 目录下所有模型
3. **前后端分离部署**：Vue CLI 构建产物直接输出到 `server/admin/`，Express 静态托管，单服务部署
4. **MongoDB 聚合查询**：官网接口使用 `aggregate` + `$lookup` 实现分类关联查询，减少数据库请求次数
5. **Virtual 字段**：Category 模型使用 Mongoose Virtual 实现 `children` 和 `newsList` 关联查询

---

## 📝 开发笔记

- 分类模型支持父子层级，英雄分类和新闻分类共享同一模型，通过不同的顶层 parent 区分
- 英雄模型的 `score` 使用 `el-rate` 评分组件展示，`skills` 使用动态表单数组实现
- 文章编辑使用 `vue2-editor` 富文本编辑器，自定义图片上传逻辑对接后端上传接口
- 前端通过全局 `Vue.mixin` 注入 `uploadUrl` 和 `getAuthUser()` 方法，方便各组件使用
- 后端使用 Express 5 的 async 中间件，错误通过 `next(err)` 传递到统一错误处理中间件