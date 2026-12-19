---
title: "Mobox兼容层"
published: 2026-07-08
description: "本文介绍 Mobox 兼容层：它专为在 Android 手机上运行 Windows 程序而设计，内置 Box64、Wine、VirGL/DXVK 等转译组件，把 Windows 指令与 DirectX 调用转换到 ARM 和 OpenGL/Vulkan 环境。文章说明安装基本按官方步骤即可，并提醒初次使用 X11 可能卡顿、手机存储挂载在 Z:/home/storage/shared，还可通过安装 Wine Mono、绑定 CPU 核心、切换 VirGL 版本和调整环境变量来优化兼容性。适合想在安卓手机上体验 Windows 游戏或软件的读者参考。"
tags: ["Android", "Linux", "兼容"]
category: "兼容性"
draft: false
---

开箱Mobox兼容层，专为在Android上运行Windows程序

## 1. Mobox介绍

工作原理：

内置了

- Box64（amd64→arm64，CPU指令集）

- Wine（Windows可执行程序→Linux可执行程序）

- 各类转译[VirGL，DXVK等]（Windows DirectX→OpenGL，Vulkan）

- InputBridge Addons（e，作用不大）

---

## 2. 安装

按照官方的说法就行了，简单到爆

---

## 3. 注意事项

1. 一开始 x11 会有点卡，但没关系，放下，几天不动就会好。

1. 手机存储的目录被挂载在了 `Z:/home/storage/shared`

    [![](https://s41.ax1x.com/2026/07/08/pmDRfHg.jpg)](https://imgchr.com/i/pmDRfHg)
  

1. 可以进行的一些优化

- 安装一些加强兼容层，例如wine mono

        [![](https://s41.ax1x.com/2026/07/08/pmDRI4s.jpg)](https://imgchr.com/i/pmDRI4s)
      

- 个性化调整设置，例如绑定CPU核心，切换VirGL版本，更改环境变量等

        [![](https://s41.ax1x.com/2026/07/08/pmDRbvV.jpg)](https://imgchr.com/i/pmDRbvV)

        [![](https://s41.ax1x.com/2026/07/08/pmDRLuT.jpg)](https://imgchr.com/i/pmDRLuT)
      

最后就可以在手机上开玩Windows游戏/Windows软件了

[![](https://s41.ax1x.com/2026/07/08/pmDRxUJ.jpg)](https://imgchr.com/i/pmDRxUJ)

[![](https://s41.ax1x.com/2026/07/08/pmDW981.jpg)](https://imgchr.com/i/pmDW981)

  

  

---

**打破生态壁垒，在安卓手机上畅玩Windows游戏吧！**
