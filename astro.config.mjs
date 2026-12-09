import { defineConfig } from 'astro/config';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

// 部署地址：如果仓库叫 <用户名>.github.io，site 填 https://<用户名>.github.io，base 留 '/'
// 如果仓库叫 zephyrgan（项目页），base 改成 '/zephyrgan'
export default defineConfig({
  site: 'https://keithblackmore.github.io',
  base: '/',
  markdown: {
    remarkPlugins: [remarkMath],
    rehypePlugins: [rehypeKatex],
  },
});
