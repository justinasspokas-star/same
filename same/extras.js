'use strict';
(function(root){
const cards=[["How do you feel today?",["😀","😎","😴","🥳","🤔","😍","😅","😌"]],["Pick a food emoji.",["🍕","🍔","🍟","🍣","🌮","🍝","🥗","🍜"]],["Pick an animal emoji.",["🐶","🐱","🐼","🦁","🐸","🐰","🐵","🦊"]],["Pick a travel emoji.",["✈️","🚗","🚆","🚢","🚲","🚌","🚀","🛵"]],["Pick your weekend mood.",["😴","🥳","😎","🏖️","🍿","🎮","📚","🏃"]],["Pick a weather emoji.",["☀️","🌧️","❄️","🌈","⛅","⛈️","🌬️","🌫️"]],["Pick a sweet treat.",["🍦","🍩","🍪","🍫","🧁","🍰","🍬","🍭"]],["Pick a sport emoji.",["⚽","🏀","🎾","🏐","🏓","🏸","🥊","🏊"]],["Pick a fruit emoji.",["🍎","🍌","🍓","🍇","🍉","🍍","🍑","🥝"]],["Pick a place to relax.",["🏖️","🏔️","🏕️","🏡","🌳","🛋️","🏝️","🛁"]],["Pick a music emoji.",["🎸","🎹","🥁","🎤","🎧","🎷","🎻","🎺"]],["Pick a colour heart.",["❤️","🧡","💛","💚","💙","💜","🩷","🤍"]],["Pick a sea creature.",["🐬","🐳","🐠","🐙","🦀","🦈","🐢","🦑"]],["Pick a party emoji.",["🎈","🎉","🎂","🎁","🪩","🎵","🥳","🍿"]],["Pick a breakfast emoji.",["🥞","🧇","🍳","🥐","🍞","🥣","🍌","🍓"]],["Pick a space emoji.",["🚀","🌙","🪐","⭐","☀️","🌍","🛸","👽"]],["Pick a funny face.",["😂","🤪","😜","🤣","🙃","😝","😬","😛"]],["Pick a flower emoji.",["🌻","🌷","🌹","🌼","🌸","🪻","🪷","💐"]],["Pick an adventure emoji.",["🧗","🏄","🚵","⛷️","🏕️","🛶","🏔️","🏝️"]],["Pick a magic emoji.",["✨","🪄","🔮","🦄","🧙","🧚","🐉","🌟"]]];

const table=new Map(cards.map(([q,options])=>[q,Object.freeze(options)]));
const emojiPrompts=Object.freeze(cards.map(([q])=>q));
function options(q){return table.get(q)||Object.freeze([])}
function validEmoji(q,value){return options(q).includes(value)}
function records(old,game){
 const r=Object.assign({bestClassic:0,bestQuick:0,bestEmoji:0,bestMind:0,bestCustom:0,bestStreak:0,perfectGames:0},old||{});
 const changed=[];
 const key=game.kind==='mind'?'bestMind':game.kind==='custom'?'bestCustom':game.kind==='emoji'?'bestEmoji':game.kind==='classic'?'bestClassic':game.kind==='quick'?'bestQuick':null;
 if(key&&game.total>r[key]){r[key]=game.total;changed.push(key)}
 if(game.bestStreak>r.bestStreak){r.bestStreak=game.bestStreak;changed.push('bestStreak')}
 if(game.count===5&&game.matches===5)r.perfectGames++;
 return {records:r,changed};
}
const extra=Object.freeze({emojiPrompts,options,validEmoji,records});
if(typeof module==='object'&&module.exports)module.exports=extra;else root.sameExtras=extra;
})(typeof globalThis==='object'?globalThis:this);
