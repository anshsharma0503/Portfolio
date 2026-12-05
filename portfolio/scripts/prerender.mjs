import { access, mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { createServer } from 'vite';
import { projects, projectPath } from '../src/data/projects.js';
import { profile } from '../src/data/profile.js';
import { metadata, person } from '../src/data/metadata.js';

const paths = ['/', ...projects.map(projectPath)];
const escape = value => String(value).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
function head(path) {
  const m = metadata(path);
  const fields = [
    ['name','description',m.description], ['name','robots',m.index ? 'index,follow' : 'noindex,follow'],
    ['property','og:site_name','Ansh Sharma'], ['property','og:type',m.type], ['property','og:title',m.title],
    ['property','og:description',m.description], ['property','og:image',m.image], ['property','og:image:alt','Ansh Sharma, software engineer and full-stack developer'],
    ['property','og:image:width','1200'], ['property','og:image:height','630'], ['name','twitter:card','summary_large_image'],
    ['name','twitter:title',m.title], ['name','twitter:description',m.description], ['name','twitter:image',m.image],
  ];
  if (m.canonical) fields.push(['property','og:url',m.canonical]);
  return [
    '<title>'+escape(m.title)+'</title>',
    ...fields.map(([a,k,v])=>'<meta '+a+'="'+k+'" content="'+escape(v)+'">'),
    m.canonical ? '<link rel="canonical" href="'+escape(m.canonical)+'">' : '',
    '<script type="application/ld+json">'+JSON.stringify(person).replaceAll('<','\\u003c')+'</script>',
  ].join('\n');
}

const required = [profile.links.resume, '/images/ansh-160.webp', '/images/ansh-320.webp', '/images/ansh-400.webp', '/images/social-preview.jpg', '/images/brands.svg', '/favicon.svg'];
for (const p of projects) {
  for (const slide of p.screenshots) {
    for (const image of [slide, slide.preview].filter(Boolean)) {
      if (!image.alt?.trim() || !(image.width > 0 && image.height > 0)) throw Error('Missing screenshot description or dimensions for '+p.name);
      required.push(image.src);
      if (image.srcSet) for (const item of image.srcSet.split(',')) required.push(item.trim().split(/\s+/)[0]);
    }
  }
}
for (const file of required) {
  if (!file.startsWith('/') || file.includes('..')) throw Error('Expected a local public asset path: '+file);
  await access(resolve('dist', '.'+file));
}
const template = await readFile('dist/index.html','utf8');
const server = await createServer({
  server: { middlewareMode: true, hmr: false, ws: false },
  optimizeDeps: { noDiscovery: true, include: [] },
  appType: 'custom',
});
try {
  const { render } = await server.ssrLoadModule('/src/entry-server.jsx');
  await mkdir('dist/projects',{ recursive: true });
  for (const path of [...paths, '/404']) {
    const html = template.replace(/<!--page-head-start-->[\s\S]*?<!--page-head-end-->/, () => head(path))
      .replace('<div id="root"></div>', () => '<div id="root" data-page="'+escape(path)+'">'+render(path)+'</div>');
    await writeFile('dist'+(path === '/' ? '/index' : path)+'.html', html);
  }
  if (profile.links.portfolio) {
    const urls = paths.map(p => '<url><loc>'+escape(metadata(p).canonical)+'</loc></url>');
    await writeFile('dist/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+urls.join('')+'</urlset>');
    await writeFile('dist/robots.txt','User-agent: *\nAllow: /\nSitemap: '+new URL('/sitemap.xml', profile.links.portfolio).href+'\n');
  }
  console.log('Prerendered homepage, three case studies and 404 page. Verified public assets.');
} finally {
  await server.close();
}
