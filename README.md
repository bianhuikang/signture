# 动态签名验证系统

基于模式识别的手写签名身份验证应用程序，使用 React 18 + TypeScript + Tailwind CSS 构建。

## 功能特性

- 📝 **签名输入**：支持鼠标和触摸设备绘制签名
- 🧠 **模式识别**：模拟动态签名验证算法
- 📊 **实时反馈**：验证结果即时显示
- ⚙️ **参数配置**：可调节匹配阈值和验证模式
- 📋 **历史记录**：展示最近验证记录
- 🖥️ **高分屏支持**：Canvas 自动适配 Retina/高分屏，绘制清晰不模糊
- ⚡ **高性能绘图**：使用 requestAnimationFrame 优化，无卡顿现象

## 技术栈

- **React 18** - UI 框架
- **TypeScript** - 类型安全
- **Tailwind CSS** - 样式设计
- **Canvas API** - 签名绘制
- **Vite** - 构建工具

## 快速开始

### 环境要求

- Node.js 18+
- pnpm 8+

### 安装依赖

```bash
pnpm install
```

### 开发模式

```bash
pnpm dev
```

然后在浏览器中访问 `http://localhost:3000`

### 构建生产版本

```bash
pnpm build
```

构建后的文件将位于 `dist` 目录。

### 预览生产构建

```bash
pnpm preview
```

### 类型检查

```bash
pnpm typecheck
```

### 代码检查

```bash
pnpm lint
```

## 使用说明

1. **绘制签名**：在签名输入区域使用鼠标或触摸设备绘制您的签名
2. **清除签名**：点击"清除签名"按钮可重置画布
3. **验证签名**：点击"验证签名"按钮进行签名验证
4. **调整参数**：使用滑块调整匹配阈值，选择验证模式

## 项目结构

```
signature-verification-system/
├── src/
│   ├── components/          # React 组件
│   │   ├── Card.tsx         # 卡片容器组件
│   │   ├── FeaturePanel.tsx # 特征面板组件
│   │   ├── Footer.tsx       # 页脚组件
│   │   ├── Header.tsx       # 头部导航组件
│   │   ├── RecordList.tsx   # 验证记录列表组件
│   │   ├── SignatureCanvas.tsx  # 签名画布组件
│   │   ├── Toast.tsx        # 通知提示组件
│   │   └── VerificationResult.tsx  # 验证结果组件
│   ├── hooks/               # 自定义 Hooks
│   │   ├── useSignatureCanvas.ts   # 签名画布逻辑
│   │   ├── useToast.ts       # 通知管理
│   │   └── useVerification.ts  # 验证逻辑
│   ├── types/               # TypeScript 类型定义
│   │   └── index.ts
│   ├── App.tsx              # 主应用组件
│   ├── index.css            # 全局样式
│   ├── main.tsx             # 应用入口
│   └── vite-env.d.ts        # Vite 类型声明
├── index.html               # HTML 入口
├── package.json             # 项目依赖
├── tsconfig.json            # TypeScript 配置
├── tailwind.config.js       # Tailwind CSS 配置
├── postcss.config.js        # PostCSS 配置
├── vite.config.ts           # Vite 配置
└── README.md                # 项目说明
```

## 核心特性说明

### 1. 高性能绘图架构

- 使用 `requestAnimationFrame` 批量处理绘制操作，避免阻塞主线程
- 移动距离阈值过滤，减少不必要的渲染
- 使用 `desynchronized: true` 提示浏览器使用低延迟渲染

### 2. Retina/高分屏适配

```typescript
// 获取设备像素比
const dpr = window.devicePixelRatio || 1;

// 设置 Canvas 实际尺寸（按 DPR 缩放）
canvas.width = width * dpr;
canvas.height = height * dpr;

// 设置显示尺寸（CSS）
canvas.style.width = `${width}px`;
canvas.style.height = `${height}px`;

// 缩放上下文以匹配设备像素比
ctx.scale(dpr, dpr);
```

### 3. 类型安全

全项目使用 TypeScript，提供完整的类型定义：

- `SignatureFeatures` - 签名特征数据
- `VerificationResult` - 验证结果
- `VerificationMode` - 验证模式
- `Toast` - 通知消息

## 浏览器兼容性

- Chrome/Edge 88+
- Firefox 85+
- Safari 14+

## License

MIT
