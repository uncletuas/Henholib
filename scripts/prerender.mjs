/**
 * Bake every company page into real HTML: the words, not only the metadata.
 *
 * The site is a client-rendered SPA. Until December 2026 this script wrote one HTML file
 * per route with the right <title>, description, canonical and JSON-LD, and an empty
 * <div id="root"> where the page should be. Google renders JavaScript eventually, on its
 * own schedule; every other crawler, every social scraper and every AI search engine
 * reads the HTML it is given, and was given nothing. A WebFetch of /services returned
 * its title and not one word of the page. A page with no words ranks for nothing.
 *
 * So this now opens each route in a real browser, lets React render it, scrolls to the
 * bottom so every scroll-reveal block has played and sits at full opacity, and saves the
 * finished document. The SPA still boots over it exactly as before (`createRoot` replaces
 * the container), so a visitor sees the same site; a crawler now sees the same page a
 * visitor does.
 *
 * It drives the Chrome already installed on this machine through playwright-core, so no
 * browser is downloaded. Set CHROME_PATH to use another Chromium. If no browser can be
 * launched the build FAILS rather than quietly shipping empty pages again; set
 * SNAPSHOT=0 to fall back deliberately to metadata only.
 *
 * Output: dist/pages/<route>.html (e.g. dist/pages/about.html,
 * dist/pages/services/game-development.html). nginx serves the company routes from
 * those files and falls back to dist/index.html; the site root "/" belongs to the
 * Loopital app and is never served from here.
 */
import { build } from 'esbuild';
import { createServer } from 'node:http';
import { mkdtemp, readFile, writeFile, mkdir, rm, stat } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname, extname, normalize } from 'node:path';
import { pathToFileURL } from 'node:url';

const DIST = 'dist';
const PAGES = join(DIST, 'pages');
const SITE = 'https://loopital.com';
const OG_IMAGE = `${SITE}/og-image.png`;
const SNAPSHOT = process.env.SNAPSHOT !== '0';

/**
 * Load the real route table rather than a copy of it.
 *
 * seo-pages.ts is TypeScript and imports sibling config modules, so it is bundled to a
 * temporary ESM file first. Importing the actual source is what stops this script
 * drifting out of step with the site.
 */
async function loadRoutes() {
  const dir = await mkdtemp(join(tmpdir(), 'loopital-seo-'));
  const out = join(dir, 'seo.mjs');
  await build({
    entryPoints: ['src/app/config/seo-pages.ts'],
    bundle: true,
    format: 'esm',
    platform: 'node',
    outfile: out,
    logLevel: 'silent',
    // Vite's `import.meta.env` does not exist under Node. The config modules only read
    // it for the API base, which metadata never touches.
    define: { 'import.meta.env': '{}' },
    loader: { '.png': 'text', '.jpg': 'text', '.svg': 'text' },
  });
  const mod = await import(pathToFileURL(out).href);
  await rm(dir, { recursive: true, force: true });
  return mod.pageSeo;
}

const esc = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

/** Replace a tag if the document already has it, otherwise add it before </head>. */
function setTag(html, matcher, tag) {
  return matcher.test(html) ? html.replace(matcher, tag) : html.replace('</head>', `    ${tag}\n  </head>`);
}

/**
 * Write the route's metadata into a document.
 *
 * Run on the snapshot too, not only on the bare template: `Seo.tsx` sets the same tags
 * from an effect, but this is the copy a crawler reads, so it is made certain here
 * rather than trusted to have run.
 */
