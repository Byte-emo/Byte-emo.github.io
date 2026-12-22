# 司中原 · 个人简历博客

基于 [Hugo](https://gohugo.io/) 与 [Stack 主题](https://github.com/CaiJimmy/hugo-theme-stack) 搭建的个人主页，部署在 GitHub Pages。

- 站点地址：<https://byte-emo.github.io/>
- 页面：首页、项目、简历、文章
- 样式：`assets/scss/custom.scss`（预编译产物为 `assets/css/main.css`）

## 本地预览

```bash
hugo server
```

## 部署

推送到 `main` 分支后，由 `.github/workflows/deploy.yml` 自动构建并发布到 GitHub Pages。