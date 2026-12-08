/* ABC Star — content data (English audio, Arabic hints only) */

const LETTERS = [
  { l:'A', sound:'ah',  word:'Apple',     emoji:'🍎', ar:'تفاحة' },
  { l:'B', sound:'buh', word:'Ball',      emoji:'⚽', ar:'كورة' },
  { l:'C', sound:'kuh', word:'Cat',       emoji:'🐱', ar:'قطة' },
  { l:'D', sound:'duh', word:'Dog',       emoji:'🐶', ar:'كلب' },
  { l:'E', sound:'eh',  word:'Egg',       emoji:'🥚', ar:'بيضة' },
  { l:'F', sound:'fuh', word:'Fish',      emoji:'🐟', ar:'سمكة' },
  { l:'G', sound:'guh', word:'Grapes',    emoji:'🍇', ar:'عنب' },
  { l:'H', sound:'huh', word:'Hat',       emoji:'👒', ar:'قبعة' },
  { l:'I', sound:'ih',  word:'Ice cream', emoji:'🍦', ar:'آيس كريم' },
  { l:'J', sound:'juh', word:'Juice',     emoji:'🧃', ar:'عصير' },
  { l:'K', sound:'kuh', word:'Key',       emoji:'🔑', ar:'مفتاح' },
  { l:'L', sound:'luh', word:'Lion',      emoji:'🦁', ar:'أسد' },
  { l:'M', sound:'muh', word:'Moon',      emoji:'🌙', ar:'قمر' },
  { l:'N', sound:'nuh', word:'Nose',      emoji:'👃', ar:'مناخير' },
  { l:'O', sound:'aw',  word:'Orange',    emoji:'🍊', ar:'برتقان' },
  { l:'P', sound:'puh', word:'Pen',       emoji:'🖊️', ar:'قلم' },
  { l:'Q', sound:'kwuh',word:'Queen',     emoji:'👑', ar:'ملكة' },
  { l:'R', sound:'ruh', word:'Rabbit',    emoji:'🐰', ar:'أرنب' },
  { l:'S', sound:'suh', word:'Sun',       emoji:'☀️', ar:'شمس' },
  { l:'T', sound:'tuh', word:'Tree',      emoji:'🌳', ar:'شجرة' },
  { l:'U', sound:'uh',  word:'Umbrella',  emoji:'☂️', ar:'شمسية' },
  { l:'V', sound:'vuh', word:'Van',       emoji:'🚐', ar:'عربية' },
  { l:'W', sound:'wuh', word:'Water',     emoji:'💧', ar:'مية' },
  { l:'X', sound:'ks',  word:'Box',       emoji:'📦', ar:'صندوق', note:'X is in box' },
  { l:'Y', sound:'yuh', word:'Yo-yo',     emoji:'🪀', ar:'يويو' },
  { l:'Z', sound:'zuh', word:'Zebra',     emoji:'🦓', ar:'حمار وحشي' }
];

