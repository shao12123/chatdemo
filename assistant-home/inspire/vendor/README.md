# 分类栏玻璃透镜

`category-glass.js` 使用 [Liquid Glass UI Tabs](https://liquidglass.onemorethink.dev/docs/tabs) 的 [MIT 源码](https://liquidglass.onemorethink.dev/r/tabs.json)，许可见 `liquid-glass.LICENSE.txt`。

本地构建使用注册表中的 `engine.ts`、`dom-snapshot.ts` 和 `glass-lens.tsx`。保留原 WebGL2 渲染器和弹簧动画，将 React 组件的挂载逻辑改为 `attach(canvas)`，返回 `sync(slide)` 和 `dispose()`。选项选择器改为 `.mai-chip-btn`，横向溢出时允许原生滚动。使用 esbuild 0.28.2 打包为 ES2020 IIFE，导出名为 `CategoryGlass`。运行时不依赖 React 或外部 CDN。

透镜测量时从选中底板读取 CSS 描边颜色、透明度和宽度，分别传入 WebGL 的 `border`、`borderAlpha` 和 `borderWidth`，让描边随透镜轮廓移动。
