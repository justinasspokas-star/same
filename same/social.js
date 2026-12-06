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
const DOUBLE_XP=200;
const doubleText=Object.freeze([["pizza","Think of a pizza topping."],["dog","Think of a name for a dog."],["cat","Think of a name for a cat."],["banana","Think of a food that goes well with banana."],["apple","Think of a dessert made with apples."],["basketball","Think of a famous basketball player."],["soccer","Think of a famous football player."],["beach","Think of something to bring to the beach."],["chocolate","Think of a flavour that goes well with chocolate."],["ice cream","Think of an ice cream flavour."],["car","Think of a car brand."],["movie","Think of a film genre."],["coffee","Think of something to eat with coffee."],["guitar","Think of a music genre to play on a guitar."],["space","Think of something you would take to space."],["red","Think of something that is red."],["blue","Think of something that is blue."],["green","Think of something that is green."],["travel","Think of a country you would visit."],["water","Think of an activity you can do in water."],["summer","Think of something to do in summer."],["winter","Think of something to do in winter."],["horse","Think of a name for a horse."],["school","Think of a school subject."],["book","Think of a book genre."]].map(Object.freeze));
const doubleEmoji=Object.freeze([["🍕","Pick a dinner you would cook."],["🍔","Pick a refreshing drink."],["🍟","Pick a snack for a movie."],["🍦","Pick a sweet treat."],["🍫","Pick a cake flavour."],["🍌","Pick a breakfast emoji."],["🍓","Pick a cake flavour."],["🐶","Pick an animal for your team mascot."],["🐱","Pick an animal you would love to talk to."],["🐬","Pick a sea creature."],["🐵","Pick a jungle animal."],["🐔","Pick a farm animal."],["🦁","Pick a jungle animal."],["🦋","Pick a tiny creature."],["🏀","Pick a piece of sports equipment."],["⚽","Pick a way to celebrate a goal."],["🎾","Pick a sport to try for the first time."],["✈️","Pick something to pack in a suitcase."],["🚗","Pick a dream holiday."],["🏖️","Pick a thing you find at the beach."],["🏔️","Pick an adventure emoji."],["🚀","Pick a companion for a space mission."],["🌙","Pick a night sky emoji."],["🌻","Pick a flower emoji."],["🎸","Pick a musical performance."],["🎤","Pick a dance party emoji."],["🎮","Pick a game for a rainy day."],["🎁","Pick your reaction to a surprise gift."],["🎉","Pick a celebration decoration."],["🤩","Pick a face for good news."],["😴","Pick a thing to do before bed."],["👻","Pick a fantasy creature."],["🪄","Pick a magical object to keep."]].map(Object.freeze));
function baseCount(questions,index){return questions.length-(index>=0?1:0)}
function baseRound(round,index){return round-(index>=0&&round>=index?1:0)}
function doubleCandidate({kind,questions,index,match,left,right,matcher,random=Math.random}){
 if(index>=0||!match||questions.length!==5||!['text','emoji'].includes(kind))return null;
 const pair=kind==='emoji'?doubleEmoji.find(([a,q])=>a===left&&a===right&&!questions.includes(q)):doubleText.find(([a,q])=>!questions.includes(q)&&matcher(left,a)&&matcher(right,a));
 return pair&&random()<.3?pair[1]:null;
}
function doubleReward(match,streak){return {points:match?DOUBLE_XP:0,streak,bonus:0,mystery:false}}
const social=Object.freeze({reactions,crazy,nickname,plan,applyPlan,DOUBLE_XP,doubleText,doubleEmoji,baseCount,baseRound,doubleCandidate,doubleReward});
if(typeof module==='object'&&module.exports)module.exports=social;else root.sameSocial=social;
})(typeof globalThis==='object'?globalThis:this);
