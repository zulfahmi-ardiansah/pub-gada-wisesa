import test from 'node:test';
import assert from 'node:assert/strict';
import { access, mkdtemp, readFile, writeFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { annotate, decodePng, encodePng, preview, run } from './annotate.mjs';

test('renders a native-size copy with visible target and badge, leaving source untouched', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'gada-viz-annotate-'));
  try {
    const source = join(dir, 'source.png');
    const output = join(dir, 'out.png');
    const config = join(dir, 'marks.json');
    const original = encodePng({ width: 100, height: 80, pixels: Buffer.alloc(100 * 80 * 4, 255) });
    await writeFile(source, original);
    await writeFile(config, JSON.stringify({ source: 'source.png', output: 'out.png', marks: [
      { number: 1, target: { x: 30, y: 30, width: 30, height: 20 }, badge: { x: 27, y: 27 } }
    ] }));
    const result = await run(config);
    const image = decodePng(await readFile(output));
    assert.deepEqual([result.width, result.height], [100, 80]);
    assert.equal(image.pixels[0], 255);
    assert.notDeepEqual(image.pixels.subarray((30 * 100 + 30) * 4, (30 * 100 + 30) * 4 + 3), Buffer.from([255, 255, 255]));
    assert.deepEqual(image.pixels.subarray((38 * 100 + 62) * 4, (38 * 100 + 62) * 4 + 3), Buffer.from([0, 119, 204]));
    assert.deepEqual(image.pixels.subarray((27 * 100 + 27) * 4, (27 * 100 + 27) * 4 + 3), Buffer.from([255, 255, 255]));
    assert.deepEqual(image.pixels.subarray((27 * 100 + 47) * 4, (27 * 100 + 47) * 4 + 3), Buffer.from([0, 119, 204]));
    assert.deepEqual(await readFile(source), original);
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

test('renders a standalone SVG with cropped, rounded screenshot and vector markers', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'gada-viz-annotate-'));
  try {
    const source = join(dir, 'source.png');
    const output = join(dir, 'out.svg');
    const config = join(dir, 'marks.json');
    const pixels = Buffer.alloc(100 * 80 * 4, 255);
    for (let y = 0; y < 80; y++) for (let x = 0; x < 2; x++) pixels.fill(0, (y * 100 + x) * 4, (y * 100 + x) * 4 + 3);
    for (let y = 0; y < 2; y++) for (let x = 0; x < 100; x++) pixels.fill(0, (y * 100 + x) * 4, (y * 100 + x) * 4 + 3);
    pixels.fill(0, (3 * 100 + 3) * 4, (3 * 100 + 3) * 4 + 3);
    const original = encodePng({ width: 100, height: 80, pixels });
    await writeFile(source, original);
    await writeFile(config, JSON.stringify({ source: 'source.png', output: 'out.svg', marks: [
      { number: 1, label: 'A1', target: { x: 30, y: 30, width: 30, height: 20 }, badge: { x: 27, y: 27 } }
    ] }));
    const result = await run(config);
    const svg = await readFile(output, 'utf8');
    assert.deepEqual([result.width, result.height], [98, 78]);
    assert.match(svg, /<svg[^>]+width="98" height="78" viewBox="0 0 98 78">/);
    const embedded = svg.match(/<image href="data:image\/png;base64,([^"]+)" width="98" height="78"\/>/);
    assert.ok(embedded);
    const cropped = decodePng(Buffer.from(embedded[1], 'base64'));
    assert.deepEqual([cropped.width, cropped.height], [98, 78]);
    assert.deepEqual(cropped.pixels.subarray(0, 4), Buffer.from([255, 255, 255, 255]));
    assert.deepEqual(cropped.pixels.subarray((1 * 98 + 1) * 4, (1 * 98 + 1) * 4 + 4), Buffer.from([255, 255, 255, 255]));
    assert.deepEqual(cropped.pixels.subarray((0 * 98 + 49) * 4, (0 * 98 + 49) * 4 + 4), Buffer.from([255, 255, 255, 255]));
    assert.deepEqual(cropped.pixels.subarray((40 * 98) * 4, (40 * 98) * 4 + 4), Buffer.from([255, 255, 255, 255]));
    assert.doesNotMatch(svg, /clipPath|preserveAspectRatio="none"/);
    assert.match(svg, /<rect x="24" y="24" width="38" height="28" fill="none" stroke="#ffb406" stroke-width="3"\/>/);
    assert.match(svg, /<circle cx="25" cy="25" r="21" fill="#ffb406"\/>/);
    assert.match(svg, /<text x="25" y="33"[^>]*font-size="26"[^>]*>A1<\/text>/);
    assert.doesNotMatch(svg, /#111827/);
    assert.match(svg, />A1<\/text>/);
    assert.deepEqual(await readFile(source), original);
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

test('crops screenshot borders on every side without shifting the marker target', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'gada-viz-annotate-'));
  try {
    const pixels = Buffer.alloc(100 * 80 * 4, 255);
    for (let y = 0; y < 80; y++) for (let x = 90; x < 100; x++) pixels.fill(0, (y * 100 + x) * 4, (y * 100 + x) * 4 + 3);
    for (let y = 70; y < 80; y++) for (let x = 0; x < 100; x++) pixels.fill(0, (y * 100 + x) * 4, (y * 100 + x) * 4 + 3);
    await writeFile(join(dir, 'source.png'), encodePng({ width: 100, height: 80, pixels }));
    const config = join(dir, 'marks.json');
    await writeFile(config, JSON.stringify({ source: 'source.png', output: 'out.svg', crop: { left: 2, top: 2, right: 10, bottom: 10 }, marks: [
      { number: 1, label: 'A1', target: { x: 30, y: 30, width: 30, height: 20 }, badge: { x: 27, y: 27 } }
    ] }));
    const result = await run(config);
    const svg = await readFile(join(dir, 'out.svg'), 'utf8');
    assert.deepEqual([result.width, result.height], [88, 68]);
    const embedded = svg.match(/<image href="data:image\/png;base64,([^"]+)" width="88" height="68"\/>/);
    assert.ok(embedded);
    const cropped = decodePng(Buffer.from(embedded[1], 'base64'));
    assert.deepEqual([cropped.width, cropped.height], [88, 68]);
    assert.deepEqual(cropped.pixels.subarray((40 * 88 + 87) * 4, (40 * 88 + 87) * 4 + 4), Buffer.from([255, 255, 255, 255]));
    assert.match(svg, /<rect x="24" y="24" width="38" height="28" fill="none" stroke="#ffb406"/);
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

