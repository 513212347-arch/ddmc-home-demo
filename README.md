# 首页改版方案

叮咚早市四种入口的互动预览。点击方案可重播。浏览器地址末尾加 `#4` 可直接查看方案四。

## 本地构建

安装 Node.js 后在仓库根目录运行 `node build-compare.cjs`，无需第三方依赖。打开 `dist/index.html` 预览，离线分发时保留整个 dist 目录。

## Vercel

导入私有仓库，使用仓库根目录和 vercel.json 的默认构建设置。无需环境变量。内部评审请在分享前检查部署访问权限。

## 文件

- one.html、two.html 和 three.html 包含各自的脚本、样式和内嵌素材。
- compare-shell.html 提供方案切换和移动端布局。
- build-compare.cjs 合并公共页面，fourth.cjs 添加早市频道和气泡动效。
- 根目录两张 PNG 用于方案四。
