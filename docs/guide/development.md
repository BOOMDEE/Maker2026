# 开发与调试

## 修改入口

- `platformio.ini`：PlatformIO 环境、串口速度、构建过滤和依赖。
- `src/main.cpp`：引脚定义、PWM 初始化、测距、电机控制与主循环。
- `README.md`：项目目标和硬件接线参考。

当前构建过滤明确包含 `main.cpp`，并排除 `main-beta.cpp`（若未来添加该文件，它不会自动参与构建）。

## 建议调试顺序

1. 仅调用 `drive4WD(0, 0)`，确认上电不自启。
2. 架空后验证每侧正转、反转和轮组方向。
3. 单独打印三路 `getDistance` 结果，确认超时能返回 `-1`。
4. 在低速参数下验证空旷前进和侧向差速。
5. 最后验证前方 7 cm 原地转向与侧向 2 cm 避让。

源码使用 `Serial.begin(115200)`，前方急转和侧向避让分支会输出中文日志；可以据此确认进入了哪个控制分支。

## 构建文档站

```bash
cd docs
npm ci
npm run docs:build
```

文档站是独立的 VitePress 项目，不会改变根目录 PlatformIO 的应用构建配置。
