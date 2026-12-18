#!/usr/bin/env node
/**
 * Render documentation diagrams from their annotation sources and lint them
 * against the Gada Diagram standard.
 *
 *   annotation.bpmn  BPMN 2.0 process diagram      bpmn-to-image
 *   annotation.xml   UCX v1 use case diagram       use2case
 *   annotation.txt   Mermaid diagram (sequence, flowchart, integration,
 *                    state, class, ER, mindmap, ...)  mermaid-cli
 *
 * Each source becomes image.svg in its own folder (another name such as
 * foo.bpmn becomes foo.svg). With --png <dir>, numbered PNG previews are
 * written to <dir> instead and image.svg is left untouched.
 *
 * Exit code 1 when any file fails to render or has a LINT issue.
 *
 * The libraries are installed once per machine with `npm install -g` (see
 * Persiapan Dependensi in SKILL.md); a local node_modules beside the script
 * also works.
 */
const fs = require("fs");
const path = require("path");
const { execSync } = require("child_process");
const { createRequire } = require("module");
const { pathToFileURL } = require("url");

const USAGE = `Usage: node render.js [options] <file|dir>...

A dir is searched for annotation.bpmn, annotation.xml and annotation.txt.

Options:
  --png <dir>      Write PNG previews to <dir>; image.svg is not touched
  --main <name>    Main module of an architecture diagram, e.g. "Penagihan"
                   (default: "name" of nearest metadata.json or meta.json with "root": true)
  --theme <name>   use2case theme (default: blue)
  --lenient        Let use2case skip invalid elements instead of failing
  --strict-codes   Enforce numbered BPMN pool and activity codes (P.<N> / P.<N>.<n>)`;

const KIND = { ".bpmn": "bpmn", ".xml": "usecase", ".txt": "mermaid", ".mmd": "mermaid" };

// BPMN in Color (bpmn-js-color-picker) palette, shared by every diagram type.
const PALETTE = {
  task: { fill: "#BBDEFB", stroke: "#0D4372" },
  gateway: { fill: "#FFE0B2", stroke: "#6B3C00" },
  start: { fill: "#C8E6C9", stroke: "#205022" },
  end: { fill: "#FFCDD2", stroke: "#831311" },
  called: { fill: "#EDE7F6", stroke: "#5E35B1" }, // Shared subProcess called from other processes
};

// Color series for diagrams that color by category (pie, mindmap, timeline,
// journey, git, xychart): the palette above, then purple and grey.
const SERIES = [
  PALETTE.task,
  PALETTE.start,
  PALETTE.gateway,
  PALETTE.end,
  PALETTE.called,
  { fill: "#EEEEEE", stroke: "#616161" },
];
const series = (prefix, key, count = 12, offset = 0) =>
  Object.fromEntries(Array.from({ length: count }, (_, i) => [`${prefix}${i + offset}`, SERIES[i % SERIES.length][key]]));

// Architecture diagram component colors, picked from each node's label.
const COMPONENT = {
  main: PALETTE.task, // Main module the document belongs to
  internal: { fill: "#EEEEEE", stroke: "#616161" }, // Other internal modules
  external: PALETTE.start, // External Sistem / Layanan outside the platform
  database: PALETTE.gateway, // Shared or dedicated database (cylinder)
  group: { fill: "#FFFFFF", stroke: "#90A4AE" }, // subgraph Modul
};

