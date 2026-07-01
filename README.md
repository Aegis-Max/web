# LinguaFlow 国际语言中心官网

一个可直接部署到 Netlify 的静态外语教育品牌官网，包含首页、课程体系、教学团队、学习指南、预约测评、提交成功页、隐私政策、404、robots 和 sitemap。

## 使用

直接用浏览器打开 `index.html`，或在当前目录启动静态服务器：

```bash
python3 -m http.server 4173
```

## 上线说明

- 表单：`trial` 表单兼容 Netlify Forms，字段包含 `name`、`phone`、`course`、`time`、`goal`、`consent`、`source_page`、`form-name` 和 `bot-field`。
- SEO：各页面包含标题、描述、canonical、OG/Twitter 图片和首页结构化数据。
- 资源：主视觉使用 `assets/institute-hero.jpg`，新增品牌资产位于 `assets/brand-*.jpg`，分享图为 `assets/og-cover.jpg`。
- 部署：`netlify.toml` 已配置发布目录、404、安全响应头和静态资源缓存策略。
- 域名：当前 sitemap 与 canonical 使用 `https://www.linguaflow.edu.cn/`，正式域名变化时需同步替换。
