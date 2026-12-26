# Car Window Parkour

车窗跑酷 · 纯代码高密度微体素（Teardown 风格）Three.js 场景，第 01 段：郊区高速。

**在线预览：** https://luaproxy1993.github.io/car-window-parkour/

## 开发

```bash
npm install
./dev            # 本地开发服务器
npm run build    # 生产构建，输出到 dist/
./dev gate       # 验收门：TypeScript 检查、Vite 构建、资产登记、无头 Chrome WebGL2 冒烟测试
```

## 技术

- Three.js + Vite + TypeScript
- 贪心网格合并（Greedy Meshing）微体素 + 四角顶点 AO + 太阳光影 + 动态模糊
- 零外部模型与贴图依赖，所有资产由代码生成