const MERMAID_CONFIG = {
  theme: "base",
  look: "classic",
  themeVariables: {
    fontFamily: "Arial, Helvetica, sans-serif",
    background: "#FFFFFF",
    primaryColor: PALETTE.task.fill,
    primaryBorderColor: PALETTE.task.stroke,
    primaryTextColor: "#000000",
    lineColor: PALETTE.task.stroke,
    textColor: "#000000",
    clusterBkg: "#FFFFFF",
    clusterBorder: PALETTE.task.stroke,
    edgeLabelBackground: "#FFFFFF",
    actorBkg: PALETTE.task.fill,
    actorBorder: PALETTE.task.stroke,
    actorTextColor: "#000000",
    actorLineColor: PALETTE.task.stroke,
    signalColor: PALETTE.task.stroke,
    signalTextColor: "#000000",
    labelBoxBkgColor: PALETTE.gateway.fill,
    labelBoxBorderColor: PALETTE.gateway.stroke,
    labelTextColor: "#000000",
    loopTextColor: "#000000",
    noteBkgColor: PALETTE.gateway.fill,
    noteBorderColor: PALETTE.gateway.stroke,
    noteTextColor: "#000000",
    activationBkgColor: PALETTE.task.fill,
    activationBorderColor: PALETTE.task.stroke,
    // state diagrams
    specialStateColor: PALETTE.task.stroke,
    innerEndBackground: PALETTE.task.stroke,
    compositeBackground: "#FFFFFF",
    compositeTitleBackground: PALETTE.task.fill,
    // class and ER diagrams
    attributeBackgroundColorOdd: "#FFFFFF",
    attributeBackgroundColorEven: "#E3F2FD",
    // category series
    ...series("cScale", "fill"),
    ...series("cScalePeer", "stroke"),
    ...Object.fromEntries(Array.from({ length: 12 }, (_, i) => [`cScaleLabel${i}`, "#000000"])),
    ...series("pie", "fill", 12, 1),
    pieStrokeColor: "#FFFFFF",
    pieOuterStrokeColor: PALETTE.task.stroke,
    pieTitleTextColor: "#000000",
    pieSectionTextColor: "#000000",
    pieLegendTextColor: "#000000",
    pieOpacity: "1",
    ...series("git", "stroke", 8),
    ...Object.fromEntries(Array.from({ length: 8 }, (_, i) => [`gitBranchLabel${i}`, "#FFFFFF"])),
    xyChart: { plotColorPalette: SERIES.map((c) => c.stroke).join(",") },
    // quadrantChart
    quadrant1Fill: "#E8F5E9",
    quadrant2Fill: "#E3F2FD",
    quadrant3Fill: "#F5F5F5",
    quadrant4Fill: "#FFF3E0",
    quadrant1TextFill: "#000000",
    quadrant2TextFill: "#000000",
    quadrant3TextFill: "#000000",
    quadrant4TextFill: "#000000",
    quadrantPointFill: PALETTE.task.stroke,
    quadrantPointTextFill: "#000000",
    quadrantXAxisTextFill: "#000000",
    quadrantYAxisTextFill: "#000000",
    quadrantInternalBorderStrokeFill: "#90A4AE",
    quadrantExternalBorderStrokeFill: PALETTE.task.stroke,
    quadrantTitleFill: "#000000",
    // gantt
    sectionBkgColor: "#F5F7FA",
    altSectionBkgColor: "#FFFFFF",
    sectionBkgColor2: "#E3F2FD",
    taskBkgColor: PALETTE.task.fill,
    taskBorderColor: PALETTE.task.stroke,
    taskTextColor: "#000000",
    taskTextDarkColor: "#000000",
    taskTextOutsideColor: "#000000",
    activeTaskBkgColor: PALETTE.start.fill,
    activeTaskBorderColor: PALETTE.start.stroke,
    doneTaskBkgColor: "#EEEEEE",
    doneTaskBorderColor: "#616161",
    critBkgColor: PALETTE.end.fill,
    critBorderColor: PALETTE.end.stroke,
    todayLineColor: PALETTE.end.stroke,
  },
  sequence: { mirrorActors: false, diagramMarginX: 24, diagramMarginY: 16 },
  flowchart: { diagramPadding: 24, padding: 16 },
  themeCSS:
    "* { filter: none !important; } .cluster rect { stroke-width: 1px; stroke-dasharray: 6 4; } .cluster-label, .cluster-label * { font-weight: bold !important; }",
};

// Per-type adjustments, kept out of MERMAID_CONFIG so other diagram types render unchanged.
const TYPE_CONFIG = {
  erDiagram: { themeVariables: { tertiaryColor: "#FFFFFF" } }, // relationship label background
  classDiagram: {
    themeCSS: ".edgeLabel .label rect { fill: #FFFFFF !important; } .edgeLabel .label span, .edgeLabel p { background-color: #FFFFFF !important; }",
  },
};

