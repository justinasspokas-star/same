'use strict';
(function(root){
const matchThoughts=(function buildMatcher(){
 const norm=s=>String(s??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim().replace(/[.!?,;:]+$/g,'').replace(/[\s-]+/g,' ').replace(/^(?:a|an|the) /,'').trim();
 const groups=`banana|bananas|banan|platano|platanos|banano|bananos|platanito|platanitos|bananita|bananitas
basketball|basket ball|basket|bball|b ball|baloncesto|basquetbol|basquet|basquetball|balon cesto
soccer|football|futbol
tennis|tenis
volleyball|volley ball|voleibol|voley
baseball|base ball|beisbol
ping pong|table tennis|tenis de mesa
cycling|biking|ciclismo
running|jogging|correr
swimming|natacion|nadar
hiking|senderismo
skiing|esqui|esquiar
skating|patinaje
boxing|boxeo
golf
rugby
hockey
american football
handball
badminton
apple|apples|manzana|manzanas|manzanita|manzanitas
orange|oranges|naranja|naranjas|naranjita|naranjitas
pear|pears|pera|peras
peach|peaches|melocoton|melocotones|durazno|duraznos
grape|grapes|uva|uvas
strawberry|strawberries|fresa|fresas|frutilla|frutillas
blueberry|blueberries|arandano|arandanos
raspberry|raspberries|frambuesa|frambuesas
pineapple|pineapples|pina|pinas|anana
watermelon|watermelons|sandia|sandias|water melon
melon|melons
mango|mangoes|mangos
kiwi|kiwis
lemon|lemons|limon|limones
lime|limes
cherry|cherries|cereza|cerezas
coconut|coconuts|coco|cocos
papaya|papayas
avocado|avocados|aguacate|aguacates|palta|paltas
dog|dogs|perro|perros|doggy|doggie|doggies|doggo|doggos|perrito|perritos|perrita|perritas|perra|perras
puppy|puppies|pup|pups|cachorro de perro|cachorrito de perro
cat|cats|gato|gatos|kitty|kitties|kitty cat|kitty cats|gatito|gatitos|gatita|gatitas|gata|gatas|minino|mininos
kitten|kittens|baby cat|baby cats
rabbit|rabbits|bunny|bunnies|conejo|conejos|bunny rabbit|bunny rabbits|conejito|conejitos
horse|horses|caballo|caballos|caballito|caballitos
elephant|elephants|elefante|elefantes|elefantito|elefantitos
giraffe|giraffes|jirafa|jirafas
lion|lions|leon|leones
tiger|tigers|tigre|tigres
bear|bears|oso|osos|osito|ositos|osita
panda|pandas|panda bear|panda bears|oso panda|osos panda
monkey|monkeys|mono|monos
gorilla|gorillas
zebra|zebras
dolphin|dolphins|delfin|delfines
whale|whales|ballena|ballenas
shark|sharks|tiburon|tiburones
octopus|octopuses|pulpo|pulpos
penguin|penguins|pinguino|pinguinos
butterfly|butterflies|mariposa|mariposas
turtle|turtles|tortuga|tortugas
tortoise|tortoises
crocodile|crocodiles
alligator|alligators
mouse|mice|raton|ratones|ratoncito|ratoncitos
rat|rats
duck|ducks|pato|patos|patito|patitos
chicken|chickens|pollo|pollos|pollito|pollitos
eagle|eagles
parrot|parrots
fox|foxes|zorro|zorros
wolf|wolves|lobo|lobos
sheep|oveja|ovejas
goat|goats|cabra|cabras
cow|cows|vaca|vacas
pig|pigs|cerdo|cerdos|cerdito|cerditos|puerco|puercos|cochino|cochinos
snake|snakes|serpiente|serpientes|culebra|culebras
frog|frogs|rana|ranas|ranita|ranitas
fish|pez|peces|fishies|pececito|pececitos
pizza|pizzas|pizzita|pizzitas
pasta
burger|burgers|hamburger|hamburgers|hamburguesa|hamburguesas|burguer|burguers
fries|french fries|patatas fritas|papas fritas
chips
ice cream|icecream|helado|helados
chocolate|chocolates|chocolatito|chocolatitos
sandwich|sandwiches|sandwichito|sandwichitos
salad|salads|ensalada|ensaladas
sushi
rice|arroz
bread|pan
pancake|pancakes|tortita|tortitas
waffle|waffles
cookie|cookies|galleta|galletas|galletita|galletitas
biscuit|biscuits
cake|cakes|pastel|pasteles|tarta|tartas
coffee|coffees|cafe|cafes|cafecito|cafecitos
tea|teas|te
water|agua|aguita
juice|zumo|zumos|jugo|jugos
orange juice|zumo de naranja|jugo de naranja
milk|leche
smoothie|smoothies
cola
soda|soft drink
potato|potatoes|patata|patatas|papas
tomato|tomatoes|tomate|tomates
carrot|carrots|zanahoria|zanahorias
broccoli
cucumber|cucumbers|pepino|pepinos
lettuce|lechuga|lechugas
onion|onions|cebolla|cebollas
pepper|peppers
grey|gray|gris
purple|violet|morado|morada|violeta
red|rojo|roja
blue|azul
green|verde
yellow|amarillo|amarilla
black|negro|negra
white|blanco|blanca
pink|rosa|rosado|rosada
brown|marron|cafe color
beige|beis
turquoise|turquesa
navy
united states|usa|u s a|us|u s|united states of america|eeuu|ee uu|estados unidos
united kingdom|uk|u k|reino unido
england
spain|espana
france|francia
germany|alemania
italy|italia
japan|japon
china
india
canada
mexico
brazil|brasil
argentina
colombia
portugal
lithuania|lituania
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
new york|nyc|new york city|nueva york
rome
tokyo
berlin
lisbon
amsterdam
summer|verano
winter|invierno
spring|primavera
autumn|fall|otono
guitar|guitars|guitarra|guitarras
piano|pianos|pianito
violin|violins|violines
drum|drums|tambor|tambores
flute|flutes|flauta|flautas
trumpet|trumpets|trompeta|trompetas
beach|seaside|playa|playas|playita
mountain|mountains|montana|montanas|montanita
forest|woods|bosque|bosques
plane|airplane|aeroplane|avion|aviones|planes|airplanes|aeroplanes|avioncito
train|trains|tren|trenes
car|cars|coche|coches|carro|carros|automovil|automoviles|auto|autos|cochecito
bicycle|bike|bicicleta|bicicletas|bikes|bicycles|bici|bicis
boat|boats|barco|barcos|barquito|barquitos
ship|ships
bus|buses|autobus|autobuses|omnibus
circle|circulo|circles|circulos
square|cuadrado|squares|cuadrados
triangle|triangulo|triangles|triangulos
rectangle|rectangulo|rectangulos
oval|ovalo|ovalos
heart|corazon|hearts|corazones
reading|leer|lectura
drawing|dibujar|dibujo
painting|pintar|pintura
cooking|cocinar
dancing|bailar
singing|cantar
travel|travelling|traveling
chess|ajedrez
monopoly
scrabble
invisibility|invisibilidad
teleportation|teleport|teletransportacion
flying|flight
super strength|superstrength|super fuerza|superfuerza
1|one|uno
2|two|dos
3|three|tres
4|four|cuatro
5|five|cinco
6|six|seis
7|seven|siete
8|eight|ocho
9|nine|nueve
10|ten|diez
movie|movies|film|films|pelicula|peliculas
cell phone|cellphone|cellphones|mobile phone|mobile phones|smartphone|smartphones|telefono movil|telefono celular|movil|moviles|celular|celulares
television|tv|telly|tele|televisor|televisores
computer|computers|ordenador|ordenadores|computadora|computadoras
laptop|laptops|notebook computer|portatil|portatiles
sunglasses|sun glasses|gafas de sol|lentes de sol
glasses|eyeglasses|spectacles|gafas|anteojos
t shirt|tshirt|t shirts|tshirts|camiseta|camisetas|playera|playeras
sneakers|trainers|zapatillas deportivas|tenis deportivos
sofa|couch|settee|sofas|couches
refrigerator|fridge|refrigerators|fridges|nevera|neveras|refrigerador|refrigeradores|frigorifico
elevator|lift|ascensor|ascensores
toilet|toilets|inodoro|inodoros|retrete
trash can|garbage can|rubbish bin|papelera|papeleras
gift|gifts|present|presents|regalo|regalos|regalito
photograph|photographs|photo|photos|foto|fotos|fotografia|fotografias
vacation|vacations|holiday|holidays|vacaciones
birthday|birthdays|cumpleanos|cumple
christmas|navidad
santa claus|santa|father christmas|papa noel|santa clos
mother|mom|mum|mommy|mummy|mama|mamita|madre
father|dad|daddy|papito|padre
grandmother|grandma|granny|abuela|abuelita
grandfather|grandpa|grandad|granddad|abuelo|abuelito
friend|friends|amigo|amigos|amiga|amigas
school|schools|colegio|colegios|escuela|escuelas
book|books|libro|libros|librito
pen|pens|boligrafo|boligrafos|boli
pencil|pencils|lapiz|lapices
flower|flowers|flor|flores|florecita
tree|trees|arbol|arboles|arbolito
sun|sol|solecito
moon|luna|lunita
star|stars|estrella|estrellas|estrellita
rain|lluvia
snow|nieve
rainbow|rainbows|arcoiris|arco iris
ocean|oceans|oceano|oceanos
sea|mar|mares
river|rivers|rio|rios
lake|lakes|lago|lagos
happy|glad|feliz|contento|contenta
sad|triste
angry|mad|enfadado|enfadada|enojado|enojada
scared|afraid|asustado|asustada
tired|cansado|cansada
sleepy|somnoliento|somnolienta|con sueno
love|amor
hello|hi|hola
goodbye|bye|adios
motorcycle|motorbike|motorcycles|motorbikes|moto|motos|motocicleta
air conditioning|air conditioner|ac|aire acondicionado
ice cube|ice cubes|cubito de hielo|cubitos de hielo
popcorn|palomitas|pochoclo|cotufas
doughnut|donut|doughnuts|donuts|dona|donas
hot dog|hotdog|hot dogs|hotdogs|perrito caliente|perros calientes`.split('\n');
 const aliases=new Map();for(const line of groups){const words=line.split('|');for(const w of words) aliases.set(w,words[0]);}
 const protectedWords=new Set("apply angle angel dodge dodgy dogged boggy foggy soggy loggy buggy muggy pug pugs picky nitty witty mittens kittenish carat cast coast toast toad road goat goal cola coal colt bolt boat boots coat cart papa anger range manger bandana bandanna cabana marina manor bacon beacon beach peach reach teach each bleach breach bench bunch launch lunch punch brunch horse house mouse moose goose shark share shake whale while white wheat write quite quiet light night right might sight tight fight flight eight height nine wine fine line dine mine pine pink pin rink ring king wing sing song long lung love live leave life loaf leaf bear beer bare pear wear year dear fear tear near hear heart earth art cart chart dart start star stair stare steak stake snake snack stack back black block clock click chick check cheek cheese chess chose choose close rose nose pose lose loose goal goat coat coal cool pool fool food foot boot book cook look hook took moon noon soon spoon sun son sand land hand band bank tank rank peace piece place plate plant plain paint point print price prize pride bride bridge fridge grace grave grade crate crane crown clown brown down town gown stone tone one bone cone done zone hone phone honey money monkey donkey turkey turnip turn table cable stable april maple syrup nap napkin pan pen pin pot pat pet pit put patty party pasta paste pastry past fast last mast mask task ask basket casket ballet wallet bullet ball bell bill bowl bowling fish wish dish film fill hill pill mill milk silk mint mind wind wine winter winner dinner diner inner outer water waiter matter latter letter better butter bitter batter bottle battle beet beat meat heat seat neat feat feet feed seed speed need deed reed deer dear tree free three there their then than thin twin train trail trial rain brain grain drain chain chair china chili chile france franc german italian iran iraq oman roman rome home japan japanese canary canal candy candle handle sandal swedish swiss thailand scotland island".split(" "));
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
