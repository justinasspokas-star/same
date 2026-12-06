'use strict';
(function(root){
const mindPrompts=Object.freeze(['Favourite food?','Favourite colour?','Favourite animal?','Favourite sport?','Dream holiday destination?','Favourite ice cream flavour?','Favourite season?','Favourite movie?','Favourite fruit?','Favourite hobby?','Favourite drink?','Favourite dessert?','Favourite breakfast?','Favourite board game?','Favourite music genre?','Favourite place to relax?','Favourite pizza topping?','Favourite flower?','Favourite snack?','Dream superpower?','Favourite day of the week?','Favourite way to travel?','Favourite subject at school?','Favourite musical instrument?','Favourite outdoor activity?','Favourite weather?','Favourite type of sandwich?','Favourite cartoon character?','Favourite emoji?','Favourite sweet treat?']);
function customQuestions(value){if(!Array.isArray(value)||value.length<1||value.length>5||value.some(q=>typeof q!=='string'))return null;const clean=value.map(q=>q.trim());if(clean.some(q=>!q||q.length>120||/[\r\n]/.test(q))||new Set(clean.map(q=>q.toLowerCase())).size!==clean.length)return null;return clean}
function target(round){return round%2}
function mindReward(match,previousStreak){return {points:match?150:0,streak:match?previousStreak+1:0,bonus:0,mystery:false}}
function partyPoints(answers,match){const scores=answers.map(()=>0);for(let i=0;i<answers.length;i++)for(let j=i+1;j<answers.length;j++)if(match(answers[i],answers[j])){scores[i]++;scores[j]++}return scores}
const modes=Object.freeze({mindPrompts,customQuestions,target,mindReward,partyPoints});
if(typeof module==='object'&&module.exports)module.exports=modes;else root.sameModes=modes;
})(typeof globalThis==='object'?globalThis:this);
