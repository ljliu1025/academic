# 部署说明

1. 仅操作新仓库 `ljliu1025/academic`，不要修改原综合主页仓库。
2. GitHub Desktop：File → Clone repository → URL → `https://github.com/ljliu1025/academic.git`。保存到 `D:\\GitHub\\academic`。
3. 如果空仓库无法克隆，可在 GitHub 新仓库网页点击 creating a new file，创建 README.md 并提交，然后重新克隆。
4. 解压正式工程包，将全部文件复制到新仓库根目录；保留隐藏 `.git`。确认根目录直接含有 `_config.yml`、`index.html`、`_data`、`assets` 等，不要再套一层外部文件夹。
5. GitHub Desktop 确认 Current repository 为 academic，当前分支 main，填写 Summary: Launch academic homepage using original template，然后 Commit，Push origin 或 Publish branch。
6. 新仓库 Settings → Pages → Deploy from a branch → main → / (root) → Save。
7. 在 Actions 查看最新 pages build and deployment；部署成功后访问 https://ljliu1025.github.io/academic/。
8. 如有报错，将 Actions 日志截图发给我。当前环境尚未运行真实 Jekyll 构建。

模板原有 CNAME 已移除，baseurl 已设置为 /academic。使用原模板的 CSS、Bootstrap 和 JavaScript；网页依赖模板原有的 CDN 资源，建议联网查看。博客暂为空，待添加本人文章。
