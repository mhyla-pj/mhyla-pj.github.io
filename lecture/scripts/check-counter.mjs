import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
const context = {};
vm.runInNewContext(readFileSync(new URL('../src/knight-counter.js',import.meta.url),'utf8'),context);
let now=0;
const clock=new context.KnightClock(()=>now);
clock.start();assert.equal(clock.snapshot().running,false);
clock.scope(true);clock.activateOnce();
now=1000;assert.equal(clock.snapshot().loss,Math.round(460000000/2700));
now=12500;clock.pause();assert.equal(clock.snapshot().seconds,12);
now=80000;assert.equal(clock.snapshot().seconds,12);
clock.start();now+=500;assert.equal(clock.snapshot().seconds,13);
clock.scope(false);now+=999999;clock.scope(true);clock.activateOnce();
assert.equal(clock.snapshot().seconds,13);assert.equal(clock.snapshot().running,false);
clock.start();now+=2700000;
assert.equal(clock.snapshot().seconds,2700);assert.equal(clock.snapshot().loss,460000000);assert.equal(clock.snapshot().running,false);
now+=9999999;assert.equal(clock.snapshot().loss,460000000);
clock.reset();assert.equal(clock.snapshot().seconds,0);assert.equal(clock.snapshot().running,false);
clock.activateOnce();assert.equal(clock.snapshot().running,false);
clock.toggle();now+=45000;assert.equal(clock.snapshot().seconds,45);
clock.toggle();now+=300000;assert.equal(clock.snapshot().seconds,45);
// Zmiana slajdu Knight → Knight zachowuje bieg; inna część zatrzymuje.
clock.toggle();clock.scope(true);now+=1000;assert.equal(clock.snapshot().seconds,46);
clock.scope(false);now+=5000;assert.equal(clock.snapshot().seconds,46);
console.log('OK: zegar rzeczywisty, ułamki sekund, pauza, powrót bez restartu, reset, limit 45 min i 460 mln; bez czekania.');

// Integracja z rzeczywistym adapterem prezentacji, bez przeglądarki.
const classes = (...initial) => {
  const data=new Set(initial);
  return { contains: k=>data.has(k), add: (...ks)=>ks.forEach(k=>data.add(k)), remove: (...ks)=>ks.forEach(k=>data.delete(k)), toggle(k,v){v?data.add(k):data.delete(k);} };
};
const makeSlide = (knight, count) => {
  const fragments=Array.from({length:count},(_,i)=>({dataset:{fragmentIndex:String(i)},classList:classes()}));
  return {dataset:{step:'0',motionScene:'true',...(knight?{knight}:{})},classList:classes(),fragments,querySelectorAll:()=>fragments.filter(f=>f.classList.contains('visible'))};
};
const slides=[makeSlide('intro',2),makeSlide('part',0),makeSlide(null,0),makeSlide('final',4)];
slides[0].classList.add('present');
const callbacks={}, listeners={}, timers=new Map(), fields={};
const element={hidden:true,classList:classes(),querySelector(selector){return fields[selector]??={textContent:''};}};
let adapterClock, handle=0;
class Clock extends context.KnightClock { constructor(){super(()=>now);adapterClock=this;} }
class Reveal {
  on(type,fn){callbacks[type]=fn;}
  initialize(){callbacks.ready({type:'ready'});return Promise.resolve();}
  configure(){} layout(){}
}
const document={documentElement:{classList:classes()},fonts:{ready:Promise.resolve()},querySelectorAll:()=>slides,getElementById:id=>id==='knight-counter'?element:{hidden:true},addEventListener:(name,fn)=>{listeners[name]=fn;}};
const window={Reveal,KnightClock:Clock,matchMedia:()=>({matches:false,addEventListener(){}}),addEventListener(){}};
vm.runInNewContext(readFileSync(new URL('../src/main.js',import.meta.url),'utf8'),{document,window,Reveal,setInterval:fn=>{timers.set(++handle,fn);return handle;},clearInterval:id=>timers.delete(id)});
await new Promise(resolve=>setImmediate(resolve));
const enter=i=>{slides.forEach((s,j)=>s.classList.toggle('present',i===j));callbacks.slidechanged({type:'slidechanged'});};
const step=n=>{slides[0].fragments.forEach((f,i)=>f.classList.toggle('visible',i<n));callbacks.fragmentshown({type:'fragmentshown'});};
assert(element.hidden);step(1);assert.equal(adapterClock.started,false);step(2);assert.equal(timers.size,1);
now+=1000;[...timers.values()][0]();assert.equal(fields['.counter-time'].textContent,'00:01');
enter(1);assert(element.classList.contains('is-compact'));assert.equal(adapterClock.snapshot().running,true);assert.equal(timers.size,1);
enter(2);assert(element.hidden);assert.equal(timers.size,0);
enter(1);assert.equal(adapterClock.snapshot().running,false);
const key=code=>listeners.keydown({code,altKey:true,shiftKey:true,ctrlKey:false,metaKey:false,repeat:false,preventDefault(){}});
key('KeyK');assert.equal(timers.size,1);key('KeyX');assert.equal(timers.size,0);assert.equal(fields['.counter-time'].textContent,'00:00');
enter(0);assert.equal(adapterClock.snapshot().running,false);step(1);step(2);assert.equal(adapterClock.snapshot().running,false);
console.log('OK: adapter slajdów, osobny start, kompakt na przyszłym slajdzie, ukrycie, pauza, skróty i brak podwójnych interwałów.');

// Nowy finał korzysta z tego samego zegara; krok 1 zatrzymuje, cofanie nie wznawia.
key('KeyK');now+=2500;
const beforeFinal=adapterClock.milliseconds();enter(3);
assert.equal(adapterClock.milliseconds(),beforeFinal);
assert.equal(adapterClock.snapshot().running,true);
assert(!element.classList.contains('is-compact'));
const finalStep=(n,type='fragmentshown')=>{
  slides[3].fragments.forEach((f,i)=>f.classList.toggle('visible',i<n));
  callbacks[type]({type});
};
finalStep(1);assert.equal(adapterClock.snapshot().running,false);assert.equal(timers.size,0);
const stopped=adapterClock.milliseconds();now+=120000;assert.equal(adapterClock.milliseconds(),stopped);
finalStep(0,'fragmenthidden');assert.equal(adapterClock.snapshot().running,false);
finalStep(1);key('KeyK');assert.equal(adapterClock.snapshot().running,true);
finalStep(2);assert(element.classList.contains('has-balance'));assert.equal(adapterClock.snapshot().running,true);
finalStep(3);assert(element.hidden);assert.equal(adapterClock.snapshot().running,false);
finalStep(4);finalStep(2,'fragmenthidden');assert(!element.hidden);assert.equal(adapterClock.snapshot().running,false);
enter(1);assert(element.classList.contains('is-compact'));assert.equal(adapterClock.snapshot().running,false);
console.log('OK: zachowany czas i kwota przy powiększeniu, zatrzymanie krokiem, ręczne wznowienie, ukrycie i cofanie finału bez restartu.');

// Wyjście z finału Knight na Equifax używa tego samego mechanizmu zakresu.
enter(3);key('KeyK');assert.equal(adapterClock.snapshot().running,true);
enter(2);assert.equal(element.hidden,true);assert.equal(adapterClock.snapshot().running,false);assert.equal(timers.size,0);
enter(3);assert.equal(adapterClock.snapshot().running,false);
console.log('OK: wejście poza Knight ukrywa licznik i wstrzymuje pomiar; powrót nie uruchamia go ponownie.');
