# Chrome新标签页扩展技术架构文档

## 1. 架构设计

```mermaid
graph TD
    A[Chrome Browser] --> B[Chrome Extension Manifest]
    B --> C[New Tab Override]
    C --> D[React App]
    D --> E[Tailwind CSS]
    D --> F[Extension APIs]

    subgraph "Extension Layer"
        B
        C
    end

    subgraph "Frontend Layer"
        D
        E
    end

    subgraph "Browser APIs"
        F
    end
```

## 2. 技术描述

- Frontend: React@18 + TailwindCSS@3 + Vite
- Initialization Tool: vite-init
- Build Tool: Chrome Extension Manifest V3
- Package Manager: npm/yarn

## 3. 项目结构

```
chrome-newtab-extension/
├── public/
│   ├── icons/
│   │   ├── icon16.png
│   │   ├── icon48.png
│   │   └── icon128.png
│   └── manifest.json
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── SearchBar.jsx
│   │   ├── QuickLinks.jsx
│   │   └── Footer.jsx
│   ├── pages/
│   │   └── NewTab.jsx
│   ├── styles/
│   │   └── index.css
│   ├── utils/
│   │   ├── storage.js
│   │   └── api.js
│   ├── App.jsx
│   └── main.jsx
├── dist/
├── vite.config.js
├── tailwind.config.js
└── package.json
```

## 4. Manifest配置

### manifest.json (V3)
```json
{
  "manifest_version": 3,
  "name": "自定义新标签页",
  "version": "1.0.0",
  "description": "使用React和Tailwind CSS构建的个性化新标签页",
  "permissions": [
    "storage",
    "bookmarks"
  ],
  "chrome_url_overrides": {
    "newtab": "index.html"
  },
  "icons": {
    "16": "icons/icon16.png",
    "48": "icons/icon48.png",
    "128": "icons/icon128.png"
  },
  "action": {
    "default_popup": "popup.html",
    "default_icon": {
      "16": "icons/icon16.png",
      "48": "icons/icon48.png",
      "128": "icons/icon128.png"
    }
  }
}
```

## 5. 构建配置

### vite.config.js
```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'path'

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        popup: resolve(__dirname, 'popup.html')
      },
      output: {
        dir: 'dist',
        entryFileNames: '[name].js',
        chunkFileNames: '[name].js',
        assetFileNames: '[name].[ext]'
      }
    },
    outDir: 'dist',
    emptyOutDir: true
  },
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src')
    }
  }
})
```

### tailwind.config.js
```javascript
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eff6ff',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
        }
      }
    },
  },
  plugins: [],
}
```

## 6. 核心组件结构

### NewTab.jsx (主页面)
- 背景图片/颜色设置
- 搜索栏组件
- 快捷链接网格
- 时钟/日期显示
- 设置面板

### 存储方案
使用Chrome Storage API进行数据持久化：
- `chrome.storage.local` - 本地设置和数据
- `chrome.storage.sync` - 跨设备同步数据

### 开发脚本
```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview",
    "build:watch": "vite build --watch"
  }
}
```

## 7. 扩展安装流程

1. 运行 `npm run build` 构建项目
2. 打开 Chrome 浏览器，进入 `chrome://extensions/`
3. 开启开发者模式
4. 点击"加载已解压的扩展程序"
5. 选择项目的 `dist` 文件夹

## 8. 开发注意事项

- 使用 Manifest V3 规范
- 确保所有资源路径正确
- 处理跨域请求限制
- 优化扩展包大小
- 遵循 Chrome Web Store 政策