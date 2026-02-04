# 动态签名验证系统

基于模式识别的手写签名身份验证应用程序，实现自动化识别与真伪鉴别功能。

## 功能特性

- 📝 **签名输入**：支持鼠标和触摸设备绘制签名
- 🧠 **模式识别**：模拟动态签名验证算法
- 📊 **实时反馈**：验证结果即时显示
- ⚙️ **参数配置**：可调节匹配阈值和验证模式
- 🎨 **高分屏适配**：完美支持 Retina/高分屏，无模糊问题

## 技术栈

- **React 18** - 前端框架
- **TypeScript** - 类型安全
- **Vite** - 构建工具
- **Tailwind CSS 3** - 样式框架
- **Canvas API** - 签名绘制

## 高性能特性

- 🔄 **高性能绘图架构**：使用 requestAnimationFrame 渲染循环，绘图操作批处理
- 🖥️ **Retina 屏幕适配**：自动检测 devicePixelRatio 并缩放 Canvas
- ⚡ **触摸/鼠标事件统一处理**：流畅支持两种输入设备

## 快速开始

### 安装依赖

使用 pnpm 安装依赖：

```bash
pnpm install
```

### 开发环境运行

```bash
pnpm dev
```

### 构建生产版本

```bash
pnpm build
```

### 预览生产版本

```bash
pnpm preview
```

## 项目结构

```
signture-doubao/
├── src/
│   ├── components/
│   │   ├── Button.tsx           # 按钮组件
│   │   ├── Card.tsx             # 卡片容器组件
│   │   ├── Footer.tsx           # 页脚组件
│   │   ├── Header.tsx           # 页头组件
│   │   ├── SignatureCanvas.tsx  # 签名画布组件
│   │   ├── Toast.tsx            # Toast 消息组件
│   │   ├── VerificationParams.tsx # 验证参数组件
│   │   └── VerificationResult.tsx # 验证结果组件
│   ├── contexts/
│   │   └── ToastContext.tsx     # Toast 上下文管理
│   ├── hooks/
│   │   └── useSignatureCanvas.ts # 签名画布 Hook
│   ├── App.tsx                  # 主应用组件
│   ├── main.tsx                 # 应用入口
│   └── index.css                # 全局样式
├── index.html                   # HTML 模板
├── package.json                 # 项目配置
├── tsconfig.json                # TypeScript 配置
├── tailwind.config.js           # Tailwind 配置
└── vite.config.ts               # Vite 配置
```

## 使用说明

1. **绘制签名**：在签名输入区域使用鼠标或触摸设备绘制您的签名
2. **清除签名**：点击"清除签名"按钮可重置画布
3. **验证签名**：点击"验证签名"按钮进行签名验证
4. **调整参数**：使用滑块调整匹配阈值，选择验证模式

## 核心实现

### Retina 屏幕适配

在 `useSignatureCanvas.ts` 中实现了高分屏适配：

```typescript
const dpr = window.devicePixelRatio || 1;
canvas.width = rect.width * dpr;
canvas.height = rect.height * dpr;
ctx.scale(dpr, dpr);
```

### 高性能绘图

使用 requestAnimationFrame 批处理绘图操作：

```typescript
const batchDraw = () => {
  if (pendingStrokes.length === 0) return;
  // 批处理所有待绘制的线条
  requestAnimationFrame(batchDraw);
};
```

## 浏览器兼容性

- Chrome/Edge 80+
- Firefox 75+
- Safari 13+

## License

MIT
