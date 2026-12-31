const fs = require("node:fs");
const vm = require("node:vm");
const { performance } = require("node:perf_hooks");

function run(file, iterations) {
  let source = fs.readFileSync(file, "utf8");
  if (source.includes("globalThis.AudioDuckVersion")) {
    const marker = source.indexOf("  const VOICE_ACTIVE");
    const start = source.lastIndexOf("(function (root)", marker);
    const end = source.indexOf("})(globalThis);", marker) + "})(globalThis);".length;
    if (marker < 0 || start < 0 || end < marker) throw Error("Detector module missing");
    source = source.slice(start, end);
  }
  let callback, layouts = 0, publications = 0;
  const buttons = Array.from({ length: 100 }, (_, i) => ({
    hidden: false, nodeType: 1, matches: () => true,
    getAttribute: name => name === "aria-label" ? (i === 0 ? "Dictate" : "Unrelated action") : null,
    getBoundingClientRect: () => { layouts++; return { width: 20, height: 20 }; }
  }));
  const doc = { documentElement: {}, querySelectorAll: () => buttons, addEventListener() {}, removeEventListener() {} };
  const win = { MutationObserver: class { constructor(cb) { callback = cb; } observe() {} disconnect() {} },
    addEventListener() {}, removeEventListener() {}, performance };
  const context = vm.createContext({ globalThis: null, setTimeout, clearTimeout, Date, Math });
  context.globalThis = context;
  vm.runInContext(source, context);
  const detector = new context.AudioDuckChat.ChatGPTDetector({ doc, win, getSettings: () => ({ enabled: true }),
    onStart() {}, onStop() {}, onState() { publications++; }, onError(error) { throw Error(error); } }).start();
  const start = performance.now(), cpu = process.cpuUsage();
  for (let i = 0; i < iterations; i++) callback([{ type: "attributes", target: buttons[99] }]);
  const elapsedMs = performance.now() - start, used = process.cpuUsage(cpu);
  detector.dispose();
  return { elapsedMs: +elapsedMs.toFixed(2), cpuMs: (used.user + used.system) / 1000, layouts, publications };
}
if (process.argv.length < 4) throw Error("Usage: node benchmark-detector.cjs baseline.user.js src/chatgpt-detector.js");
for (let repeat = 1; repeat <= 3; repeat++) {
  for (const [label, file] of [["before", process.argv[2]], ["after", process.argv[3]]])
    console.log(JSON.stringify({ repeat, label, ...run(file, 5000) }));
}