/* every question is spoken in English only */
const QUESTIONS = [
  { kind:'pick',  say:'Which one is the cat?', opts:[
      { say:'cat', emoji:'🐱', ar:'قطة', ok:true }, { say:'dog', emoji:'🐶', ar:'كلب' }, { say:'sun', emoji:'☀️', ar:'شمس' } ] },
  { kind:'pick',  say:'Which one is the dog?', opts:[
      { say:'fish', emoji:'🐟', ar:'سمكة' }, { say:'dog', emoji:'🐶', ar:'كلب', ok:true }, { say:'tree', emoji:'🌳', ar:'شجرة' } ] },
  { kind:'count', say:'How many apples?', emoji:'🍎', n:3, opts:[
      { say:'two', text:'2' }, { say:'three', text:'3', ok:true }, { say:'four', text:'4' } ] },
  { kind:'count', say:'How many stars?', emoji:'⭐', n:4, opts:[
      { say:'three', text:'3' }, { say:'four', text:'4', ok:true }, { say:'five', text:'5' } ] },
  { kind:'count', say:'How many dogs?', emoji:'🐶', n:2, opts:[
      { say:'one', text:'1' }, { say:'two', text:'2', ok:true }, { say:'three', text:'3' } ] },
  { kind:'count', say:'How many birds?', emoji:'🐦', n:5, opts:[
      { say:'four', text:'4' }, { say:'five', text:'5', ok:true }, { say:'six', text:'6' } ] },
  { kind:'color', say:'Which one is red?', opts:[
      { say:'red', hex:'#FF3B30', ar:'أحمر', ok:true }, { say:'blue', hex:'#2E9BFF', ar:'أزرق' }, { say:'green', hex:'#1FB97A', ar:'أخضر' } ] },
  { kind:'color', say:'Which one is blue?', opts:[
      { say:'blue', hex:'#2E9BFF', ar:'أزرق', ok:true }, { say:'red', hex:'#FF3B30', ar:'أحمر' }, { say:'yellow', hex:'#FFC02E', ar:'أصفر' } ] },
  { kind:'color', say:'What color is the banana?', emoji:'🍌', opts:[
      { say:'yellow', hex:'#FFC02E', ar:'أصفر', ok:true }, { say:'blue', hex:'#2E9BFF', ar:'أزرق' }, { say:'red', hex:'#FF3B30', ar:'أحمر' } ] },
  { kind:'shape', say:'Which one is a circle?', opts:[
      { say:'circle', shape:'circle', ok:true }, { say:'square', shape:'square' }, { say:'triangle', shape:'triangle' } ] },
  { kind:'shape', say:'Which one is a triangle?', opts:[
      { say:'triangle', shape:'triangle', ok:true }, { say:'circle', shape:'circle' }, { say:'square', shape:'square' } ] },
  { kind:'shape', say:'Which one is a square?', opts:[
      { say:'square', shape:'square', ok:true }, { say:'triangle', shape:'triangle' }, { say:'circle', shape:'circle' } ] },
  { kind:'pick',  say:'Which one is big?', opts:[
      { say:'elephant', emoji:'🐘', ar:'فيل', ok:true }, { say:'mouse', emoji:'🐭', ar:'فأر' }, { say:'ant', emoji:'🐜', ar:'نملة' } ] },
  { kind:'pick',  say:'Which one is small?', opts:[
      { say:'ant', emoji:'🐜', ar:'نملة', ok:true }, { say:'elephant', emoji:'🐘', ar:'فيل' }, { say:'bus', emoji:'🚌', ar:'أتوبيس' } ] },
  { kind:'pick',  say:'Which one starts with B?', opts:[
      { say:'ball', emoji:'⚽', ar:'كورة', ok:true }, { say:'cat', emoji:'🐱', ar:'قطة' }, { say:'sun', emoji:'☀️', ar:'شمس' } ] },
  { kind:'pick',  say:'Which one starts with S?', opts:[
      { say:'sun', emoji:'☀️', ar:'شمس', ok:true }, { say:'apple', emoji:'🍎', ar:'تفاحة' }, { say:'cat', emoji:'🐱', ar:'قطة' } ] },
  { kind:'pick',  say:'Which one is a fruit?', opts:[
      { say:'apple', emoji:'🍎', ar:'فاكهة', ok:true }, { say:'car', emoji:'🚗', ar:'عربية' }, { say:'dog', emoji:'🐶', ar:'كلب' } ] },
  { kind:'pick',  say:'Which one can fly?', opts:[
      { say:'bird', emoji:'🐦', ar:'عصفورة', ok:true }, { say:'fish', emoji:'🐟', ar:'سمكة' }, { say:'elephant', emoji:'🐘', ar:'فيل' } ] },
  { kind:'pick',  say:'Which one is hot?', opts:[
      { say:'fire', emoji:'🔥', ar:'نار', ok:true }, { say:'ice', emoji:'❄️', ar:'تلج' }, { say:'water', emoji:'💧', ar:'مية' } ] },
  { kind:'pick',  say:'Which one is cold?', opts:[
      { say:'ice', emoji:'❄️', ar:'تلج', ok:true }, { say:'fire', emoji:'🔥', ar:'نار' }, { say:'sun', emoji:'☀️', ar:'شمس' } ] },
  { kind:'pick',  say:'Which one do we drink?', opts:[
      { say:'water', emoji:'💧', ar:'مية', ok:true }, { say:'bread', emoji:'🍞', ar:'عيش' }, { say:'ball', emoji:'⚽', ar:'كورة' } ] },
  { kind:'pick',  say:'Which one is the moon?', opts:[
      { say:'moon', emoji:'🌙', ar:'قمر', ok:true }, { say:'sun', emoji:'☀️', ar:'شمس' }, { say:'cloud', emoji:'☁️', ar:'سحابة' } ] }
];

/* short KG2 sentences; words are tappable */
const SENTENCES = [
  { text:'The cat is big.',      emoji:'🐱', ar:'القطة كبيرة' },
  { text:'I see a red ball.',    emoji:'🔴', ar:'أنا شايف كورة حمرا' },
  { text:'The sun is hot.',      emoji:'☀️', ar:'الشمس حر' },
  { text:'My dog can run.',      emoji:'🐶', ar:'كلبي بيجري' },
  { text:'I like milk.',         emoji:'🥛', ar:'أنا بحب اللبن' },
  { text:'This is my hand.',     emoji:'✋', ar:'دي إيدي' },
  { text:'The bird can fly.',    emoji:'🐦', ar:'العصفورة بتطير' },
  { text:'I am happy.',          emoji:'😊', ar:'أنا مبسوط' },
  { text:'The fish is in water.',emoji:'🐟', ar:'السمكة في المية' },
  { text:'Look at the moon.',    emoji:'🌙', ar:'بص على القمر' },
  { text:'I have two eyes.',     emoji:'👀', ar:'عندي عينين' },
  { text:'The tree is green.',   emoji:'🌳', ar:'الشجرة خضرا' },
  { text:'My mom is kind.',      emoji:'👩', ar:'ماما طيبة' },
  { text:'I can jump.',          emoji:'🤸', ar:'أنا أقدر أنط' }
];

const STICKERS = [
  { e:'🦄', n:'Unicorn' }, { e:'🚀', n:'Rocket' }, { e:'🌈', n:'Rainbow' },
  { e:'🐳', n:'Whale' },   { e:'🦋', n:'Butterfly' }, { e:'🍦', n:'Ice cream' },
  { e:'🐼', n:'Panda' },   { e:'🎈', n:'Balloon' }, { e:'🐙', n:'Octopus' },
  { e:'🍓', n:'Strawberry' }, { e:'🚂', n:'Train' }, { e:'🦖', n:'Dinosaur' }
];

const PRAISE = ['Yes! Well done!', 'Great job!', 'Perfect!', 'You did it!', 'Wonderful!', 'Super!', 'Very good!'];
const NUDGE  = ['Try again!', 'Almost! Try again.'];
