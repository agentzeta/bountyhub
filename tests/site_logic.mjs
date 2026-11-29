import fs from 'node:fs';import vm from 'node:vm';
const html=fs.readFileSync('docs/index.html','utf8');const js=html.match(/<script>([\s\S]*)<\/script>/)[1];
class El{constructor(id){this.id=id;this.value='';this.innerHTML='';} }
const els=Object.fromEntries(['q','track','state','grid','export'].map(x=>[x,new El(x)]));
const document={getElementById:id=>els[id],createElement:()=>({click(){}})};const context={document,Blob:class{},URL:{createObjectURL:()=>''},console};vm.createContext(context);vm.runInContext(js,context);
if((els.grid.innerHTML.match(/<article/g)||[]).length!==3)throw Error('expected three sample cards');
els.q.value='GPU';vm.runInContext('render()',context);if((els.grid.innerHTML.match(/<article/g)||[]).length!==1)throw Error('search filter failed');
console.log('BountyHub filter logic: OK');
