# 快速开始

## 环境

项目使用 PlatformIO，目标环境来自 `platformio.ini`：

- 环境：`esp32devkitv1`
- 平台：`espressif32`
- 开发框架：Arduino
- 源文件：仅构建 `src/main.cpp`
- Flash：4 MB，`dio` 模式
- 串口：115200，启用 `esp32_exception_decoder`
- 声明依赖：`Adafruit BusIO`

推荐在 VS Code 安装 PlatformIO，或使用 PlatformIO CLI 在仓库根目录执行：

```bash
pio run -e esp32devkitv1
pio run -e esp32devkitv1 -t upload
pio device monitor -b 115200
```

## 首次运行

1. 按[硬件与接线](/guide/hardware)完成共地和信号线连接。
2. 先架空车体，确认四个轮子不会接触地面。
3. 编译并上传固件。
4. 打开 115200 波特率串口监视器。
5. 确认启动日志后，再在空旷区域低风险测试。

启动时程序会初始化 8 个 PWM 通道、3 路超声波输入输出，并停止电机 1 秒，随后打印启动信息。
