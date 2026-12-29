const { spawn } = require("child_process");
const fs = require("fs"), path = require("path"), http = require("http");
const url = process.argv[2], outDir = process.cwd(), PORT = 9333 + Math.floor(Math.random() * 500);
const edge = "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";
const child = spawn(edge, ["--headless=new", "--disable-gpu", "--hide-scrollbars", "--remote-debugging-port=" + PORT, "--user-data-dir=" + path.join(outDir, "cdp-profile-" + PORT), "--window-size=1280,900", "about:blank"], { stdio: "ignore" });
const getJson = (u) => new Promise((res, rej) => http.get(u, (r) => { let d = ""; r.on("data", (c) => d += c); r.on("end", () => res(JSON.parse(d))); }).on("error", rej));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
(async () => {
  let targets = null;
  for (let i = 0; i < 40 && !targets; i++) { await sleep(250); try { targets = await getJson(`http://127.0.0.1:${PORT}/json`); } catch (e) {} }
  if (!targets) { console.log("FAIL"); child.kill(); process.exit(1); }
  const ws = new WebSocket(targets.find((t) => t.type === "page").webSocketDebuggerUrl);
  await new Promise((r) => { ws.onopen = r; });
  let id = 0; const pending = {};
  ws.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id && pending[d.id]) { pending[d.id](d); delete pending[d.id]; } };
  const send = (method, params = {}) => new Promise((r) => { const i = ++id; pending[i] = r; ws.send(JSON.stringify({ id: i, method, params })); });
  const evaluate = async (e) => { const r = await send("Runtime.evaluate", { expression: e, returnByValue: true }); return r && r.result ? r.result.result.value : JSON.stringify(r); };
  await send("Page.enable");
  await send("Emulation.setDeviceMetricsOverride", { width: 1280, height: 900, deviceScaleFactor: 1, mobile: false });
  await send("Page.navigate", { url });
  await sleep(4000);
  console.log('url:', url);
  console.log('sections:', await evaluate("document.querySelectorAll('main > section').length"));
  console.log('active:', await evaluate("(function(){var a=document.querySelectorAll('main > section.active');return a.length+' '+(a[0]?a[0].id:'');})()"));
  console.log('visible:', await evaluate("Array.from(document.querySelectorAll('main > section')).filter(s=>s.offsetParent!==null).map(s=>s.id).join(',')"));
  const r = await send("Page.captureScreenshot", { format: "png" });
  fs.writeFileSync(path.join(outDir, "_live.png"), Buffer.from(r.result.data, "base64"));
  ws.close(); child.kill();
})();