function applyMeta(template, path, seo, { withJsonLd }) {
  const title = /loopital/i.test(seo.title) ? seo.title : `${seo.title} | Loopital`;
  const url = `${SITE}${path === '/' ? '/' : path.replace(/\/$/, '')}`;
  const image = seo.image ? (seo.image.startsWith('http') ? seo.image : `${SITE}${seo.image}`) : OG_IMAGE;

  let html = template;
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`);
  html = setTag(html, /<meta\s+name="description"[^>]*>/, `<meta name="description" content="${esc(seo.description)}" />`);
  const robots = `${seo.noindex ? 'noindex' : 'index'}, ${seo.nofollow ? 'nofollow' : 'follow'}`;
  html = setTag(html, /<meta\s+name="robots"[^>]*>/, `<meta name="robots" content="${robots}" />`);
  html = setTag(html, /<link\s+rel="canonical"[^>]*>/, `<link rel="canonical" href="${url}" />`);

  html = setTag(html, /<meta\s+property="og:title"[^>]*>/, `<meta property="og:title" content="${esc(title)}" />`);
  html = setTag(html, /<meta\s+property="og:description"[^>]*>/, `<meta property="og:description" content="${esc(seo.description)}" />`);
  html = setTag(html, /<meta\s+property="og:url"[^>]*>/, `<meta property="og:url" content="${url}" />`);
  html = setTag(html, /<meta\s+property="og:image"[^>]*>/, `<meta property="og:image" content="${image}" />`);
  html = setTag(html, /<meta\s+property="og:type"[^>]*>/, `<meta property="og:type" content="${seo.type ?? 'website'}" />`);

  html = setTag(html, /<meta\s+name="twitter:title"[^>]*>/, `<meta name="twitter:title" content="${esc(title)}" />`);
  html = setTag(html, /<meta\s+name="twitter:description"[^>]*>/, `<meta name="twitter:description" content="${esc(seo.description)}" />`);
  html = setTag(html, /<meta\s+name="twitter:image"[^>]*>/, `<meta name="twitter:image" content="${image}" />`);

  // Per-route JSON-LD. On a snapshot `Seo.tsx` has already written it (marked
  // data-seo-jsonld), so it is only added here to the metadata-only fallback.
  if (withJsonLd && seo.jsonLd) {
    const blocks = Array.isArray(seo.jsonLd) ? seo.jsonLd : [seo.jsonLd];
    const scripts = blocks.map((b) => `    <script type="application/ld+json">${JSON.stringify(b)}</script>`).join('\n');
    html = html.replace('</head>', `${scripts}\n  </head>`);
  }
  return html;
}

/* ------------------------------- the snapshot ------------------------------- */

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.mjs': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
};

/** Serve dist/ the way nginx does: a real file if there is one, otherwise the SPA shell. */
function serveDist() {
  const server = createServer(async (req, res) => {
    const path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    // The hub API is not part of a static snapshot. Answer at once so nothing hangs.
    if (path.startsWith('/hub/') || path.startsWith('/api/')) {
      res.writeHead(404, { 'content-type': 'application/json' }).end('{}');
      return;
    }
    const file = normalize(join(DIST, path));
    let target = join(DIST, 'index.html');
    // A real file is served as itself. Anything else is a route, including one with a
    // dot in it such as /tuamene.bestgod, except under the asset folders, where a
    // missing file is a genuine 404.
    if (file.startsWith(normalize(DIST)) && extname(file)) {
      const found = await stat(file).then((s) => s.isFile(), () => false);
      if (found) target = file;
      else if (/^\/(assets|media|onboarding)\//.test(path)) {
        res.writeHead(404).end();
        return;
      }
    }
    res.writeHead(200, { 'content-type': TYPES[extname(target)] ?? 'application/octet-stream' });
    res.end(await readFile(target));
  });
  return new Promise((resolve) => server.listen(0, '127.0.0.1', () => resolve(server)));
}

async function launchBrowser() {
  const { chromium } = await import('playwright-core');
  const tries = process.env.CHROME_PATH
    ? [{ executablePath: process.env.CHROME_PATH }]
    : [{ channel: 'chrome' }, { channel: 'msedge' }];
  for (const opts of tries) {
    try {
      return await chromium.launch({ ...opts, headless: true });
    } catch {
      /* try the next one */
    }
  }
  throw new Error('no Chrome or Edge to snapshot with. Set CHROME_PATH, or SNAPSHOT=0 to write metadata only.');
}

/** Render one route and return the finished document. */
async function snapshot(page, origin, path, seo) {
  await page.goto(`${origin}${path}`, { waitUntil: 'domcontentloaded' });
  // React has rendered when the root has content and Seo.tsx has set the title.
  await page.waitForFunction(() => document.getElementById('root')?.children.length > 0, null, { timeout: 15000 });
  await page.waitForFunction(() => document.querySelector('link[rel="canonical"]')?.href !== 'https://loopital.com/', null, { timeout: 15000 }).catch(() => {});

  // Walk down the page so every scroll-reveal block enters the viewport once, then give
  // the last of them time to finish fading in.
  await page.evaluate(async () => {
    const step = Math.max(400, Math.floor(window.innerHeight * 0.6));
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 90));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(1600);

  let html = await page.evaluate(() => {
    // The map is a canvas drawn at runtime: its pixels are not content, and a sized
    // canvas in the snapshot would only flash an empty box before React redraws it.
    document.querySelectorAll('canvas').forEach((c) => c.removeAttribute('width'));
    // Belt and braces for a reveal block that never entered view: a crawler should
    // never be handed text styled invisible.
    document.querySelectorAll('#root [style*="opacity: 0"]').forEach((el) => {
      el.style.opacity = '';
      el.style.transform = '';
    });
    return '<!DOCTYPE html>\n' + document.documentElement.outerHTML;
  });
  html = applyMeta(html, path, seo, { withJsonLd: false });

  const words = (await page.evaluate(() => document.getElementById('root').innerText)).split(/\s+/).filter(Boolean).length;
  return { html, words };
}

async function main() {
  if (!existsSync(join(DIST, 'index.html'))) {
    console.error('prerender: dist/index.html is missing. Run the build first.');
    process.exit(1);
  }
  const template = await readFile(join(DIST, 'index.html'), 'utf8');
  const pageSeo = await loadRoutes();
  const routes = Object.entries(pageSeo).filter(([path]) => path !== '/'); // "/" is the app's

  await rm(PAGES, { recursive: true, force: true });
  await mkdir(PAGES, { recursive: true });

  const write = async (path, html) => {
    const file = join(PAGES, `${path.replace(/^\//, '')}.html`);
    await mkdir(dirname(file), { recursive: true });
    await writeFile(file, html, 'utf8');
  };

  if (!SNAPSHOT) {
    for (const [path, seo] of routes) await write(path, applyMeta(template, path, seo, { withJsonLd: true }));
    console.log(`prerender: SNAPSHOT=0, ${routes.length} metadata-only route file(s) written to ${PAGES}/.`);
    return;
  }

  const server = await serveDist();
  const origin = `http://127.0.0.1:${server.address().port}`;
  const browser = await launchBrowser();
  try {
    const context = await browser.newContext({ viewport: { width: 1280, height: 900 }, reducedMotion: 'no-preference' });
    const page = await context.newPage();
    for (const [path, seo] of routes) {
      const { html, words } = await snapshot(page, origin, path, seo);
      // A public page that renders almost nothing is the bug this script exists to
      // prevent, so it stops the build rather than shipping it.
      if (!seo.noindex && words < 80) throw new Error(`${path} rendered only ${words} words`);
      await write(path, html);
      console.log(`  ${path.padEnd(42)} ${String(words).padStart(5)} words`);
    }
  } finally {
    await browser.close();
    server.close();
  }
  console.log(`prerender: ${routes.length} route(s) snapshotted to ${PAGES}/.`);
}

main().catch((err) => {
  console.error('prerender failed:', err.message ?? err);
  process.exit(1);
});
