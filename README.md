# 圣诞树 v17.6.5 · Grand Luxury Tree 🎄

由数千颗粒子构成的 3D 圣诞树，支持摄像头手势控制、照片挂载、飘雪与背景音乐。
**单文件 HTML，无需构建，打开即用。**

## 在线体验

部署完成后访问：`https://<你的用户名>.github.io/christmas-tree-v17.6/`

> 手势控制需要摄像头权限；页面依赖 CDN（jsdelivr / Google Fonts），网络不畅时 3D 效果可能加载较慢。

## 功能

| 功能 | 说明 |
| --- | --- |
| 粒子圣诞树 | Three.js 渲染，金色粒子 + Unreal Bloom 光晕 |
| 手势控制 | 握拳聚合成树、张开手掌散成星云、捏合抓取照片、移动手掌旋转视角 |
| 照片挂载 | 上传照片变成金框拍立得，环绕在树周围 |
| 场景定制 | 祝福语录、字体风格、粒子密度、雪花数量与速度 |
| 背景音乐 | 上传并循环播放，音量可调 |
| 移动端适配 | 触屏拖拽旋转、双指缩放、底部抽屉式面板 |

## 操作

| 输入 | 作用 |
| --- | --- |
| 左键拖拽 / 单指拖动 | 旋转视角 |
| 滚轮 / 双指捏合 | 缩放 |
| `H` | 隐藏全部界面（截图、录屏用） |
| `Space` / `Z` | 聚合（聚成树）/ 散开（变成星云） |
| `X` | 随机抓取一张照片放大 |
| 拒绝摄像头授权 | 不影响树的显示，鼠标键盘照常可用 |

## 本地运行

直接用浏览器打开 `index.html` 即可。若要用摄像头手势控制，浏览器要求安全上下文，
建议起一个本地服务器：

```bash
python -m http.server 8000
# 然后访问 http://localhost:8000
```

## 部署

仓库已按 GitHub Pages 配置好：`main` 分支根目录直接作为站点发布，无需构建步骤。
`index.html` 是唯一的页面文件。

## 文件

```
index.html    # 全部代码（HTML + CSS + JS + 着色器），约 67 KB
.nojekyll     # 关闭 Jekyll 处理，静态文件原样发布
```

## 来源与致谢

本页面不是原创，代码来自以下开源项目，此处为单文件版本的归档部署：

- 原作 **Grand Luxury Tree** — [Timo8848/gesture-Christmas_tree-3d_with_photo](https://github.com/Timo8848/gesture-Christmas_tree-3d_with_photo)
- 单文件提取与修复（v17.6.5，含移动端触控、照片 sRGB 校正） — [Hwescon/christmas-tree-v17.6](https://github.com/Hwescon/christmas-tree-v17.6)

技术栈：Three.js 0.160、MediaPipe Tasks Vision 0.10.3、原生 ES Modules。

## 本地化改动

与原版相比只改了一处：页面标题由调试用的 `Grand Luxury Tree v17.6.5 - UI Hints` 改为 `圣诞树 · Merry Christmas`。
其余代码与逻辑完全保持原样。

## 与 v17.7 的区别

GitHub 上另有标号更高的 `v17.7`，但它**不是** v17.6.5 的升级版，而是另一个作者的精简重写：
去掉了 Three.js 与光晕后处理，也不再支持照片上传、背景音乐和全屏。
若想功能完整，用本版本；若只想看粒子 + 手势的最小实现，可参考 v17.7。