test('renders explicit SVG overlays before the marker shapes and escapes text', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'gada-viz-annotate-'));
  try {
    const pixels = Buffer.alloc(100 * 80 * 4, 255);
    await writeFile(join(dir, 'source.png'), encodePng({ width: 100, height: 80, pixels }));
    const config = join(dir, 'marks.json');
    await writeFile(config, JSON.stringify({ source: 'source.png', output: 'out.svg', overlays: [
      { kind: 'rect', x: 20, y: 20, width: 50, height: 20, fill: '#f3f4f6' },
      { kind: 'text', x: 25, y: 35, text: 'A & B', fontSize: 12, fill: '#111827' }
    ], marks: [{ number: 1, label: 'A1', target: { x: 30, y: 30, width: 30, height: 20 }, badge: { x: 27, y: 27 } }] }));
    await run(config);
    const svg = await readFile(join(dir, 'out.svg'), 'utf8');
    assert.match(svg, /A &amp; B/);
    assert.ok(svg.indexOf('A &amp; B') < svg.indexOf('>A1<'));
    assert.match(svg, /<rect x="18" y="18" width="50" height="20" rx="0" fill="#f3f4f6"\/>/);
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

test('renders badge-only markers without a target box', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'gada-viz-annotate-'));
  try {
    await writeFile(join(dir, 'source.png'), encodePng({ width: 100, height: 80, pixels: Buffer.alloc(100 * 80 * 4, 255) }));
    await writeFile(join(dir, 'marks.json'), JSON.stringify({ source: 'source.png', output: 'out.svg', marks: [
      { number: 1, label: 'A1', badgeOnly: true, target: { x: 30, y: 30, width: 30, height: 20 }, badge: { x: 27, y: 27 } }
    ] }));
    await run(join(dir, 'marks.json'));
    const svg = await readFile(join(dir, 'out.svg'), 'utf8');
    assert.match(svg, /<circle cx="25" cy="25" r="21" fill="#ffb406"\/>/);
    assert.doesNotMatch(svg, /fill-opacity=".08"|stroke="#ffb406"/);
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

test('renders an SVG illustration with overlays and no numbered markers', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'gada-viz-annotate-'));
  try {
    await writeFile(join(dir, 'source.png'), encodePng({ width: 100, height: 80, pixels: Buffer.alloc(100 * 80 * 4, 255) }));
    await writeFile(join(dir, 'marks.json'), JSON.stringify({ source: 'source.png', output: 'out.svg', marks: [], overlays: [
      { kind: 'text', x: 25, y: 35, text: 'Hasil balasan', fontSize: 12 }
    ] }));
    const result = await run(join(dir, 'marks.json'));
    const svg = await readFile(join(dir, 'out.svg'), 'utf8');
    assert.equal(result.marks, 0);
    assert.match(svg, /Hasil balasan/);
    assert.doesNotMatch(svg, /<circle|stroke="#ffb406"/);
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

test('refuses overwrite and invalid coordinates before writing output', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'gada-viz-annotate-'));
  try {
    const source = join(dir, 'source.png');
    const config = join(dir, 'marks.json');
    await writeFile(source, encodePng({ width: 60, height: 60, pixels: Buffer.alloc(60 * 60 * 4, 255) }));
    await writeFile(config, JSON.stringify({ source: 'source.png', output: 'source.png', marks: [
      { number: 1, target: { x: 10, y: 10, width: 20, height: 20 } }
    ] }));
    await assert.rejects(run(config), /Output must differ/);
    await writeFile(config, JSON.stringify({ source: 'source.png', output: 'out.png', marks: [
      { number: 1, label: 'A1', target: { x: 10, y: 10, width: 20, height: 20 } }
    ] }));
    await assert.rejects(run(config), /Lettered mark labels require SVG output/);
    assert.throws(() => annotate({ width: 60, height: 60, pixels: Buffer.alloc(60 * 60 * 4) }, [
      { number: 1, target: { x: 55, y: 10, width: 20, height: 20 } }
    ]), /outside the image/);
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

test('reuses an existing output folder instead of creating one', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'gada-viz-annotate-'));
  try {
    await writeFile(join(dir, 'source.png'), encodePng({ width: 60, height: 60, pixels: Buffer.alloc(60 * 60 * 4, 255) }));
    const config = join(dir, 'marks.json');
    await writeFile(config, JSON.stringify({ source: 'source.png', output: 'new-folder/out.png', marks: [
      { number: 1, target: { x: 10, y: 10, width: 20, height: 20 } }
    ] }));
    await assert.rejects(run(config), { code: 'ENOENT' });
    await assert.rejects(access(join(dir, 'new-folder')), { code: 'ENOENT' });
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

test('renders a raster PNG preview with lettered badges, crop, and overlays, and rejects I/O labels or crop-clipped marks', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'gada-viz-annotate-'));
  try {
    await writeFile(join(dir, 'source.png'), encodePng({ width: 100, height: 80, pixels: Buffer.alloc(100 * 80 * 4, 255) }));
    const config = join(dir, 'marks.json');
    await writeFile(config, JSON.stringify({
      source: 'source.png',
      output: 'out.svg',
      crop: { left: 2, top: 2, right: 8, bottom: 8 },
      overlays: [{ kind: 'rect', x: 10, y: 10, width: 20, height: 10, fill: '#f3f4f6' }],
      marks: [{ number: 1, label: 'B1', target: { x: 35, y: 30, width: 30, height: 20 }, badge: { x: 30, y: 27 } }]
    }));
    const previewPng = join(dir, 'preview.png');
    const result = await preview(config, previewPng);
    assert.deepEqual([result.width, result.height, result.marks], [90, 70, 1]);
    const raster = decodePng(await readFile(previewPng));
    assert.deepEqual([raster.width, raster.height], [90, 70]);
    // Amber badge ring pixel (#ffb406) around (bx - crop.left = 28, by - crop.top = 25)
    assert.deepEqual(raster.pixels.subarray((25 * 90 + 45) * 4, (25 * 90 + 45) * 4 + 3), Buffer.from([255, 180, 6]));

    // Reserved letters I and O must be rejected
    await writeFile(config, JSON.stringify({
      source: 'source.png',
      output: 'out.svg',
      marks: [{ number: 1, label: 'I1', target: { x: 30, y: 30, width: 30, height: 20 }, badge: { x: 27, y: 27 } }]
    }));
    await assert.rejects(run(config), /letters I and O/);

    // Crop clipping a badge must be rejected
    await writeFile(config, JSON.stringify({
      source: 'source.png',
      output: 'out.svg',
      crop: { left: 20, top: 2, right: 0, bottom: 0 },
      marks: [{ number: 1, label: 'A1', target: { x: 35, y: 30, width: 30, height: 20 }, badge: { x: 27, y: 27 } }]
    }));
    await assert.rejects(run(config), /clipped by crop/);
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});
