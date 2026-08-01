# EAT° GitHub Pages 扁平部署包

本目录是单层扁平结构，所有 HTML、CSS、JavaScript、SVG、JPG 与 `.nojekyll` 都位于同一级。

## 上传方法

1. 解压 `github-flat.zip`。
2. 将解压后目录中的全部文件上传到 GitHub 仓库根目录，不要只上传外层文件夹。
3. 确认仓库根目录能直接看到 `index.html` 和 `.nojekyll`。
4. 打开仓库 **Settings → Pages**。
5. 选择 **Deploy from a branch**，再选择目标分支和 `/ (root)`。

## 重要说明

- `index.html` 已直接内嵌主界面 SVG，不再通过 `fetch()` 加载首页。
- 所有其他资源均使用同级相对路径，不包含 `assets/` 子目录。
- `.nojekyll` 必须一并上传。
- 不要修改文件名的大小写；GitHub Pages 区分大小写。