function mermaidConfigFor(type) {
  const extra = TYPE_CONFIG[type];
  if (!extra) return MERMAID_CONFIG;
  return {
    ...MERMAID_CONFIG,
    themeVariables: { ...MERMAID_CONFIG.themeVariables, ...extra.themeVariables },
    themeCSS: extra.themeCSS ? `${MERMAID_CONFIG.themeCSS} ${extra.themeCSS}` : MERMAID_CONFIG.themeCSS,
  };
}

const MARGIN = 24;

const attr = (attrs, name) => (attrs.match(new RegExp(`(?:^|\\s)${name}="([^"]*)"`)) || [])[1];
const rel = (p) => path.relative(process.cwd(), p).replace(/\\/g, "/");

// ---------------------------------------------------------------- CLI

function parseArgs(argv) {
  const opts = { png: null, main: null, theme: "blue", lenient: false, strictCodes: false, inputs: [] };
  const value = (i, flag) => {
    if (i >= argv.length || argv[i].startsWith("--")) throw new Error(`${flag} needs a value`);
    return argv[i];
  };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--png") opts.png = path.resolve(value(++i, a));
    else if (a === "--main") opts.main = value(++i, a);
    else if (a === "--theme") opts.theme = value(++i, a);
    else if (a === "--lenient") opts.lenient = true;
    else if (a === "--strict-codes") opts.strictCodes = true;
    else if (a === "-h" || a === "--help") opts.help = true;
    else if (a.startsWith("-")) throw new Error(`Unknown option ${a}`);
    else opts.inputs.push(path.resolve(a));
  }
  return opts;
}

function discover(target, out = []) {
  if (fs.statSync(target).isFile()) {
    if (!KIND[path.extname(target).toLowerCase()]) throw new Error(`${rel(target)}: expected .bpmn, .xml, .txt or .mmd`);
    out.push(target);
    return out;
  }
  for (const entry of fs.readdirSync(target, { withFileTypes: true })) {
    if (entry.name === "node_modules" || entry.name.startsWith(".")) continue;
    const full = path.join(target, entry.name);
    if (entry.isDirectory()) discover(full, out);
    else if (/^annotation\.(bpmn|xml|txt|mmd)$/i.test(entry.name)) out.push(full);
  }
  return out;
}

function outputFor(input, index, opts) {
  const ext = path.extname(input);
  const isAnnotation = path.basename(input, ext).toLowerCase() === "annotation";
  if (opts.png) {
    const name = isAnnotation ? path.basename(path.dirname(input)) : path.basename(input, ext);
    return path.join(opts.png, `${String(index + 1).padStart(2, "0")}-${name}.png`);
  }
  return isAnnotation ? path.join(path.dirname(input), "image.svg") : input.slice(0, -ext.length) + ".svg";
}

// ---------------------------------------------------------------- libraries

let globalRoot;

