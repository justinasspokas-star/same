const {test}=require('node:test');
const assert=require('node:assert/strict');
const {spawn}=require('node:child_process');
const net=require('node:net');
const matchThoughts=require('./match.js');
const prompts=require('./prompts.js');
const rules=require('./rules.js');
const mascot=require('./mascot.js');
const extras=require('./extras.js');
test('emoji catalogue and records',()=>{assert.equal(extras.emojiPrompts.length,20);for(const q of extras.emojiPrompts){const o=extras.options(q);assert.equal(new Set(o).size,8);assert.ok(extras.validEmoji(q,o[0]));assert.equal(extras.validEmoji(q,'banana'),false)}let a=extras.records({}, {kind:'classic',total:800,bestStreak:5,count:5,matches:5});assert.equal(a.records.bestClassic,800);assert.equal(a.records.perfectGames,1);assert.equal(a.records.bestStreak,5);let b=extras.records(a.records,{kind:'quick',total:100,bestStreak:1,count:1,matches:1});assert.equal(b.records.bestQuick,100);assert.equal(b.records.bestStreak,5);assert.equal(b.records.perfectGames,1)});
test('mascot evolution boundaries and progress',()=>{for(const [xp,index] of [[0,0],[499,0],[500,1],[1999,1],[2000,2],[4999,2],[5000,3],[99999,3],[-1,0]])assert.equal(mascot.stage(xp),index);assert.equal(mascot.meter(250).percent,50);assert.equal(mascot.meter(1250).remaining,750);assert.equal(mascot.meter(5000).percent,100);assert.equal(new Set(mascot.stages.map((_,i)=>mascot.art(i))).size,4)});
test('scoring: combo, final mystery card, reset and quick match',()=>{let streak=0,total=0;for(let i=0;i<5;i++){const r=rules.scoreRound(true,streak,i,5);streak=r.streak;total+=r.points;assert.equal(r.points,[100,100,300,100,200][i]);}assert.equal(total,800);assert.equal(rules.scoreRound(false,2,4,5).streak,0);assert.equal(rules.scoreRound(true,0,0,1).points,100)});
test('300 unique universal prompts',()=>{assert.equal(prompts.length,300);assert.equal(new Set(prompts).size,300);assert.ok(prompts.every(p=>typeof p==='string'&&p.endsWith('.')))});
const matchingCases=[["banana","banan",true],["basket","basketball",true],["Bananas","banana",true],["basket ball","basketball",true],["basetball","basketball",false],["piza","pizza",true],["PIZZA!","pizza",true],["gray","grey",true],["dog","dogs",true],["horse","house",false],["cat","bat",false],["pear","peach",false],["apple","apply",false],["pizza","pasta",false],["Austria","Australia",false],["Sweden","Switzerland",false],["1","one",true],["1","10",false],["not pizza","pizza",false],["beach","peach",false],["chiken","chicken",true],["chocolat","chocolate",true],["football","american football",false],["","",false],["basketball","basketbal",true]];
test('smart matching: typos, aliases, plurals and distinct concepts',()=>{for(const [a,b,expected] of matchingCases){assert.equal(matchThoughts(a,b),expected,`${a} / ${b}`);assert.equal(matchThoughts(b,a),expected,`${b} / ${a}`)}});
test('private spelling suggestions: unique corrections, no ambiguous guesses or valid-word replacement',()=>{for(const [input,expected] of [["banan","banana"],["bana","banana"],["piza","pizza"],["basketbal","basketball"],["chiken","chicken"],["chocolat","chocolate"],["banana",""],["basket",""],["house",""],["cat",""],["",""],["ba",""],["basetball",""],["not pizza",""],["BanAn","banana"],["gray",""],["apple",""],["<script>",""],["peach",""]]){assert.equal(matchThoughts.suggest(input),expected,input)}});
test('private multiplayer: five rounds, secrecy and correct scoring',async()=>{
 const socket=net.createServer();await new Promise(r=>socket.listen(0,'127.0.0.1',r));const port=socket.address().port;await new Promise(r=>socket.close(r));
 const child=spawn(process.execPath,['server.js'],{env:{...process.env,PORT:String(port)},stdio:['ignore','pipe','pipe']});
 try{
 await new Promise((resolve,reject)=>{const t=setTimeout(()=>reject(Error('server did not start')),5000);child.stdout.once('data',()=>{clearTimeout(t);resolve()});child.once('error',reject);child.once('exit',()=>reject(Error('server exited')))});
 const url=`http://127.0.0.1:${port}`;
 const post=async(action,body={})=>{const r=await fetch(`${url}/api/${action}`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});return [r.status,await r.json()]};
 assert.equal((await fetch(url+'/health')).status,200);assert.equal((await fetch(url+'/')).status,200);assert.equal((await fetch(url+'/hero.webp')).status,200);assert.equal((await fetch(url+'/match.js')).status,200);assert.equal((await fetch(url+'/prompts.js')).status,200);assert.equal((await fetch(url+'/rules.js')).status,200);assert.equal((await fetch(url+'/mascot.js')).status,200);assert.equal((await fetch(url+'/extras.js')).status,200);
 const [status,a]=await post('create');assert.equal(status,200);const room=a.room;const [,b]=await post('join',{room});const call=(action,token,extra={})=>post(action,{room,token,...extra});
 assert.equal((await post('join',{room}))[0],409);assert.equal((await call('state','wrong'))[0],403);
 for(let round=0;round<5;round++){
  const [,s1]=await call('answer',a.token,{round,answer:['banana','basket','Pizza','gray','Pizza'][round]});assert.equal(s1.ownReady,true);assert.equal(new Set(s1.questions).size,5);assert.ok(s1.questions.every(q=>prompts.includes(q)));assert.equal(s1.otherAnswer,undefined);
  const [,s2]=await call('state',b.token);assert.equal(s2.otherAnswer,undefined);assert.equal(s2.otherReady,true);
  const [,s3]=await call('reveal',b.token,{round});assert.equal(s3.phase,'answer');
  const [,ready]=await call('answer',b.token,{round,answer:['banan','basketball','pizza','grey','Pasta'][round]});assert.equal(ready.phase,'ready');assert.equal(ready.otherAnswer,undefined);
  const [,revealed]=await call('reveal',a.token,{round});assert.equal(revealed.phase,'revealed');assert.equal(revealed.match,round!==4);assert.equal(revealed.points,[100,100,300,100,0][round]);
  const [,repeat]=await call('reveal',b.token,{round});assert.equal(repeat.score,revealed.score);
  await call('next',a.token,{round});const [,next]=await call('next',b.token,{round});assert.equal(next.phase,round===4?'end':'answer');if(round===4){assert.equal(next.score,600);assert.equal(next.matches,4)}
 }
 const [invalid]=await post('create',{rounds:2});assert.equal(invalid,400);
 const [,qa]=await post('create',{rounds:1});const [,qb]=await post('join',{room:qa.room});const qcall=(action,token,extra={})=>post(action,{room:qa.room,token,...extra});const [,qs]=await qcall('state',qa.token);assert.equal(qs.questions.length,1);await qcall('answer',qa.token,{round:0,answer:'banana'});await qcall('answer',qb.token,{round:0,answer:'banan'});const [,qr]=await qcall('reveal',qa.token,{round:0});assert.equal(qr.points,100);assert.equal(qr.mystery,false);await qcall('next',qa.token,{round:0});const [,qe]=await qcall('next',qb.token,{round:0});assert.equal(qe.phase,'end');assert.equal(qe.score,100);
 const [,ea]=await post('create',{rounds:5,kind:'emoji'});const [,eb]=await post('join',{room:ea.room});const ec=(action,token,extra={})=>post(action,{room:ea.room,token,...extra});const [,es]=await ec('state',ea.token);assert.equal(es.kind,'emoji');assert.equal(es.questions.length,5);assert.ok(es.questions.every(q=>extras.emojiPrompts.includes(q)));for(let i=0;i<5;i++){const opts=extras.options(es.questions[i]);assert.equal((await ec('answer',ea.token,{round:i,answer:'banana'}))[0],400);const [,hidden]=await ec('answer',ea.token,{round:i,answer:opts[0]});assert.equal(hidden.otherAnswer,undefined);await ec('answer',eb.token,{round:i,answer:opts[0]});const [,er]=await ec('reveal',ea.token,{round:i});assert.equal(er.match,true);assert.equal(er.bestStreak,i+1);await ec('next',ea.token,{round:i});const [,en]=await ec('next',eb.token,{round:i});if(i===4){assert.equal(en.phase,'end');assert.equal(en.score,800);assert.equal(en.hadCombo,true);assert.equal(en.hadMystery,true)}}
 }finally{child.kill()}
});
