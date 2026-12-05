import { siCodechef, siCplusplus, siExpress, siGithub, siJavascript, siLeetcode, siMongodb, siNodedotjs, siReact, siRedis } from 'simple-icons';

const icons = {
  github: siGithub, leetcode: siLeetcode, codechef: siCodechef, react: siReact,
  nodejs: siNodedotjs, express: siExpress, mongodb: siMongodb, redis: siRedis,
  javascript: siJavascript, cplusplus: siCplusplus,
  linkedin: { path: 'M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.61 0 4.27 2.37 4.27 5.46zM5.32 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14zM7.1 20.45H3.54V9H7.1zM22.23 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.72V1.72C24 .77 23.21 0 22.23 0z' },
};

export function brandSprite() {
  const fileName = 'images/brands.svg';
  const symbols = Object.entries(icons).map(([id, icon]) =>
    '<symbol id="'+id+'" viewBox="0 0 24 24"><path d="'+icon.path+'"/></symbol>'
  );
  const source = '<svg xmlns="http://www.w3.org/2000/svg">'+symbols.join('')+'</svg>';
  return {
    name: 'portfolio-brand-icons',
    configureServer(server) {
      server.middlewares.use('/'+fileName, (_req, res) => {
        res.setHeader('Content-Type', 'image/svg+xml');
        res.end(source);
      });
    },
    generateBundle() {
      this.emitFile({ type: 'asset', fileName, source });
    },
  };
}
