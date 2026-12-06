'use strict';
(function(root){
const challenges=Object.freeze([
 {id:'friends',icon:'🤝',name:'Best Friend Challenge',theme:'friends',text:'Can you get 5 matches with your best friend?'},
 {id:'couples',icon:'❤️',name:'Couples Challenge',theme:'couples',text:'Can you get 5 matches with your partner?'},
 {id:'family',icon:'👨‍👩‍👧‍👦',name:'Family Challenge',theme:'family',text:'Can you get 5 matches with someone in your family?'},
 {id:'funny',icon:'😂',name:'Funny Challenge',theme:'funny',text:'Can you get 5 matches on the silliest questions?'},
 {id:'sports',icon:'🏀',name:'Sports Challenge',theme:'sports',text:'Can you get 5 matches with a teammate?'}
].map(Object.freeze));
const accessories=Object.freeze([
 {id:'classic',icon:'🕶️',name:'Classic Look',xp:0,bg:'#F0E9FF'},
 {id:'gold',icon:'✨',name:'Golden Glasses',xp:1000,bg:'#FFF0C8'},
 {id:'dj',icon:'🎧',name:'DJ Brain',xp:3000,bg:'#DDF8EF'},
 {id:'ninja',icon:'🥷',name:'Ninja Brain',xp:7500,bg:'#E8D9FF'},
 {id:'astro',icon:'🚀',name:'Astronaut Brain',xp:10000,bg:'#DCEAFF'},
 {id:'robot',icon:'🤖',name:'Robot Brain',xp:20000,bg:'#E3EBF3'},
 {id:'alien',icon:'👽',name:'Alien Brain',xp:50000,bg:'#D9F8ED'}
].map(Object.freeze));
function challenge(id){return challenges.find(c=>c.id===id)||null}
function accessory(id){return accessories.find(a=>a.id===id)||accessories[0]}
function canEquip(id,xp){return accessories.some(a=>a.id===id&&Number(xp)>=a.xp)}
function equipped(id,xp){return canEquip(id,xp)?id:'classic'}
function newlyUnlocked(before,after){return accessories.filter(a=>a.xp>before&&a.xp<=after).map(a=>a.id)}
const api=Object.freeze({challenges,accessories,challenge,accessory,canEquip,equipped,newlyUnlocked});
if(typeof module==='object'&&module.exports)module.exports=api;else root.sameCollectibles=api;
})(typeof globalThis==='object'?globalThis:this);
