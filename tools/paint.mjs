import {createRequire} from 'module';import fs from 'fs';const {chromium}=createRequire('/opt/node-tools/')('playwright');
const b=await chromium.launch();const p=await b.newPage();await p.goto('file:///home/user/tools/paint.html');
const sv=async(n,...a)=>{const u=await p.evaluate(a=>make(...a),a);fs.writeFileSync('/home/user/oda/img/'+n+'.webp',Buffer.from(u.split(',')[1],'base64'))};
const w=process.argv.slice(2);
for(const k of['day','gold','night']){await sv('view-'+k,'view',k);await sv('cloud-'+k+'-0','sprite',k,0);await sv('cloud-'+k+'-1','sprite',k,1)}
await sv('room','room');
await p.setViewportSize({width:1500,height:1000});
await p.setContent(`<body style="margin:0;background:#48a;display:flex;flex-wrap:wrap">${['view-day','view-gold','view-night','cloud-day-0','cloud-gold-1','room'].map(n=>`<img height=${n=='room'?900:n[0]=='c'?200:480} src="data:image/webp;base64,${fs.readFileSync('/home/user/oda/img/'+n+'.webp').toString('base64')}">`).join('')}`);
await p.waitForTimeout(500);await p.screenshot({path:'/tmp/p.png',fullPage:true});await b.close();
