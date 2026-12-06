const {test}=require('node:test');
const assert=require('node:assert/strict');
const {spawn}=require('node:child_process');
const net=require('node:net');
test('private multiplayer: five rounds, secrecy and correct scoring',async()=>{
 const socket=net.createServer();await new Promise(r=>socket.listen(0,'127.0.0.1',r));const port=socket.address().port;await new Promise(r=>socket.close(r));
 const child=spawn(process.execPath,['server.js'],{env:{...process.env,PORT:String(port)},stdio:['ignore','pipe','pipe']});
 try{
 await new Promise((resolve,reject)=>{const t=setTimeout(()=>reject(Error('server did not start')),5000);child.stdout.once('data',()=>{clearTimeout(t);resolve()});child.once('error',reject);child.once('exit',()=>reject(Error('server exited')))});
 const url=`http://127.0.0.1:${port}`;
 const post=async(action,body={})=>{const r=await fetch(`${url}/api/${action}`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});return [r.status,await r.json()]};
 assert.equal((await fetch(url+'/health')).status,200);assert.equal((await fetch(url+'/')).status,200);assert.equal((await fetch(url+'/hero.webp')).status,200);
 const [status,a]=await post('create');assert.equal(status,200);const room=a.room;const [,b]=await post('join',{room});const call=(action,token,extra={})=>post(action,{room,token,...extra});
 assert.equal((await post('join',{room}))[0],409);assert.equal((await call('state','wrong'))[0],403);
 for(let round=0;round<5;round++){
  const [,s1]=await call('answer',a.token,{round,answer:'Pizza'});assert.equal(s1.ownReady,true);assert.equal(s1.otherAnswer,undefined);
  const [,s2]=await call('state',b.token);assert.equal(s2.otherAnswer,undefined);assert.equal(s2.otherReady,true);
  const [,s3]=await call('reveal',b.token,{round});assert.equal(s3.phase,'answer');
  const [,ready]=await call('answer',b.token,{round,answer:round===4?'Pasta':'pizza'});assert.equal(ready.phase,'ready');assert.equal(ready.otherAnswer,undefined);
  const [,revealed]=await call('reveal',a.token,{round});assert.equal(revealed.phase,'revealed');assert.equal(revealed.match,round!==4);assert.equal(revealed.points,round===4?0:100);
  const [,repeat]=await call('reveal',b.token,{round});assert.equal(repeat.score,revealed.score);
  await call('next',a.token,{round});const [,next]=await call('next',b.token,{round});assert.equal(next.phase,round===4?'end':'answer');if(round===4){assert.equal(next.score,400);assert.equal(next.matches,4)}
 }
 }finally{child.kill()}
});
