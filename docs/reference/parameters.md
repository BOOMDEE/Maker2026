# 参数参考

以下值来自当前 `src/main.cpp`：

| 参数 | 当前值 | 作用 |
| --- | ---: | --- |
| `freq` | 20000 | PWM 频率（Hz） |
| `resolution` | 8 | PWM 分辨率（bit） |
| `CRUISE_SPEED` | 240 | 空旷前进速度 |
| `BASE_SPEED` | 180 | 正常差速基速 |
| `MAX_SPEED` | 255 | 强转正向速度上限 |
| `REV_SPEED` | -255 | 强转反向速度 |
| `LIMIT_FRONT` | 7.0 cm | 前方极近阈值 |
| `LIMIT_SIDE` | 2.0 cm | 侧向极近阈值 |
| `pulseIn` 超时 | 15000 μs | 超时则返回 -1 |
| 前方转向 | 380 ms | 原地转向持续时间 |
| 转向后停车 | 40 ms | 稳定停车时间 |
| 侧向避让 | 150 ms | 侧向差速持续时间 |

修改这些值会直接改变实体车辆行为；请先阅读[安全测试](/guide/safety)。
