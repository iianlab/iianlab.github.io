# 工业智能自主网络技术创新应用实验室主页（I²AN Lab）

沈阳工业大学工业智能自主网络技术创新应用实验室官方主页仓库。

## 维护说明（给后续维护的同学）

- 网站是纯静态网站（HTML/CSS/图片），没有数据库，可以部署在 GitHub Pages、Cloudflare Pages，之后也可以原样迁移到学校服务器空间。
- 页面内容与数据分离：成果、学生、项目等数据放在 `data/` 目录的数据文件中，修改数据后重新部署即可更新网站，不要直接改页面结构。
- 新增论文时请填写 DOI 链接，方便访客跳转原文。
- 学生去向公开前请先征得本人同意，不要公开手机号等隐私信息。
- 账号交接：本仓库属于 GitHub 组织 `iianlab`，交接时把新维护者加为组织所有者（Owner）即可，不要共用个人账号密码。

## 部署

- GitHub Pages：仓库名为 `iianlab.github.io` 时，开启 Settings → Pages 即可得到 `https://iianlab.github.io`。
- Cloudflare Pages：连接本仓库，项目名 `iianlab`，可得到 `https://iianlab.pages.dev`。
- 学校空间：把仓库文件（或构建产物）整体上传到学校提供的目录即可，站内链接均为相对路径。
