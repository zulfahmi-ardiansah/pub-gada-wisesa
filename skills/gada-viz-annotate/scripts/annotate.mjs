#!/usr/bin/env node
import { readFile, writeFile } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { pathToFileURL } from 'node:url';
import { deflateSync, inflateSync } from 'node:zlib';

const SIGNATURE = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
const BLUE = [0, 119, 204];
const AMBER = [255, 180, 6];
const WHITE = [255, 255, 255];
const OUTLINE_PAD = 4;
const OUTLINE_WIDTH = 3;
const LEFT_CROP = 2;
const TOP_CROP = 2;
const DEFAULT_CROP = { left: LEFT_CROP, top: TOP_CROP, right: 0, bottom: 0 };
const CORNER_RADIUS = 10;
const GLYPHS = {
  '0': ['01110','10001','10011','10101','11001','10001','01110'],
  '1': ['00100','01100','00100','00100','00100','00100','01110'],
  '2': ['01110','10001','00001','00010','00100','01000','11111'],
  '3': ['11110','00001','00001','01110','00001','00001','11110'],
  '4': ['00010','00110','01010','10010','11111','00010','00010'],
  '5': ['11111','10000','10000','11110','00001','00001','11110'],
  '6': ['01110','10000','10000','11110','10001','10001','01110'],
  '7': ['11111','00001','00010','00100','01000','01000','01000'],
  '8': ['01110','10001','10001','01110','10001','10001','01110'],
  '9': ['01110','10001','10001','01111','00001','00001','01110'],
  'A': ['01110','10001','10001','11111','10001','10001','10001'],
  'B': ['11110','10001','10001','11110','10001','10001','11110'],
  'C': ['01110','10001','10000','10000','10000','10001','01110'],
  'D': ['11110','10001','10001','10001','10001','10001','11110'],
  'E': ['11111','10000','10000','11110','10000','10000','11111'],
  'F': ['11111','10000','10000','11110','10000','10000','10000'],
  'G': ['01110','10001','10000','10111','10001','10001','01110'],
  'H': ['10001','10001','10001','11111','10001','10001','10001'],
  'I': ['01110','00100','00100','00100','00100','00100','01110'],
  'J': ['00111','00010','00010','00010','10010','10010','01100'],
  'K': ['10001','10010','10100','11000','10100','10010','10001'],
  'L': ['10000','10000','10000','10000','10000','10000','11111'],
  'M': ['10001','11011','10101','10101','10001','10001','10001'],
  'N': ['10001','11001','10101','10011','10001','10001','10001'],
  'O': ['01110','10001','10001','10001','10001','10001','01110'],
  'P': ['11110','10001','10001','11110','10000','10000','10000'],
  'Q': ['01110','10001','10001','10001','10101','10010','01101'],
  'R': ['11110','10001','10001','11110','10100','10010','10001'],
  'S': ['01111','10000','10000','01110','00001','00001','11110'],
  'T': ['11111','00100','00100','00100','00100','00100','00100'],
  'U': ['10001','10001','10001','10001','10001','10001','01110'],
  'V': ['10001','10001','10001','10001','10001','01010','00100'],
  'W': ['10001','10001','10001','10101','10101','11011','10001'],
  'X': ['10001','10001','01010','00100','01010','10001','10001'],
  'Y': ['10001','10001','01010','00100','00100','00100','00100'],
  'Z': ['11111','00001','00010','00100','01000','10000','11111'],
  '?': ['01110','10001','00001','00110','00100','00000','00100']
};

