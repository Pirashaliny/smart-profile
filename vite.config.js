import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const rawBase = process.env.VITE_BASE || '/';
const base = rawBase.endsWith('/') ? rawBase : `${rawBase}/`;
const pathSegmentsToKeep = base.split('/').filter(Boolean).length;

const spa404Plugin = () => ({
  name: 'emit-spa-404',
  generateBundle() {
    this.emitFile({
      type: 'asset',
      fileName: '404.html',
      source: `<!doctype html>
<html>
<head>
  <meta charset="utf-8"/>
  <title>Smart Profile</title>
  <script>
    var pathSegmentsToKeep = ${pathSegmentsToKeep};
    var l = window.location;
    l.replace(
      l.protocol + '//' + l.hostname + (l.port ? ':' + l.port : '') +
      l.pathname.split('/').slice(0, 1 + pathSegmentsToKeep).join('/') + '/?/' +
      l.pathname.slice(1).split('/').slice(pathSegmentsToKeep).join('/').replace(/&/g, '~and~') +
      (l.search ? '&' + l.search.slice(1).replace(/&/g, '~and~') : '') +
      l.hash
    );
  </script>
</head>
<body></body>
</html>
`,
    });
  },
});

export default defineConfig({
  base,
  plugins: [react(), spa404Plugin()],
});
