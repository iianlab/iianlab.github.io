# 工业智能自主网络技术创新应用实验室主页（I²AN Lab）

沈阳工业大学工业智能自主网络技术创新应用实验室官方主页，线上地址：https://iianlab.github.io/

## 网站结构

每个栏目是独立页面，版式参考沈阳工业大学教师主页，并借鉴开源学术主页（al-folio、academic-website-template）的排版与数据驱动方式：

- `index.html` 主页（实验室简介、研究方向、招生信息）
- `teachers.html` 导师信息
- `students.html` 学生信息（在读学生、毕业学生去向）
- `projects.html` 科研项目
- `publications.html` 学术成果（发表论文、发表会议，可筛选/搜索）
- `awards.html` 获奖照片
- `activities.html` 活动照片
- `css/style.css` 全站样式
- `assets/logo.svg` / `assets/logo.png` 实验室标志（由实验室提供的横幅图抠出；如有矢量源文件请替换为真正的 SVG）
- `data/*.json` 数据文件，页面自动读取生成列表

## 维护说明（给后续维护的同学）

日常更新只需要改 `data/` 里的数据文件，不用改页面：

- 新增论文：在 `data/publications.json` 里加一条，字段示例：
  `{"type":"journal","authors":"作者","title":"题目","venue":"期刊名","year":2026,"doi":"10.xxxx/xxxxx","tags":["中科院一区","影响因子 10.0"],"image":"assets/xxx.png"}`
  会议论文把 `type` 改为 `conference`。填了 DOI 后题目会自动链接到原文。
- 新增学生：在 `data/students.json` 里加一条：
  `{"name":"姓名","status":"current","year":"2025级","degree":"硕士","direction":"研究方向"}`
  毕业学生把 `status` 改为 `alumni` 并加 `"destination":"去向单位/升学学校"`。公开去向前请先征得本人同意，不要公开手机号等隐私信息。
- 新增项目：在 `data/projects.json` 里加一条：
  `{"name":"项目名","funding":"资助来源","period":"2025-2028","status":"在研"}`

改完提交到仓库，GitHub Pages 会自动更新网站。

## 部署与迁移

网站是纯静态网站（HTML/CSS/JS/图片），没有数据库：

- 当前部署在 GitHub Pages：https://iianlab.github.io/
- 可连接 Cloudflare Pages 得到 `iianlab.pages.dev`，或把文件整体上传到学校服务器空间原样迁移；站内链接均为相对路径。
- 账号交接：本仓库属于 GitHub 组织 `iianlab`，交接时把新维护者加为组织所有者（Owner）即可，不要共用个人账号密码。
