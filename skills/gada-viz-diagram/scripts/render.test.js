const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const os = require("node:os");
const { lintBpmn, lintUsecase, decorateMermaid, diagramType, discover } = require("./render.js");

const EXAMPLES = path.resolve(__dirname, "../examples");

test("all bundled BPMN examples pass default and strict-codes linting", () => {
  for (const name of ["bpmn-level-0.bpmn", "bpmn-process.bpmn"]) {
    const xml = fs.readFileSync(path.join(EXAMPLES, name), "utf8");
    assert.deepEqual(lintBpmn(xml), [], `${name} failed default lint`);
    assert.deepEqual(lintBpmn(xml, { strictCodes: true }), [], `${name} failed strict-codes lint`);
  }
});

test("lintBpmn allows generic pool names by default and enforces codes with strictCodes", () => {
  const generic = `
    <bpmn:collaboration id="C1"><bpmn:participant id="P1" name="Alur Penanganan Tiket" /></bpmn:collaboration>
    <bpmn:process id="Proc1">
      <bpmn:userTask id="T1" name="Verifikasi Tiket" />
      <bpmn:exclusiveGateway id="G1" name="Tiket Valid?" />
    </bpmn:process>
    <bpmndi:BPMNShape id="S1" bpmnElement="T1" bioc:stroke="#0D4372" bioc:fill="#BBDEFB" color:background-color="#BBDEFB" color:border-color="#0D4372"><dc:Bounds x="0" y="0" width="160" height="80" /></bpmndi:BPMNShape>
    <bpmndi:BPMNShape id="S2" bpmnElement="G1" bioc:stroke="#6B3C00" bioc:fill="#FFE0B2" color:background-color="#FFE0B2" color:border-color="#6B3C00"><dc:Bounds x="0" y="0" width="50" height="50" /></bpmndi:BPMNShape>
  `;
  assert.deepEqual(lintBpmn(generic), []);
  const strict = lintBpmn(generic, { strictCodes: true });
  assert.equal(strict.length, 2);
});

test("bundled use case example passes linting and allows custom subject names", () => {
  const xml = fs.readFileSync(path.join(EXAMPLES, "usecase.xml"), "utf8");
  assert.deepEqual(lintUsecase(xml), []);
  const custom = `<diagram title="Portal"><actor id="u" name="Pengguna" side="left"/><actor id="s" name="Layanan Email" kind="system" side="right"/><subject id="portal" name="Portal Layanan"><usecase id="uc1" name="Kirim Tiket"/></subject></diagram>`;
  assert.deepEqual(lintUsecase(custom), []);
});

test("all bundled Mermaid examples pass lint and decoration", () => {
  const checks = [
    ["flowchart.txt", null, "flowchart"],
    ["integration-architecture.txt", "Penagihan", "flowchart"],
    ["integration-flow.txt", null, "flowchart"],
    ["sequence.txt", null, "sequenceDiagram"],
    ["state.txt", null, "stateDiagram-v2"],
  ];
  for (const [name, main, expectedType] of checks) {
    const src = fs.readFileSync(path.join(EXAMPLES, name), "utf8");
    assert.equal(diagramType(src), expectedType);
    const issues = [];
    const { source } = decorateMermaid(src, main, issues);
    assert.deepEqual(issues, [], `${name} reported lint issues`);
    assert.ok(source.length > 0);
  }
});

test("lintMermaid catches long or parenthesized quadrantChart labels", () => {
  const bad = [
    "quadrantChart",
    "  quadrant-1 Tangani Segera dengan Kendali Ketat",
    "  quadrant-2 Siaga (Darurat)",
    "  quadrant-3 Pantau Berkala",
    "  quadrant-4 Benahi Prosedur",
  ].join("\n");
  const issues = [];
  decorateMermaid(bad, null, issues);
  assert.equal(issues.length, 2);
  const good = [
    "quadrantChart",
    "  quadrant-1 Tangani Segera",
    "  quadrant-2 Siapkan Darurat",
    "  quadrant-3 Pantau Berkala",
    "  quadrant-4 Benahi Prosedur",
  ].join("\n");
  const okIssues = [];
  decorateMermaid(good, null, okIssues);
  assert.deepEqual(okIssues, []);
});

test("discover accepts .mmd files and lintMermaid rejects %%{init}%% overrides and trailing Data edge labels", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "gada-viz-diagram-"));
  try {
    const mmd = path.join(dir, "preview.mmd");
    fs.writeFileSync(mmd, "pie\n  \"Valid\" : 80\n  \"Revisi\" : 20\n", "utf8");
    assert.deepEqual(discover(mmd), [mmd]);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }

  const initIssues = [];
  decorateMermaid('%%{init: {"theme": "forest"}}%%\npie\n  "A" : 10', null, initIssues);
  assert.equal(initIssues.length, 1);

  const arch = [
    "---",
    "config:",
    "  layout: elk",
    "---",
    "flowchart LR",
    '  subgraph Platform["Platform"]',
    '    subgraph Modul["Internal"]',
    '      M1["Modul Penagihan"]',
    "    end",
    "  end",
    '  Ext["Sistem ERP"]',
    '  M1 -->|"Sinkronisasi Data"| Ext',
  ].join("\n");
  const archIssues = [];
  decorateMermaid(arch, "Penagihan", archIssues);
  assert.equal(archIssues.length, 1);
});
