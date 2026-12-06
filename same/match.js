'use strict';
(function(root){
const matchThoughts=(function buildMatcher(){
 const norm=s=>String(s??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim().replace(/[.!?,;:]+$/g,'').replace(/[\s-]+/g,' ').replace(/^(?:a|an|the) /,'').trim();
 const groups=`banana|bananas|banan|platano|platanos
basketball|basket ball|basket|bball|b ball|baloncesto
soccer|football|futbol
tennis
volleyball|volley ball
baseball|base ball
ping pong|table tennis
cycling|biking
running|jogging
swimming
hiking
skiing
skating
boxing
golf
rugby
hockey
american football
handball
badminton
apple|apples
orange|oranges
pear|pears
peach|peaches
grape|grapes
strawberry|strawberries
blueberry|blueberries
raspberry|raspberries
pineapple|pineapples
watermelon|watermelons
melon|melons
mango|mangoes|mangos
kiwi|kiwis
lemon|lemons
lime|limes
cherry|cherries
coconut|coconuts
papaya|papayas
avocado|avocados
dog|dogs
puppy|puppies
cat|cats
kitten|kittens
rabbit|rabbits|bunny|bunnies
horse|horses
elephant|elephants
giraffe|giraffes
lion|lions
tiger|tigers
bear|bears
panda|pandas
monkey|monkeys
gorilla|gorillas
zebra|zebras
dolphin|dolphins
whale|whales
shark|sharks
octopus|octopuses
penguin|penguins
butterfly|butterflies
turtle|turtles
tortoise|tortoises
crocodile|crocodiles
alligator|alligators
mouse|mice
rat|rats
duck|ducks
chicken|chickens
eagle|eagles
parrot|parrots
fox|foxes
wolf|wolves
sheep
goat|goats
cow|cows
pig|pigs
snake|snakes
frog|frogs
fish
pizza|pizzas
pasta
burger|burgers|hamburger|hamburgers
fries|french fries
chips
ice cream|icecream
chocolate|chocolates
sandwich|sandwiches
salad|salads
sushi
rice
bread
pancake|pancakes
waffle|waffles
cookie|cookies
biscuit|biscuits
cake|cakes
coffee|coffees
tea|teas
water
juice
orange juice
milk
smoothie|smoothies
cola
soda|soft drink
potato|potatoes
tomato|tomatoes
carrot|carrots
broccoli
cucumber|cucumbers
lettuce
onion|onions
pepper|peppers
grey|gray
purple|violet
red
blue
green
yellow
black
white
pink
brown
beige
turquoise
navy
united states|usa|u s a|us|u s|united states of america
united kingdom|uk|u k
england
spain|espana
france
germany
italy
japan
china
india
canada
mexico
brazil
argentina
colombia
portugal
lithuania
australia
austria
ireland
iceland
sweden
switzerland
norway
denmark
finland
poland
greece
netherlands|holland
paris
london
madrid
barcelona
valencia
new york|nyc|new york city
rome
tokyo
berlin
lisbon
amsterdam
summer
winter
spring
autumn|fall
guitar|guitars
piano|pianos
violin|violins
drum|drums
flute|flutes
trumpet|trumpets
beach|seaside
mountain|mountains
forest|woods
plane|airplane|aeroplane
train|trains
car|cars
bicycle|bike
boat|boats
ship|ships
bus|buses
circle
square
triangle
rectangle
oval
heart
reading
drawing
painting
cooking
dancing
singing
travel|travelling|traveling
chess
monopoly
scrabble
invisibility
teleportation
flying|flight
super strength
1|one
2|two
3|three
4|four
5|five
6|six
7|seven
8|eight
9|nine
10|ten`.split('\n');
 const aliases=new Map();for(const line of groups){const words=line.split('|');for(const w of words) aliases.set(w,words[0]);}
 const protectedWords=new Set("apply angle angel anger range manger bandana bandanna cabana marina manor bacon beacon beach peach reach teach each bleach breach bench bunch launch lunch punch brunch horse house mouse moose goose shark share shake whale while white wheat write quite quiet light night right might sight tight fight flight eight height nine wine fine line dine mine pine pink pin rink ring king wing sing song long lung love live leave life loaf leaf bear beer bare pear wear year dear fear tear near hear heart earth art cart chart dart start star stair stare steak stake snake snack stack back black block clock click chick check cheek cheese chess chose choose close rose nose pose lose loose goal goat coat coal cool pool fool food foot boot book cook look hook took moon noon soon spoon sun son sand land hand band bank tank rank peace piece place plate plant plain paint point print price prize pride bride bridge fridge grace grave grade crate crane crown clown brown down town gown stone tone one bone cone done zone hone phone honey money monkey donkey turkey turnip turn table cable stable april maple syrup nap napkin pan pen pin pot pat pet pit put patty party pasta paste pastry past fast last mast mask task ask basket casket ballet wallet bullet ball bell bill bowl bowling fish wish dish film fill hill pill mill milk silk mint mind wind wine winter winner dinner diner inner outer water waiter matter latter letter better butter bitter batter bottle battle beet beat meat heat seat neat feat feet feed seed speed need deed reed deer dear tree free three there their then than thin twin train trail trial rain brain grain drain chain chair china chili chile france franc german italian iran iraq oman roman rome home japan japanese canary canal candy candle handle sandal swedish swiss thailand scotland island".split(" "));
 function oneEdit(a,b){
  if(Math.abs(a.length-b.length)>1)return false;
  if(a.length===b.length){let d=[];for(let i=0;i<a.length;i++)if(a[i]!==b[i])d.push(i);return d.length===1||(d.length===2&&d[1]===d[0]+1&&a[d[0]]===b[d[1]]&&a[d[1]]===b[d[0]]);}
  if(a.length>b.length)[a,b]=[b,a];let i=0;while(i<a.length&&a[i]===b[i])i++;return a.slice(i)===b.slice(i+1);
 }
 const knownTypos=new Map([['banan','banana']]);
 function suggestThought(value){
  const raw=String(value??'').trim();
  if(!/^[a-z]{4,60}$/i.test(raw))return '';
  const word=raw.toLowerCase();
  if(knownTypos.has(word))return knownTypos.get(word);
  if(aliases.has(word)||protectedWords.has(word))return '';
  const corrections=new Set(), completions=new Set();
  for(const [entry,concept] of aliases){
   if(!/^[a-z]{5,}$/.test(entry)||!/^[a-z]+$/.test(concept))continue;
   if(oneEdit(entry,word))corrections.add(concept);
   if(entry.startsWith(word)&&entry.length>word.length&&entry.length-word.length<=4)completions.add(concept);
  }
  const options=new Set([...corrections,...completions]);
  return options.size===1?[...options][0]:'';
 }
 function matchThoughts(left,right){
  const a=norm(left),b=norm(right);if(!a||!b)return false;if(a===b)return true;
  const x=aliases.get(a),y=aliases.get(b);
  if(x&&y)return x===y;
  if(!x&&!y)return false;
  const known=x?a:b,unknown=x?b:a,target=x||y;
  if(protectedWords.has(unknown)||!(/^[a-z]{4,}$/.test(unknown)))return false;
  const possible=new Set();
  for(const [word,concept] of aliases){if(/^[a-z]{5,}$/.test(word)&&oneEdit(word,unknown))possible.add(concept);}
  return possible.size===1&&possible.has(target)&&known.length>=4;
 }
 matchThoughts.suggest=suggestThought;
 return matchThoughts;
})();
if(typeof module==='object'&&module.exports)module.exports=matchThoughts;else root.matchThoughts=matchThoughts;
})(typeof globalThis==='object'?globalThis:this);
