import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

/*========================================
Super 集成插件 - 仅用于开发环境
========================================
集成了以下功能：
- 错误捕获: 收集和上报运行时错误
- DOM 审查器: 调试时检查 DOM 结构
- 源码映射: 定位源码位置
========================================
*/
import { superPlugins } from '@ali/aone-super-plugins';

export default defineConfig({
  plugins: [
    superPlugins({
      framework: 'vite',
    }),
    react(),
  ],
  server: {
    host: '0.0.0.0',
    port: 3000,
    strictPort: true,
  },
  build: {
    outDir: 'build',
  },
});
