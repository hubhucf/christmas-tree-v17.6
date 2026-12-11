# 手势控制 3D 粒子圣诞树

在线体验：https://hubhucf.github.io/christmas-tree-v17.6/

用摄像头隔空控制一棵 1500 颗装饰物 + 2000 粒金尘 + 1000 片雪花组成的圣诞树，挥挥手它就炸成星云，握拳又聚回树形。

## 玩法

| 手势 | 效果 |
|---|---|
| ✊ 握拳 | 粒子聚合成圣诞树 |
| 🖐️ 张开手掌 | 炸裂成星云，左右移动手掌可转动视角 |
| 🤏 捏合手指 | 随机抓一张照片放大到眼前 |

没有摄像头也能玩：拖拽旋转、滚轮缩放，`T` 聚成树、`S` 散开、`H` 隐藏界面、`D` 看手势调试数值。

底部工具栏从左到右：

- **应用文字** —— 改顶部那句祝福语
- **上传照片** —— 把你的照片挂到树上
- **音乐开 / 音乐关** —— 背景音乐（浏览器实时合成，不需要音频文件）
- **回到圣诞树** —— 从散开状态收回树形
- **保存图片** —— 导出一张高清截图

## 关于网络

Three.js 已经放进 `vendor/`，树本身不依赖任何外网，断网也能正常显示。

只有手势识别需要联网：MediaPipe 的手势模型（约 18 MB）从 `cdn.jsdelivr.net` 和 `storage.googleapis.com` 下载并缓存在浏览器里。国内网络访问这两个域名可能不通，那就只有手势不可用，树和按钮照常工作。

## 目录

```
index.html          页面骨架 + importmap
css/style.css       深蓝夜景 + 底部胶囊工具栏
js/                 12 个 ES 模块
  config.js         参数与质量档位
  scene.js          渲染器、相机、Bloom
  tree.js           树的粒子生成
  particle.js       粒子系统的位置插值
  snow.js           雪花
  photos.js         照片纹理与上传
  gestures.js       MediaPipe 手势识别
  ui.js             界面、快捷键、背景音乐
  capture.js        导出 PNG
  demo.js           ?demo=1 自动演示
  main.js           启动顺序
  utils.js          小工具
vendor/three.module.js   Three.js r160（本地化）
```

## 来源

内核来自 [Timo8848/gesture-Christmas_tree-3d_with_photo](https://github.com/Timo8848/gesture-Christmas_tree-3d_with_photo)（MIT）。本仓库把它做成了中文界面、底部工具栏，并补上背景音乐与「应用文字」「回到圣诞树」，同时把 Three.js 本地化以避免 CDN 不可达时白屏。
