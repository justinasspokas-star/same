'use strict';
(function(root){
const stages=Object.freeze([
 {name:'Baby Brain',xp:0,description:'Every great connection starts somewhere.',color:'#F0E9FF'},
 {name:'Cool Brain',xp:500,description:'Looking cool on the same wavelength.',color:'#DDF8EF'},
 {name:'Super Brain',xp:2000,description:'Your connection has superpowers.',color:'#E8D9FF'},
 {name:'Legendary Brain',xp:5000,description:'A true legend of shared thoughts.',color:'#FFF0C8'}
].map(Object.freeze));
function stage(xp){const n=Number(xp);let i=0;for(let j=1;j<stages.length;j++)if(Number.isFinite(n)&&n>=stages[j].xp)i=j;return i}
function meter(xp){xp=Math.max(0,Number(xp)||0);const i=stage(xp),next=stages[i+1];return {index:i,percent:next?Math.min(100,(xp-stages[i].xp)/(next.xp-stages[i].xp)*100):100,remaining:next?Math.max(0,next.xp-xp):0}}
function art(index){const i=Math.max(0,Math.min(3,Number(index)||0))|0;
const cape=i>=2?'<path d="M66 97Q43 124 39 166Q92 180 121 150Q154 179 202 159Q188 117 171 96Z" fill="#8950DF" stroke="#28134F" stroke-width="4"/><path d="M75 110Q60 139 57 160M160 111Q177 139 180 158" fill="none" stroke="#BDA0F4" stroke-width="4" stroke-linecap="round"/>':'';
const crown=i===3?'<path d="M84 34L77 10L103 24L120 5L137 24L164 10L156 34Z" fill="#FFD447" stroke="#28134F" stroke-width="3.5" stroke-linejoin="round"/><circle cx="120" cy="21" r="4" fill="#8950DF"/>':'';
const cap=i===0?'<path d="M84 42Q117 26 151 42" stroke="#FFF1FA" stroke-width="6" stroke-linecap="round" fill="none"/>':'';
const badge=i>=2?'<path d="M121 126l5 8 9 2-7 7 1 10-8-5-9 5 2-10-7-7 9-2Z" fill="#FFD447" stroke="#28134F" stroke-width="2.5"/>':'';
const shoes=i>=1?'#24C5A3':'#F39CAF';
return '<svg viewBox="0 0 240 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false"><ellipse cx="120" cy="181" rx="72" ry="9" fill="#28134F" opacity=".10"/>'+cape+'<g stroke="#28134F" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M82 124q-22 12-29 24M159 124q22 12 29 24M101 146l-5 20M140 146l5 20" fill="none"/><circle cx="51" cy="150" r="8" fill="#F39CAF"/><circle cx="189" cy="150" r="8" fill="#F39CAF"/><path d="M96 164q-13-2-22 8q-2 7 11 8h19q5-2 1-13Z" fill="'+shoes+'"/><path d="M144 164q13-2 22 8q2 7-11 8h-19q-5-2-1-13Z" fill="'+shoes+'"/><path d="M120 43c-13-18-36-14-46 1-21-3-38 12-36 32-13 12-12 33 2 44-1 18 17 31 34 29 11 14 31 16 46 5 15 11 35 9 46-5 17 2 35-11 34-29 14-11 15-32 2-44 2-20-15-35-36-32-10-15-33-19-46-1Z" fill="#F39CAF"/><path d="M120 43v18m0 71v22M74 44q17 2 20 17M38 76q17-6 28 7M40 120q17-10 33 2M74 149q-4-16 12-23M166 44q-17 2-20 17M202 76q-17-6-28 7M200 120q-17-10-33 2M166 149q4-16-12-23" stroke="#C45C87" fill="none" stroke-width="3.5"/>'+cap+'<path d="M53 88l17 4m117-4-17 4M111 93q9-7 18 0" fill="none" stroke-width="5"/><path d="M69 83h43v15q0 18-21 18T69 98Z M128 83h43v15q0 18-21 18t-22-18Z" fill="#28134F"/><path d="M77 91l10-4m49 4 10-4" stroke="#FFF" opacity=".8" stroke-width="3"/><path d="M108 122q12 11 24 0" fill="none"/></g>'+badge+crown+'</svg>';
}
const mascot=Object.freeze({stages,stage,meter,art});
if(typeof module==='object'&&module.exports)module.exports=mascot;else root.sameMascot=mascot;
})(typeof globalThis==='object'?globalThis:this);
