'use strict';
(function(root){
function isMystery(round,count){return count===5&&round===4}
function scoreRound(match,previousStreak,round,count){
 const streak=match?previousStreak+1:0;
 const mystery=isMystery(round,count);
 const bonus=match&&streak===3?200:0;
 const base=match?(mystery?200:100):0;
 return {points:base+bonus,streak,bonus,mystery};
}
const rules=Object.freeze({isMystery,scoreRound});
if(typeof module==='object'&&module.exports)module.exports=rules;else root.sameRules=rules;
})(typeof globalThis==='object'?globalThis:this);
