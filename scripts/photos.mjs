import { createHash } from 'node:crypto';
import { mkdir, mkdtemp, readFile, readdir, rename, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { art } from '../src/lib/art.js';
import { demoCollections } from '../src/lib/demo.js';

const root = fileURLToPath(new URL('../', import.meta.url));
const originals = join(root, 'private-photos');
const output = join(root, 'static/private');
const catalogs = join(root, 'src/lib/generated');
const manifest = join(catalogs, 'albums.json');
const formats = /\.(jpe?g|png|webp|avif)$/i;

async function readCatalog() {
  try { return JSON.parse(await readFile(manifest, 'utf8')); }
  catch (error) { if (error.code === 'ENOENT') return demoCollections; throw error; }
}

async function validate(albums) {
  const slugs = new Set();
  if (!albums.length) throw Error('The catalog must contain a collection.');
  for (const album of albums) {
    if (!/^[a-z0-9-]+$/.test(album.slug) || slugs.has(album.slug) || !album.items.length || !album.title) {
      throw Error('Invalid collection: ' + album.slug);
    }
    slugs.add(album.slug);
    if (!album.items.some(item => item.img === album.cover)) throw Error('Missing cover in ' + album.slug);
    for (const item of album.items) {
      const study = art.find(study => study.img === item.img);
      if (study && study.width === item.width && study.height === item.height) continue;
      if (!/^\/private\/[a-f0-9]{64}\.webp$/.test(item.img)) throw Error('Invalid image: ' + item.img);
      const meta = await sharp(join(root, 'static', item.img)).metadata();
      if (item.width !== meta.width || item.height !== meta.height) throw Error('Invalid dimensions: ' + item.img);
    }
  }
}

async function sync() {
  const directories = (await readdir(originals, { withFileTypes: true })).filter(entry => entry.isDirectory() && !entry.name.startsWith('.')).map(entry => entry.name).sort();
  const albums = [];
  await mkdir(output, { recursive: true });
  await mkdir(catalogs, { recursive: true });
  const temp = await mkdtemp(join(root, '.photos-sync-'));
  try {
    for (const slug of directories) {
      if (!/^[a-z0-9-]+$/.test(slug)) throw Error('Use lowercase letters, digits and hyphens for collection folders.');
      const folder = join(originals, slug);
      const files = (await readdir(folder, { withFileTypes: true })).filter(entry => entry.isFile() && formats.test(entry.name)).map(entry => entry.name).sort();
      if (!files.length) throw Error('Empty photo collection: ' + slug);
      const items = [];
      for (const filename of files) {
        const { data, info } = await sharp(join(folder, filename)).autoOrient()
          .resize({ width: 1440, height: 1800, fit: 'inside', withoutEnlargement: true })
          .webp({ quality: 84 }).toBuffer({ resolveWithObject: true });
        const hash = createHash('sha256').update(data).digest('hex');
        const asset = hash + '.webp';
        await writeFile(join(temp, asset), data);
        await rename(join(temp, asset), join(output, asset));
        items.push({ id: filename, img: '/private/' + asset, width: info.width, height: info.height,
          alt: filename.replace(formats, '').replace(/[-_]/g, ' ') });
      }
      const title = slug.replace(/-/g, ' ').replace(/^./, c => c.toUpperCase());
      albums.push({ slug, title, cover: items[0].img, items });
    }
    await validate(albums);
    await writeFile(join(temp, 'albums.json'), JSON.stringify(albums, null, 2) + '\n');
    await rename(join(temp, 'albums.json'), manifest);
    const keep = new Set(albums.flatMap(album => album.items.map(item => item.img)));
    for (const name of await readdir(output)) {
      if (/^[a-f0-9]{64}\.webp$/.test(name) && !keep.has('/private/' + name)) await rm(join(output, name));
    }
    console.log('Updated ' + albums.length + ' local collections.');
  } finally { await rm(temp, { recursive: true, force: true }); }
}

try {
  if (process.argv.includes('--check')) await validate(await readCatalog());
  else await sync();
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
