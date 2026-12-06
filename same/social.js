'use strict';
(function(root){
const reactions=Object.freeze(['😂','😮','❤️','👏']);
const crazy=Object.freeze(['Think of a job for a penguin.','Think of a silly name for a potato.','Think of a thing a robot should never cook.','Think of an animal that would make a terrible taxi driver.','Think of a funny thing to find in a treasure chest.','Think of a weird pizza topping.','Think of something a dinosaur would buy.','Think of a superhero power that would be almost useless.']);
function nickname(value,fallback){return typeof value==='string'?(value.trim().replace(/[\u0000-\u001f\u007f]/g,'').slice(0,24).trim()||fallback):fallback}
function plan(count,kind,theme,random=Math.random){
 const eligible=count===5&&(kind==='text'||kind==='emoji');
 const prediction=eligible&&random()<.2?1+Math.floor(random()*3):-1;
 const crazyRound=count===5&&kind==='text'&&theme==='random'&&random()<.3?1+Math.floor(random()*3):-1;
 return {prediction,crazyRound,crazyPrompt:crazyRound>=0?crazy[Math.floor(random()*crazy.length)]:null};
}
function applyPlan(questions,p){const q=[...questions];if(p.crazyRound>=0&&p.crazyRound<q.length&&!q.includes(p.crazyPrompt))q[p.crazyRound]=p.crazyPrompt;else if(p.crazyRound>=0)p.crazyRound=-1;return q}
const social=Object.freeze({reactions,crazy,nickname,plan,applyPlan});
if(typeof module==='object'&&module.exports)module.exports=social;else root.sameSocial=social;
})(typeof globalThis==='object'?globalThis:this);
