---
layout: home
hero:
  name: Maker2026
  text: 应急物资速递系统
  tagline: 基于 ESP32 的四驱避障小车，为 2026 STEM 展评准备
  actions:
    - theme: brand
      text: 快速开始
      link: /guide/quick-start
    - theme: alt
      text: 查看硬件接线
      link: /guide/hardware
    - theme: alt
      text: GitHub 仓库
      link: https://github.com/BOOMDEE/Maker2026
features:
  - title: 四驱 PWM 动力
    details: 使用 ESP32 的 8 路 LEDC PWM 通道分别控制四个电机的正反转。
  - title: 三路超声波感知
    details: 前、左、右三路测距参与空旷行驶、前方急转和侧向避让。
  - title: 面向赛道的控制逻辑
    details: 以 1.2 m 模拟赛道、15° 斜坡和 200 g 物资承载目标为设计背景。
---

## 项目是什么

Maker2026 是一个 ESP32 Arduino/PlatformIO 项目，目标是在 1.2 m 模拟赛道中承载 200 g 物资（README 中以鸡蛋为例），通过 15° 斜坡并完成多路避障。当前主程序的自动控制基于三路超声波距离：空旷时前进，前方距离不大于 7 cm 时原地转向，侧向距离不大于 2 cm 时执行强力避让，其余时间根据左右距离差速修正。

## 直达入口

- [安装并上传](/guide/quick-start)：准备 PlatformIO、编译、上传和串口监视。
- [硬件与接线](/guide/hardware)：电机、超声波和 README 中记录的巡线引脚。
- [控制逻辑](/guide/control)：对应 `src/main.cpp` 的状态判断和动作。
- [开发与调试](/guide/development)：如何从单轮控制逐步验证。

::: warning 以源码为准
README 记录了三路巡线数字输入（GPIO 34、21、35），但当前 `src/main.cpp` 没有读取这些引脚；现行自动控制只使用三路超声波和四驱电机。不要将巡线功能视为当前固件已实现的功能。
:::