function npmGlobalRoot() {
  if (globalRoot === undefined) {
    try {
      globalRoot = execSync("npm root -g", { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
    } catch {
      globalRoot = null;
    }
  }
  return globalRoot;
}

/** Resolve a library from a node_modules near this script, else from the global npm root. */
function resolveLibrary(name) {
  try {
    return require.resolve(name);
  } catch {
    // not installed locally; fall through to the global install
  }
  const root = npmGlobalRoot();
  if (root) {
    try {
      return createRequire(path.join(root, "_")).resolve(name);
    } catch {
      // not installed globally either
    }
  }
  throw new Error(`library ${name} not found; run the one-time global install under Persiapan Dependensi in SKILL.md`);
}

const load = (name) => import(pathToFileURL(resolveLibrary(name)).href);

// ---------------------------------------------------------------- browser

let browserPromise = null;

function browser() {
  if (!browserPromise) {
    browserPromise = load("puppeteer").then((mod) => (mod.default || mod).launch({ headless: "shell" }));
  }
  return browserPromise;
}

async function withPage(fn) {
  const page = await (await browser()).newPage();
  try {
    return await fn(page);
  } finally {
    await page.close();
  }
}

function writePng(svg, out) {
  return withPage(async (page) => {
    await page.setViewport({ width: 1600, height: 1000, deviceScaleFactor: 2 });
    await page.setContent(`<!DOCTYPE html><html><body style="margin:0;background:#fff">${svg}</body></html>`);
    await (await page.$("svg")).screenshot({ path: out });
  });
}

// ---------------------------------------------------------------- BPMN

const BPMN_ROLE = {
  startEvent: "start",
  endEvent: "end",
  userTask: "task",
  serviceTask: "task",
  manualTask: "task",
  subProcess: "task",
  exclusiveGateway: "gateway",
  parallelGateway: "gateway",
  inclusiveGateway: "gateway",
  eventBasedGateway: "gateway",
  intermediateThrowEvent: "gateway",
  intermediateCatchEvent: "gateway",
};

function minSize(type) {
  if (type === "subProcess") return [156, 86, "min"];
  if (/^(user|service|manual)Task$/.test(type)) return [156, 80, "min"];
  if (/Event$/.test(type)) return [36, 36, "exact"];
  if (/Gateway$/.test(type)) return [50, 50, "exact"];
  return null;
}

function lintBpmn(xml, { strictCodes = false } = {}) {
  const issues = [];
  const elements = new Map();
  for (const m of xml.matchAll(/<bpmn:(\w+)\b([^>]*?)\/?>/g)) {
    const id = attr(m[2], "id");
    if (id) elements.set(id, { type: m[1], name: attr(m[2], "name") || "" });
  }

  const pools = [...elements.values()].filter((e) => e.type === "participant");
  const level0 = pools.some((p) => /\(Level 0\)$/i.test(p.name));
  const usesProcessCodes = strictCodes || pools.some((p) => /^P\.\d+\s+\S/.test(p.name));

  for (const p of pools) {
    if (!p.name.trim()) {
      issues.push("pool participant must have a non-empty name");
    } else if (strictCodes && !/^.+ \(Level 0\)$/.test(p.name) && !/^P\.\d+ \S/.test(p.name)) {
      issues.push(`pool "${p.name}" must be "<Nama Domain/Modul> (Level 0)" or "P.<N> <Nama Proses>"`);
    }
  }

  for (const [id, e] of elements) {
    if (e.type === "task") issues.push(`${id}: plain <bpmn:task>; use userTask, serviceTask, manualTask or subProcess`);
    if (level0 && /^(user|service|manual)Task$/.test(e.type)) issues.push(`${id}: Level 0 uses subProcess only, found ${e.type}`);
    if (level0 && strictCodes && e.type === "subProcess" && !/^P\.\d+ \S/.test(e.name)) {
      issues.push(`${id}: Level 0 subProcess "${e.name}" must start with "P.<N> "`);
    }
    if (!level0 && usesProcessCodes && /^(user|service|manual)Task$/.test(e.type) && !/^P\.\d+\.\d+ \S/.test(e.name)) {
      issues.push(`${id}: activity "${e.name}" must start with a step code "P.<N>.<n> "`);
    }
    if (e.type === "exclusiveGateway" && e.name && (/^P\.\d/.test(e.name) || !e.name.endsWith("?"))) {
      issues.push(`${id}: gateway "${e.name}" must be an unnumbered question ending in "?"`);
    }
  }

  for (const m of xml.matchAll(/<bpmn:intermediateThrowEvent\b([^>]*)>([\s\S]*?)<\/bpmn:intermediateThrowEvent>/g)) {
    if (/linkEventDefinition/.test(m[2]) && /<bpmn:outgoing>/.test(m[2])) {
      issues.push(`${attr(m[1], "id")}: link event is a flow end and must have no outgoing flow`);
    }
  }

  for (const m of xml.matchAll(/<bpmndi:BPMNShape\b([^>]*)>\s*<dc:Bounds\b([^>]*?)\/>/g)) {
    const id = attr(m[1], "bpmnElement");
    const e = elements.get(id);
    if (!e) continue;
    const role = BPMN_ROLE[e.type];
    if (role) {
      const fill = (attr(m[1], "bioc:fill") || "").toUpperCase();
      const stroke = (attr(m[1], "bioc:stroke") || "").toUpperCase();
      const bg = (attr(m[1], "color:background-color") || "").toUpperCase();
      const border = (attr(m[1], "color:border-color") || "").toUpperCase();
      const allowed = e.type === "subProcess" ? [PALETTE.task, PALETTE.called] : [PALETTE[role]];
      const ok = allowed.some((c) => fill === c.fill && bg === c.fill && stroke === c.stroke && border === c.stroke);
      if (!ok) {
        const want = allowed.map((c) => `${c.fill}/${c.stroke}`).join(" or ");
        issues.push(`${id}: ${e.type} needs fill/stroke ${want} on both bioc:* and color:* attributes`);
      }
    }
    const size = minSize(e.type);
    if (size) {
      const [w, h, mode] = size;
      const width = Number(attr(m[2], "width"));
      const height = Number(attr(m[2], "height"));
      const bad = mode === "exact" ? width !== w || height !== h : width < w || height < h;
      if (bad) issues.push(`${id}: ${e.type} is ${width}x${height}, needs ${mode === "exact" ? "" : "at least "}${w}x${h}`);
    }
  }
  return issues;
}

async function renderBpmn(job) {
  const { convertAll } = await load("bpmn-to-image");
  const before = fs.existsSync(job.out) ? fs.statSync(job.out).mtimeMs : -1;
  await convertAll([{ input: job.input, outputs: [job.out] }], { footer: false, title: false });
  if (!fs.existsSync(job.out) || fs.statSync(job.out).mtimeMs === before) throw new Error("bpmn-to-image wrote no output");
}

// ---------------------------------------------------------------- use case

function lintUsecase(xml) {
  const issues = [];
  const subject = xml.match(/<subject\b([^>]*)>/);
  if (!subject || !(attr(subject[1], "id") || "").trim() || !(attr(subject[1], "name") || "").trim()) {
    issues.push('system boundary requires <subject id="..." name="..."> with non-empty id and name');
  }
  for (const m of xml.matchAll(/<actor\b([^>]*?)\/?>/g)) {
    const system = attr(m[1], "kind") === "system";
    const side = attr(m[1], "side");
    const want = system ? "right" : "left";
    if (side !== want) issues.push(`actor "${attr(m[1], "name")}": ${system ? 'kind="system"' : "human"} actors need side="${want}"`);
  }
  return issues;
}

async function renderUsecase(job, opts) {
  const use2case = await load("use2case");
  const render = use2case.render || use2case.default.render;
  let result;
  try {
    result = render(job.source, { theme: opts.theme, lenient: opts.lenient });
  } catch (err) {
    const details = Array.isArray(err.errors) ? `\n        ${err.errors.join("\n        ")}` : "";
    throw new Error(`${err.message || err}${details}`);
  }
  for (const w of result.warnings || []) job.issues.push(`use2case: ${w}`);
  if (opts.png) await writePng(result.svg, job.out);
  else fs.writeFileSync(job.out, result.svg, "utf8");
}

// ---------------------------------------------------------------- Mermaid

const norm = (t) =>
  t.replace(/<br\s*\/?>/gi, " ").replace(/&/g, "and").replace(/^\s*Modul\s+/i, "").replace(/\s+/g, " ").trim().toLowerCase();

/** "name" of the nearest metadata.json or meta.json marked "root": true above the file. */
function ownerModule(file) {
  for (let dir = path.dirname(file); dir !== path.dirname(dir); dir = path.dirname(dir)) {
    for (const filename of ["metadata.json", "meta.json"]) {
      const meta = path.join(dir, filename);
      if (!fs.existsSync(meta)) continue;
      try {
        const json = JSON.parse(fs.readFileSync(meta, "utf8"));
        if (json.root && json.name) return json.name;
      } catch {
        // not a root metadata file; keep walking up
      }
    }
  }
  return null;
}

/** Flowchart decision diamonds `ID{...}`. */
function gatewayIds(source) {
  const ids = new Set();
  for (const m of source.matchAll(/(?:^|[\s>|-])([A-Za-z_][\w-]*)\{(?!\{)/gm)) ids.add(m[1]);
  return ids;
}

function classLines(name, ids, color) {
  if (ids.size === 0) return "";
  return `\n    classDef ${name} fill:${color.fill},stroke:${color.stroke},color:#000000\n    class ${[...ids].join(",")} ${name}`;
}

/** Flowchart terminals: stadium `ID([...])` and circle `ID((...))`. */
function terminalIds(source) {
  const ids = new Set();
  for (const m of source.matchAll(/(?:^|[\s>|&-])([A-Za-z_][\w-]*)\((?:\[|\()/gm)) ids.add(m[1]);
  return ids;
}

const FLOW_SKIP = /^\s*(subgraph\b|end\s*$|direction\b|classDef\b|class\b|style\b|linkStyle\b|click\b|%%|flowchart\b|graph\b|---|config:|layout:)/;
const FLOW_ARROW = /\s*<?(?:-{2,}|={2,}|-\.+-)[>ox]?\s*(?:\|[^|]*\|\s*)?/;

/** Flowchart edges as [from, to] pairs, with chains (`A --> B --> C`) and `&` groups expanded. */
function flowEdges(source) {
  const edges = [];
  for (const raw of source.split("\n")) {
    if (FLOW_SKIP.test(raw)) continue;
    const parts = raw.replace(/"[^"]*"/g, '""').replace(/;\s*$/, "").split(FLOW_ARROW);
    if (parts.length < 2) continue;
    const ids = parts.map((p) => p.split("&").map((s) => (s.trim().match(/^[A-Za-z_][\w-]*/) || [])[0]).filter(Boolean));
    for (let i = 1; i < ids.length; i++) for (const from of ids[i - 1]) for (const to of ids[i]) edges.push([from, to]);
  }
  return edges;
}

/** First keyword after the optional frontmatter, e.g. flowchart, sequenceDiagram, stateDiagram-v2. */
function diagramType(source) {
  const body = source.replace(/^\s*---\s*\n[\s\S]*?\n---[^\n]*\n/, "");
  const line = body.split("\n").find((l) => l.trim() && !l.trim().startsWith("%%"));
  return line ? line.trim().split(/\s+/)[0] : "";
}

const ELK_TYPES = /^(flowchart|graph|stateDiagram(-v2)?|classDiagram|erDiagram)$/;

function lintMermaid(source, type, issues) {
  // `class` is ordinary syntax in a classDiagram; elsewhere it only assigns a style.
  const styling = type === "classDiagram" ? /^\s*(classDef|style|cssClass)\s/m : /^\s*(classDef|style|class)\s/m;
  if (styling.test(source)) issues.push("remove classDef, class and style lines; colors are applied by the renderer");
  if (/%%\{\s*init\s*:/i.test(source)) issues.push("remove %%{init}%% directives; theme and palette are controlled by the renderer");
  if (ELK_TYPES.test(type)) {
    const front = source.match(/^\s*---\s*\n([\s\S]*?)\n---/);
    if (!front || !/^\s*layout:\s*elk\s*$/m.test(front[1])) issues.push(`${type} must start with the ELK header (---, config:, layout: elk, ---)`);
  }
  if (type === "sequenceDiagram") {
    if (/^\s*actor\s+Sistem\b/m.test(source)) issues.push("declare the system as `participant Sistem as Sistem`, not as an actor");
    for (const m of source.matchAll(/^\s*([A-Za-z_]\w*)\s*([-<>x)+]{2,6})\s*([A-Za-z_]\w*)\s*:/gm)) {
      const arrow = m[2].replace(/[+-]$/, ""); // drop the activation marker of `->>+B`
      if (arrow !== "->>" && arrow !== "-->>") issues.push(`message ${m[1]} ${m[2]} ${m[3]}: use ->> for an action and -->> for a response`);
    }
  }
  if (type === "quadrantChart") {
    for (const m of source.matchAll(/^\s*(quadrant-[1-4])\s+(.+?)\s*$/gm)) {
      const [, key, label] = m;
      if (/[()]/.test(label)) issues.push(`${key} "${label}": remove parentheses () from quadrant labels`);
      if (label.length > 22) issues.push(`${key} "${label}" (${label.length} chars): keep quadrant labels at most 22 characters to prevent clipping`);
    }
  }
}

/**
 * Color flowchart nodes by role. Every flowchart gets gateway, database,
 * called-process (`[[...]]`) and start / end terminal colors. An architecture diagram (one with
 * `subgraph Platform`) also gets module and external system colors, and keeps
 * outside systems on the right: an edge pointing leftwards in that order
 * (`EXT --> Node`, `Main -.-> Other`) is laid out as `Node --- EXT` and its
 * arrowhead is moved back after rendering.
 */
function decorateMermaid(source, main, issues) {
  const type = diagramType(source);
  lintMermaid(source, type, issues);
  if (type !== "flowchart" && type !== "graph") return { source, reversed: [] };

  const architecture = /^\s*subgraph\s+Platform\b/m.test(source);
  if (architecture) {
    for (const m of source.matchAll(/\|[^|]*\bData\b[^|]*\|/gi)) issues.push(`edge label ${m[0]} must name the object without the word "Data"`);
  }

  const groups = {
    gateway: gatewayIds(source),
    main: new Set(),
    internal: new Set(),
    external: new Set(),
    database: new Set(),
    terminalStart: new Set(),
    terminalEnd: new Set(),
    calledProcess: new Set(),
  };
  for (const m of source.matchAll(/(?:^|[\s>|&-])([A-Za-z_][\w-]*)\[\[/gm)) groups.calledProcess.add(m[1]);
  const modules = [];
  for (const m of source.matchAll(/(?:^|[\s>|-])([A-Za-z_][\w-]*)\[(\()?"([^"]*)"/gm)) {
    const [, id, cylinder, label] = m;
    if (cylinder) groups.database.add(id);
    else if (!architecture) continue;
    else if (/^Modul\b/i.test(label)) {
      modules.push(label);
      groups[main && norm(label) === norm(main) ? "main" : "internal"].add(id);
    } else if (/^(Sistem|Layanan)\b/i.test(label)) groups.external.add(id);
  }
  if (modules.length && !main) issues.push('main module unknown: pass --main "<Nama Modul>"');
  else if (modules.length && groups.main.size === 0) issues.push(`no Modul label matches main module "${main}"`);

  const edges = flowEdges(source);
  const incoming = new Set(edges.map(([, to]) => to));
  const outgoing = new Set(edges.map(([from]) => from));
  for (const id of terminalIds(source)) {
    if (!incoming.has(id)) groups.terminalStart.add(id);
    else if (!outgoing.has(id)) groups.terminalEnd.add(id);
  }

  const backwards = (from, to) =>
    (groups.external.has(from) && !groups.external.has(to)) || (groups.main.has(from) && groups.internal.has(to));
  const reversed = [];
  source = source.replace(
    /^(\s*)([A-Za-z_][\w-]*)\s*(-->|-\.->)\s*(\|[^|]*\|)?\s*([A-Za-z_][\w-]*)\s*$/gm,
    (line, indent, from, arrow, label, to) => {
      if (!backwards(from, to)) return line;
      reversed.push([to, from]);
      return `${indent}${to} ${arrow === "-->" ? "---" : "-.-"}${label || ""} ${from}`;
    }
  );

  const colors = { gateway: PALETTE.gateway, ...COMPONENT, terminalStart: PALETTE.start, terminalEnd: PALETTE.end, calledProcess: PALETTE.called };
  let extra = Object.entries(groups).map(([name, ids]) => classLines(name, ids, colors[name])).join("");
  if (/^\s*subgraph\s+Modul\b/m.test(source)) {
    const c = COMPONENT.group;
    extra += `\n    style Modul fill:${c.fill},stroke:${c.stroke},stroke-dasharray:6 4`;
  }
  return { source: extra ? `${source.trimEnd()}${extra}\n` : source, reversed };
}

/**
 * Fit the viewBox to the drawn content plus a uniform margin. Sequence
 * lifelines are drawn to y=2000 by Mermaid, so they are first trimmed to end
 * just below the last message.
 */
function fitViewBox(svg, reversed) {
  return withPage(async (page) => {
    await page.setContent(`<!DOCTYPE html><html><body style="margin:0">${svg}</body></html>`);
    return page.evaluate(
      (margin, reversed) => {
        const root = document.querySelector("svg");
        for (const [from, to] of reversed) {
          for (const edge of root.querySelectorAll(`path[data-id^="L_${from}_${to}_"]`)) {
            const end = edge.getAttribute("marker-end") || "url(#my-svg_flowchart-v2-pointEnd)";
            edge.setAttribute("marker-start", end.replace("pointEnd", "pointStart"));
            edge.removeAttribute("marker-end");
          }
        }
        const lines = [...root.querySelectorAll("line")].filter((l) => +l.getAttribute("y2") >= 1000);
        lines.forEach((l) => (l.style.display = "none"));
        const content = root.getBBox();
        const bottom = content.y + content.height + 16;
        lines.forEach((l) => {
          l.setAttribute("y2", bottom);
          l.style.display = "";
        });
        const box = root.getBBox();
        const w = box.width + margin * 2;
        const h = box.height + margin * 2;
        root.setAttribute("viewBox", `${box.x - margin} ${box.y - margin} ${w} ${h}`);
        root.removeAttribute("height");
        root.setAttribute("width", "100%");
        root.style.maxWidth = `${w}px`;
        return new XMLSerializer().serializeToString(root);
      },
      MARGIN,
      reversed
    );
  });
}

async function renderMermaidJob(job, opts) {
  const { renderMermaid } = await load("@mermaid-js/mermaid-cli");
  const main = opts.main || ownerModule(job.input);
  const { source, reversed } = decorateMermaid(job.source, main, job.issues);
  const { data } = await renderMermaid(await browser(), source, "svg", {
    backgroundColor: "white",
    mermaidConfig: mermaidConfigFor(diagramType(job.source)),
  });
  const svg = await fitViewBox(Buffer.from(data).toString("utf8"), reversed);
  if (opts.png) await writePng(svg, job.out);
  else fs.writeFileSync(job.out, svg, "utf8");
}

// ---------------------------------------------------------------- main

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  if (opts.help || opts.inputs.length === 0) {
    console.log(USAGE);
    if (!opts.help) process.exitCode = 1;
    return;
  }
  const files = [...new Set(opts.inputs.flatMap((t) => discover(t)))].sort();
  if (files.length === 0) {
    console.log("No annotation.bpmn, annotation.xml or annotation.txt found.");
    process.exitCode = 1;
    return;
  }
  if (opts.png) fs.mkdirSync(opts.png, { recursive: true });

  const jobs = files.map((input, i) => {
    const source = fs.readFileSync(input, "utf8");
    const kind = KIND[path.extname(input).toLowerCase()];
    const issues =
      kind === "bpmn"
        ? lintBpmn(source, { strictCodes: opts.strictCodes })
        : kind === "usecase"
          ? lintUsecase(source)
          : [];
    return { input, kind, source, issues, out: outputFor(input, i, opts) };
  });

  let failed = 0;
  let lint = 0;
  try {
    for (const job of jobs) {
      try {
        if (job.kind === "bpmn") await renderBpmn(job);
        else if (job.kind === "usecase") await renderUsecase(job, opts);
        else await renderMermaidJob(job, opts);
        console.log(`OK    ${rel(job.input)} -> ${rel(job.out)}`);
      } catch (err) {
        failed++;
        console.log(`FAIL  ${rel(job.input)}: ${String(err.message || err).split("\n").slice(0, 6).join("\n")}`);
      }
      for (const issue of job.issues) console.log(`LINT    ${issue}`);
      lint += job.issues.length;
    }
  } finally {
    if (browserPromise) await (await browserPromise).close();
  }
  console.log(`\nRendered ${jobs.length - failed}/${jobs.length}, ${lint} lint issue(s).`);
  if (failed || lint) process.exitCode = 1;
}

if (require.main === module) {
  main().catch((err) => {
    console.error(`FAIL  ${err.message || err}`);
    process.exit(1);
  });
}

module.exports = { lintBpmn, lintUsecase, decorateMermaid, flowEdges, diagramType, discover };
