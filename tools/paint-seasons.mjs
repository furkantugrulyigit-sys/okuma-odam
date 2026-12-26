import {createRequire} from 'module';import fs from 'fs';const {chromium}=createRequire('/opt/node-tools/')('playwright');
const b=await chromium.launch();const p=await b.newPage();await p.goto('file:///home/user/tools/paint.html');
const sv=async(n,...a)=>{const u=await p.evaluate(a=>make(...a),a);fs.writeFileSync('/home/user/oda/img/'+n+'.webp',Buffer.from(u.split(',')[1],'base64'))};
const w=process.argv.slice(2);
for(const se of['spring','autumn','winter'])for(const k of['day','gold','night'])await sv(`view-${se}-${k}`,'view',k,se);
await p.setViewportSize({width:1200,height:1000});await p.setContent(`<body style="margin:0;display:flex;flex-wrap:wrap">${['spring','autumn','winter'].flatMap(s=>['day','gold','night'].map(k=>`<img width=290 src="data:image/webp;base64,${fs.readFileSync(`/home/user/oda/img/view-${s}-${k}.webp`).toString('base64')}">`)).join('')}`);await p.waitForTimeout(300);await p.screenshot({path:'/tmp/p.png'});await b.close();
