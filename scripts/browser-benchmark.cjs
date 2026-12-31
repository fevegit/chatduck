const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const baseline = fs.readFileSync(process.argv[2], "utf8");
const marker = baseline.indexOf("  const VOICE_ACTIVE");
const before = baseline.slice(baseline.lastIndexOf("(function (root)", marker),
  baseline.indexOf("})(globalThis);", marker) + "})(globalThis);".length);
if (marker < 0 || !before.startsWith("(function")) throw Error("Baseline detector missing");
const after = fs.readFileSync(path.join(__dirname, "../src/chatgpt-detector.js"), "utf8");
const html = `<!doctype html><meta charset="utf-8"><title>ChatDuck benchmark</title>
<pre id="result">Running</pre>
<script>
(async () => {
 const sources = await Promise.all(["/before","/after"].map(p => fetch(p).then(r => r.text())));
 const results = [];
 for (const tabs of [1,5,20]) for (let repeat=1;repeat<=3;repeat++) {
  for (let version=0;version<2;version++) {
   const frames=[], detectors=[]; let layouts=0, publications=0;
   const scope={}; new Function("globalThis",sources[version])(scope);
   for(let i=0;i<tabs;i++){
    const frame=document.createElement("iframe");
    frame.style.cssText="position:absolute;left:-10000px;width:800px;height:600px";
    document.body.append(frame); frames.push(frame);
    const win=frame.contentWindow, doc=win.document;
    doc.body.innerHTML=Array.from({length:100},(_,j)=>'<button aria-label="'+(j?'Share':'Dictate')+'">Action</button>').join("");
    const original=win.Element.prototype.getBoundingClientRect;
    win.Element.prototype.getBoundingClientRect=function(){layouts++;return original.call(this)};
    detectors.push(new scope.AudioDuckChat.ChatGPTDetector({doc,win,getSettings:()=>({enabled:true}),
      onStart(){},onStop(){},onState(){publications++},onError(e){throw Error(e)}}).start());
   }
   const start=performance.now(); const buttons=frames.map(f=>f.contentDocument.querySelectorAll("button")[99]);
   for(let n=0;n<40;n++){
    for(const button of buttons) button.title=String(n);
    await Promise.resolve();
   }
   const elapsedMs=performance.now()-start;
   results.push({tabs,repeat,version:version?"after":"before",elapsedMs:+elapsedMs.toFixed(2),layouts,publications});
   detectors.forEach(d=>d.dispose());frames.forEach(f=>f.remove());
  }
 }
 window.benchmarkResults=results; document.querySelector("#result").textContent=JSON.stringify(results,null,2);
})().catch(e=>{document.querySelector("#result").textContent=String(e);window.benchmarkError=String(e)});
</script>`;
http.createServer((req,res)=>{
 const body=req.url==="/before"?before:req.url==="/after"?after:req.url==="/"?html:null;
 if(body===null){res.writeHead(404);res.end();return}
 res.writeHead(200,{"Content-Type":req.url==="/"?"text/html; charset=utf-8":"text/javascript; charset=utf-8"});res.end(body);
}).listen(48740,"127.0.0.1",()=>console.log("Benchmark listening on 127.0.0.1:48740"));