const CRC_TABLE = Uint32Array.from({ length: 256 }, (_, n) => {
  let c = n;
  for (let i = 0; i < 8; i++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});

function crc32(bytes) {
  let crc = 0xffffffff;
  for (const byte of bytes) crc = CRC_TABLE[(crc ^ byte) & 255] ^ (crc >>> 8);
  return (crc ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const name = Buffer.from(type, 'ascii');
  const out = Buffer.alloc(12 + data.length);
  out.writeUInt32BE(data.length, 0);
  name.copy(out, 4);
  data.copy(out, 8);
  out.writeUInt32BE(crc32(out.subarray(4, 8 + data.length)), 8 + data.length);
  return out;
}

export function decodePng(input) {
  if (!input.subarray(0, 8).equals(SIGNATURE)) throw new Error('Input is not a PNG file');
  let width, height, depth, color, interlace, offset = 8;
  const compressed = [];
  let ended = false;
  while (offset + 12 <= input.length) {
    const length = input.readUInt32BE(offset);
    const end = offset + 12 + length;
    if (end > input.length) throw new Error('Truncated PNG chunk');
    const type = input.toString('ascii', offset + 4, offset + 8);
    const data = input.subarray(offset + 8, offset + 8 + length);
    if (crc32(input.subarray(offset + 4, offset + 8 + length)) !== input.readUInt32BE(offset + 8 + length)) {
      throw new Error(`Invalid PNG checksum in ${type}`);
    }
    if (type === 'IHDR') {
      width = data.readUInt32BE(0); height = data.readUInt32BE(4);
      depth = data[8]; color = data[9]; interlace = data[12];
      if (!width || !height || width * height > 100_000_000) throw new Error('Unsupported PNG dimensions');
      if (depth !== 8 || ![2, 6].includes(color) || interlace !== 0 || data[10] !== 0 || data[11] !== 0) {
        throw new Error('Only non-interlaced 8-bit RGB or RGBA PNG is supported');
      }
    } else if (type === 'IDAT') compressed.push(data);
    else if (type === 'IEND') { ended = true; break; }
    else if (type[0] === type[0].toUpperCase()) throw new Error(`Unsupported required PNG chunk: ${type}`);
    offset = end;
  }
  if (!ended || !width || !compressed.length) throw new Error('Incomplete PNG file');
  const channels = color === 6 ? 4 : 3;
  const stride = width * channels;
  const raw = inflateSync(Buffer.concat(compressed));
  if (raw.length !== height * (stride + 1)) throw new Error('Invalid PNG pixel data length');
  const pixels = Buffer.alloc(width * height * 4);
  let previous = Buffer.alloc(stride);
  let pos = 0;
  for (let y = 0; y < height; y++) {
    const filter = raw[pos++];
    if (filter > 4) throw new Error(`Unsupported PNG filter: ${filter}`);
    const row = Buffer.alloc(stride);
    for (let x = 0; x < stride; x++) {
      const value = raw[pos++], left = x >= channels ? row[x - channels] : 0;
      const above = previous[x], upperLeft = x >= channels ? previous[x - channels] : 0;
      let prediction = 0;
      if (filter === 1) prediction = left;
      if (filter === 2) prediction = above;
      if (filter === 3) prediction = Math.floor((left + above) / 2);
      if (filter === 4) {
        const p = left + above - upperLeft;
        const a = Math.abs(p - left), b = Math.abs(p - above), c = Math.abs(p - upperLeft);
        prediction = a <= b && a <= c ? left : b <= c ? above : upperLeft;
      }
      row[x] = (value + prediction) & 255;
    }
    for (let x = 0; x < width; x++) {
      const source = x * channels, target = (y * width + x) * 4;
      pixels[target] = row[source]; pixels[target + 1] = row[source + 1];
      pixels[target + 2] = row[source + 2]; pixels[target + 3] = channels === 4 ? row[source + 3] : 255;
    }
    previous = row;
  }
  return { width, height, pixels };
}

export function encodePng({ width, height, pixels }) {
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0); ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; ihdr[9] = 6;
  const stride = width * 4;
  const raw = Buffer.alloc(height * (stride + 1));
  for (let y = 0; y < height; y++) pixels.copy(raw, y * (stride + 1) + 1, y * stride, (y + 1) * stride);
  return Buffer.concat([SIGNATURE, chunk('IHDR', ihdr), chunk('IDAT', deflateSync(raw)), chunk('IEND', Buffer.alloc(0))]);
}

function blend(image, x, y, rgb, alpha = 1) {
  if (x < 0 || y < 0 || x >= image.width || y >= image.height) return;
  const i = (y * image.width + x) * 4;
  const oldAlpha = image.pixels[i + 3] / 255;
  const outAlpha = alpha + oldAlpha * (1 - alpha);
  if (!outAlpha) return;
  for (let c = 0; c < 3; c++) {
    image.pixels[i + c] = Math.round((rgb[c] * alpha + image.pixels[i + c] * oldAlpha * (1 - alpha)) / outAlpha);
  }
  image.pixels[i + 3] = Math.round(outAlpha * 255);
}

function paintRect(image, x, y, w, h, rgb, alpha = 1) {
  for (let py = Math.max(0, y); py < Math.min(image.height, y + h); py++) {
    for (let px = Math.max(0, x); px < Math.min(image.width, x + w); px++) blend(image, px, py, rgb, alpha);
  }
}

function strokeRect(image, x, y, w, h, rgb, thickness) {
  paintRect(image, x, y, w, thickness, rgb);
  paintRect(image, x, y + h - thickness, w, thickness, rgb);
  paintRect(image, x, y, thickness, h, rgb);
  paintRect(image, x + w - thickness, y, thickness, h, rgb);
}

function drawBitmapText(image, originX, originY, text, scale, rgb) {
  const glyphWidth = 5 * scale, gap = scale;
  let cursorX = originX;
  for (const ch of String(text).toUpperCase()) {
    if (ch === ' ') {
      cursorX += glyphWidth + gap;
      continue;
    }
    const glyph = GLYPHS[ch] ?? GLYPHS['?'];
    for (let row = 0; row < 7; row++) for (let col = 0; col < 5; col++) {
      if (glyph[row][col] === '1') paintRect(image, cursorX + col * scale, originY + row * scale, scale, scale, rgb);
    }
    cursorX += glyphWidth + gap;
  }
}

function badge(image, x, y, text, fillRgb = BLUE) {
  const radius = 21;
  for (let dy = -radius; dy <= radius; dy++) {
    for (let dx = -radius; dx <= radius; dx++) {
      if (dx * dx + dy * dy <= radius * radius) blend(image, x + dx, y + dy, fillRgb);
    }
  }
  const chars = String(text);
  const scale = 2;
  const glyphWidth = 5 * scale, gap = scale;
  const totalWidth = chars.length * glyphWidth + (chars.length - 1) * gap;
  const originX = x - Math.floor(totalWidth / 2), originY = y - Math.floor(7 * scale / 2);
  drawBitmapText(image, originX, originY, chars, scale, WHITE);
}

function hexToRgb(hex) {
  return [parseInt(hex.slice(1, 3), 16), parseInt(hex.slice(3, 5), 16), parseInt(hex.slice(5, 7), 16)];
}

function integer(value, name) {
  if (!Number.isInteger(value)) throw new Error(`${name} must be an integer`);
  return value;
}

export function annotate(image, marks, crop = { left: 0, top: 0, right: 0, bottom: 0 }) {
  if (!Array.isArray(marks) || marks.length === 0) throw new Error('marks must be a non-empty array');
  const seen = new Set();
  const seenLabels = new Set();
  const hasCrop = crop.left > 0 || crop.top > 0 || crop.right > 0 || crop.bottom > 0;
  const visibleWidth = image.width - crop.left - crop.right;
  const visibleHeight = image.height - crop.top - crop.bottom;
  for (const mark of marks) {
    const number = integer(mark.number, 'mark.number');
    if (number < 1 || number > 999 || seen.has(number)) throw new Error('Mark numbers must be unique integers from 1 to 999');
    seen.add(number);
    if (mark.label !== undefined) {
      if (typeof mark.label !== 'string' || !/^[ABCDEFGHJKLMNPQRSTUVWXYZ][1-9][0-9]?$/.test(mark.label) || seenLabels.has(mark.label)) {
        throw new Error('Mark labels must be unique codes such as A1 or B2 (letters I and O are skipped)');
      }
      seenLabels.add(mark.label);
    }
    if (!mark.target) throw new Error(`Mark ${number} needs a target`);
    const { x, y, width, height } = mark.target;
    [x, y, width, height].forEach((value, i) => integer(value, `mark ${number} target ${['x','y','width','height'][i]}`));
    if (x < 0 || y < 0 || width < 8 || height < 8 || x + width > image.width || y + height > image.height) {
      throw new Error(`Mark ${number} target is outside the image or too small`);
    }
    if (hasCrop && !mark.badgeOnly && (x < crop.left || y < crop.top || x + width > image.width - crop.right || y + height > image.height - crop.bottom)) {
      throw new Error(`Mark ${number} target is clipped by crop`);
    }
    const bx = mark.badge ? integer(mark.badge.x, `mark ${number} badge.x`) : Math.max(23, x - 12);
    const by = mark.badge ? integer(mark.badge.y, `mark ${number} badge.y`) : Math.max(23, y - 12);
    if (bx < 22 || by < 22 || bx >= image.width - 22 || by >= image.height - 22) {
      throw new Error(`Mark ${number} badge is too close to the image edge`);
    }
    if (hasCrop) {
      const cx = bx - crop.left, cy = by - crop.top;
      if (cx < 21 || cy < 21 || cx > visibleWidth - 21 || cy > visibleHeight - 21) {
        throw new Error(`Mark ${number} badge is clipped by crop or too close to the cropped edge`);
      }
    }
    paintRect(image, x, y, width, height, BLUE, 0.08);
    strokeRect(image, x - OUTLINE_PAD, y - OUTLINE_PAD, width + OUTLINE_PAD * 2, height + OUTLINE_PAD * 2, BLUE, OUTLINE_WIDTH);
    badge(image, bx, by, number, BLUE);
  }
  return image;
}

export async function run(configPath) {
  const configFile = resolve(configPath);
  const config = JSON.parse(await readFile(configFile, 'utf8'));
  if (typeof config.source !== 'string' || typeof config.output !== 'string' || !/\.(png|svg)$/i.test(config.output)) {
    throw new Error('Config needs a source path and a PNG or SVG output path');
  }
  const source = resolve(dirname(configFile), config.source);
  const output = resolve(dirname(configFile), config.output);
  if (source.toLowerCase() === output.toLowerCase()) throw new Error('Output must differ from source');
  const original = await readFile(source);
  const image = decodePng(original);
  const isSvg = /\.svg$/i.test(output);
  if (isSvg) {
    if (!Array.isArray(config.marks) || (config.marks.length === 0 && !config.overlays?.length)) {
      throw new Error('SVG output needs marks or overlays');
    }
    const crop = resolveCrop(config.crop, image);
    if (config.marks.length) annotate({ ...image, pixels: Buffer.from(image.pixels) }, config.marks, crop);
    await writeFile(output, renderSvg(image, config.marks, crop, config.overlays));
    return { source, output, width: image.width - crop.left - crop.right, height: image.height - crop.top - crop.bottom, marks: config.marks.length };
  } else {
    if (config.crop !== undefined || config.overlays !== undefined) throw new Error('Crop and overlays are only supported for SVG output');
    if (config.marks.some(mark => mark.label !== undefined)) throw new Error('Lettered mark labels require SVG output');
    await writeFile(output, encodePng(annotate(image, config.marks)));
  }
  return { source, output, width: image.width, height: image.height, marks: config.marks.length };
}

function resolveCrop(value, image) {
  const crop = { ...DEFAULT_CROP, ...value };
  for (const side of ['left', 'top', 'right', 'bottom']) {
    if (!Number.isInteger(crop[side]) || crop[side] < 0) throw new Error(`crop.${side} must be a nonnegative integer`);
  }
  if (crop.left + crop.right >= image.width || crop.top + crop.bottom >= image.height) {
    throw new Error('Crop leaves no visible screenshot');
  }
  return crop;
}

function cropAndRoundImage(image, crop) {
  const width = image.width - crop.left - crop.right;
  const height = image.height - crop.top - crop.bottom;
  const pixels = Buffer.alloc(width * height * 4);
  for (let y = 0; y < height; y++) {
    image.pixels.copy(pixels, y * width * 4, ((y + crop.top) * image.width + crop.left) * 4, ((y + crop.top) * image.width + crop.left + width) * 4);
  }
  const radius = Math.min(CORNER_RADIUS, Math.floor(width / 2), Math.floor(height / 2));
  const corners = [
    [0, 0, radius, radius],
    [width - radius, 0, width - radius, radius],
    [0, height - radius, radius, height - radius],
    [width - radius, height - radius, width - radius, height - radius]
  ];
  for (const [startX, startY, centerX, centerY] of corners) {
    for (let y = startY; y < startY + radius; y++) {
      for (let x = startX; x < startX + radius; x++) {
        let inside = 0;
        for (let sy = 0; sy < 4; sy++) for (let sx = 0; sx < 4; sx++) {
          const dx = x + (sx + 0.5) / 4 - centerX;
          const dy = y + (sy + 0.5) / 4 - centerY;
          if (dx * dx + dy * dy <= radius * radius) inside++;
        }
        const keep = inside / 16;
        const i = (y * width + x) * 4;
        for (let c = 0; c < 3; c++) pixels[i + c] = Math.round(255 + (pixels[i + c] - 255) * keep);
        pixels[i + 3] = 255;
      }
    }
  }
  return { width, height, pixels };
}

function screenshotForSvg(image, crop) {
  return encodePng(cropAndRoundImage(image, crop));
}

function xmlText(value) {
  return String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
}

function renderOverlays(overlays, crop, image) {
  if (overlays === undefined) return '';
  if (!Array.isArray(overlays)) throw new Error('overlays must be an array');
  const color = value => {
    if (typeof value !== 'string' || !/^#[0-9a-fA-F]{6}$/.test(value)) throw new Error('overlay color must be a six-digit hex value');
    return value;
  };
  return overlays.map(item => {
    if (!item || !['rect', 'line', 'text'].includes(item.kind)) throw new Error('overlay kind must be rect, line, or text');
    const x = integer(item.x, 'overlay.x'), y = integer(item.y, 'overlay.y');
    if (x < 0 || y < 0 || x >= image.width || y >= image.height) throw new Error('overlay position is outside the image');
    if (item.kind === 'text') {
      const size = integer(item.fontSize ?? 14, 'overlay.fontSize');
      if (size < 8 || size > 32) throw new Error('overlay.fontSize is outside the allowed range');
      const weight = item.bold ? '700' : '400';
      return `<text x="${x - crop.left}" y="${y - crop.top}" fill="${color(item.fill ?? '#111827')}" font-family="Arial,sans-serif" font-size="${size}" font-weight="${weight}">${xmlText(item.text ?? '')}</text>`;
    }
    const width = integer(item.width, 'overlay.width'), height = integer(item.height, 'overlay.height');
    if (width < 1 || height < 1 || x + width > image.width || y + height > image.height) throw new Error('overlay dimensions are outside the image');
    if (item.kind === 'line') return `<rect x="${x - crop.left}" y="${y - crop.top}" width="${width}" height="${height}" fill="${color(item.fill ?? '#d1d5db')}"/>`;
    const radius = integer(item.radius ?? 0, 'overlay.radius');
    if (radius < 0 || radius > 30) throw new Error('overlay.radius is outside the allowed range');
    return `<rect x="${x - crop.left}" y="${y - crop.top}" width="${width}" height="${height}" rx="${radius}" fill="${color(item.fill ?? '#ffffff')}"/>`;
  }).join('\n');
}

function renderSvg(image, marks, crop, overlays) {
  const shapes = marks.map(mark => {
    const { width, height } = mark.target;
    const x = mark.target.x - crop.left;
    const y = mark.target.y - crop.top;
    const bx = (mark.badge?.x ?? Math.max(23, mark.target.x - 12)) - crop.left;
    const by = (mark.badge?.y ?? Math.max(23, mark.target.y - 12)) - crop.top;
    const label = mark.label ?? String(mark.number);
    const fontSize = label.length > 2 ? 20 : 26;
    return (mark.badgeOnly ? '' : `<rect x="${x}" y="${y}" width="${width}" height="${height}" fill="#ffb406" fill-opacity=".08"/>` +
      `<rect x="${x - OUTLINE_PAD}" y="${y - OUTLINE_PAD}" width="${width + OUTLINE_PAD * 2}" height="${height + OUTLINE_PAD * 2}" fill="none" stroke="#ffb406" stroke-width="${OUTLINE_WIDTH}"/>`) +
      `<circle cx="${bx}" cy="${by}" r="21" fill="#ffb406"/>` +
      `<text x="${bx}" y="${by + 8}" text-anchor="middle" fill="#ffffff" font-family="Arial,sans-serif" font-size="${fontSize}" font-weight="700">${label}</text>`;
  }).join('\n');
  const visibleWidth = image.width - crop.left - crop.right;
  const visibleHeight = image.height - crop.top - crop.bottom;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${visibleWidth}" height="${visibleHeight}" viewBox="0 0 ${visibleWidth} ${visibleHeight}">\n` +
    `<image href="data:image/png;base64,${screenshotForSvg(image, crop).toString('base64')}" width="${visibleWidth}" height="${visibleHeight}"/>\n${renderOverlays(overlays, crop, image)}\n${shapes}\n</svg>\n`;
}

function renderPreviewPng(image, marks, crop, overlays) {
  renderOverlays(overlays, crop, image);
  const canvas = cropAndRoundImage(image, crop);
  for (const item of overlays ?? []) {
    const x = item.x - crop.left, y = item.y - crop.top;
    if (item.kind === 'text') {
      const scale = Math.max(1, Math.round((item.fontSize ?? 14) / 7));
      drawBitmapText(canvas, x, y - 7 * scale, item.text ?? '', scale, hexToRgb(item.fill ?? '#111827'));
    } else {
      const fill = hexToRgb(item.fill ?? (item.kind === 'line' ? '#d1d5db' : '#ffffff'));
      paintRect(canvas, x, y, item.width, item.height, fill);
    }
  }
  for (const mark of marks) {
    const { width, height } = mark.target;
    const x = mark.target.x - crop.left, y = mark.target.y - crop.top;
    const bx = (mark.badge?.x ?? Math.max(23, mark.target.x - 12)) - crop.left;
    const by = (mark.badge?.y ?? Math.max(23, mark.target.y - 12)) - crop.top;
    if (!mark.badgeOnly) {
      paintRect(canvas, x, y, width, height, AMBER, 0.08);
      strokeRect(canvas, x - OUTLINE_PAD, y - OUTLINE_PAD, width + OUTLINE_PAD * 2, height + OUTLINE_PAD * 2, AMBER, OUTLINE_WIDTH);
    }
    badge(canvas, bx, by, mark.label ?? String(mark.number), AMBER);
  }
  return encodePng(canvas);
}

export async function preview(configPath, previewPath) {
  const output = resolve(previewPath);
  if (!/\.(png|svg)$/i.test(output)) throw new Error('Preview path must end with .png or .svg');
  const configFile = resolve(configPath);
  const config = JSON.parse(await readFile(configFile, 'utf8'));
  if (typeof config.source !== 'string') throw new Error('Config needs a source path');
  const source = resolve(dirname(configFile), config.source);
  const original = await readFile(source);
  const image = decodePng(original);
  const crop = resolveCrop(config.crop, image);
  if (!Array.isArray(config.marks) || (config.marks.length === 0 && !config.overlays?.length)) {
    throw new Error('SVG output needs marks or overlays');
  }
  if (config.marks.length) annotate({ ...image, pixels: Buffer.from(image.pixels) }, config.marks, crop);
  const payload = /\.png$/i.test(output)
    ? renderPreviewPng(image, config.marks, crop, config.overlays)
    : renderSvg(image, config.marks, crop, config.overlays);
  await writeFile(output, payload);
  return { output, width: image.width - crop.left - crop.right, height: image.height - crop.top - crop.bottom, marks: config.marks.length };
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const isPreview = process.argv[2] === '--preview';
  if ((!isPreview && process.argv.length !== 3) || (isPreview && process.argv.length !== 5) || ['--help', '-h'].includes(process.argv[2])) {
    console.log('Usage:\n  node scripts/annotate.mjs <annotation.json>\n  node scripts/annotate.mjs --preview <annotation.json> <preview.png|preview.svg>\nWrites the configured PNG or standalone SVG at native size. Output directories must exist.');
    process.exit(['--help', '-h'].includes(process.argv[2]) ? 0 : 1);
  }
  const job = isPreview ? preview(process.argv[3], process.argv[4]) : run(process.argv[2]);
  job.then(result => console.log(`${result.output} (${result.width}x${result.height}, ${result.marks} marks)`))
    .catch(error => { console.error(error.message); process.exitCode = 1; });
}
