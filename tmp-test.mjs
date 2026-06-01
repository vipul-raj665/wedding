import { createRouterCodeSplitterPlugin } from './node_modules/@tanstack/router-plugin/dist/esm/core/router-code-splitter-plugin.js';
const plugin = createRouterCodeSplitterPlugin({ codeSplittingOptions: { addHmr: false } });
console.log('plugin length', plugin.length);
for (const p of plugin) {
  console.log('plugin', p.name, p.enforce, typeof p.vite?.configResolved);
}
const p = plugin.find((p) => p.name === 'tanstack-router:code-splitter:compile-reference-file');
if (p && p.vite && typeof p.vite.configResolved === 'function') {
  await p.vite.configResolved({ root: process.cwd(), plugins: [], command: 'serve', mode: 'development' });
  console.log('configResolved done');
}
