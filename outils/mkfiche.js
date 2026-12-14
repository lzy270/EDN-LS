const { chromium } = require('playwright');
(async()=>{const [,,src,out]=process.argv;const b=await chromium.launch();const p=await b.newPage();await p.goto('file://'+require('path').resolve(src));await p.pdf({path:out,format:'A4',printBackground:true,preferCSSPageSize:true});await b.close();})();
