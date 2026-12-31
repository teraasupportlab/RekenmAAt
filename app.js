'use strict';
const $ = s => document.querySelector(s), view = $('#view'), pagina = $('#pagina'), KEY = 'rekenmaat-mi-v1';
const STAPPEN = ['Startvraag','Opwarmen','Samen oefenen','ffRekenen'];
const HALLO = 'Hallo! Ik ben bAArt, jouw rekenmaat. Samen rekenen we met kabels, laptops en servers. Stap voor stap. Volgens bAArtjens klopt het!';
let klaar = {}; try { klaar = JSON.parse(localStorage.getItem(KEY)) || {}; } catch {}
let nu = null;   // {o, l, stap, vraag, af:Set}
let open = 0;    // uitgeklapt onderdeel in het menu
let praat = 0;

/* ---- stem: het gepubliceerde profiel 'baart' uit sprAAk ----
   Zin voor zin: de eerste zin klinkt meteen, de volgende wordt ondertussen gemaakt. */
const status = t => $('#status').textContent = t || voortgang();
/* Eerste zin apart (snel beginnen), daarna langere stukken: dat klinkt vloeiender. */
function stukken(tekst){
  const uit = [];
  for (const z of tekst.trim().split(/(?<=[.!?])\s+/)) uit.length > 1 && (uit.at(-1) + z).length < 75 ? uit[uit.length-1] += ' ' + z : uit.push(z);
  return uit;
}
let geluid = null, bronnen = [];
function stil(){
  praat++; bronnen.forEach(b => { b.onended = null; try { b.stop(); } catch {} }); bronnen = [];
  document.querySelectorAll('.luister').forEach(b => b.classList.remove('bezig')); status();
}
/* De stem laadt al bij het openen van de site, zodat Luister meteen werkt.
   Van elke pagina wordt de eerste zin alvast gemaakt; gemaakte zinnen worden onthouden. */
let stemKlaar = false, straksKlaar;
const gemaakt = new Map();
/* Begroeting en korte reacties blijven altijd bewaard. */
const [HOI, ...REST] = stukken(HALLO), VAST = [HOI, 'Goed zo!', 'Nog niet.', 'Goed!', ...REST];
/* sprAAk.js laadt apart; bij traag internet kan dat later klaar zijn dan deze pagina. */
const spraakScript = new Promise(klaar => {
  if (window.SprAAk || document.readyState === 'complete') return klaar();
  $('script[src*="sprAAk.js"]')?.addEventListener('load', klaar); addEventListener('load', klaar);
});
function maak(zin){
  if (!gemaakt.has(zin)) {
    if (gemaakt.size > 40) gemaakt.delete([...gemaakt.keys()].find(z => !VAST.includes(z)));
    const p = SprAAk.generate(zin, { profile:'baart', published:true }); gemaakt.set(zin, p);
    p.then(() => stemKlaar = true, () => gemaakt.delete(zin));
  }
  return gemaakt.get(zin);
}
function alvast(){
  clearTimeout(straksKlaar);
  if (stemKlaar) straksKlaar = setTimeout(() => { const b = $('#pagina .luister'); if (b && !b.classList.contains('bezig')) maak(stukken(b.dataset.zeg)[0]).catch(() => {}); }, 300);
}
async function laadStem(){
  if (navigator.connection?.saveData) return;
  await spraakScript; if (!window.SprAAk) return;
  const ik = praat; status('De stem van bAArt wordt alvast geladen …');
  for (const pauze of [2000, 6000, 0]) {   // hapert het netwerk, dan nog twee keer proberen
    try { await SprAAk.preload({ profile:'baart', published:true }); stemKlaar = true; break; }
    catch (e) { console.warn('Stem laden mislukt', e); if (pauze) await new Promise(r => setTimeout(r, pauze)); }
  }
  if (ik === praat) status();
  if (!stemKlaar) return;
  alvast();
  for (const zin of VAST) await maak(zin).catch(e => console.warn('Voorbereiden mislukt', e));
}
async function zeg(tekst, knop){
  if (knop?.classList.contains('bezig')) return stil();
  stil(); const ik = praat;
  knop?.classList.add('bezig'); status(stemKlaar ? 'bAArt denkt na …' : 'De stem van bAArt wordt geladen. Nog even geduld …');
  try {
    geluid ||= new (window.AudioContext || window.webkitAudioContext)(); await geluid.resume();
    await spraakScript; if (ik !== praat) return; if (!window.SprAAk) throw Error('sprAAk.js is niet geladen');
    let straks = 0, laatste;
    for (const zin of stukken(tekst)) {
      const r = await maak(zin); if (ik !== praat) return;
      const buf = geluid.createBuffer(1, r.samples.length, r.sampleRate); buf.copyToChannel(r.samples, 0);
      const b = geluid.createBufferSource(); b.buffer = buf; b.connect(geluid.destination);
      straks = Math.max(straks, geluid.currentTime + .03); b.start(straks); straks += buf.duration + .15;
      laatste = new Promise(klaar => b.onended = klaar); bronnen.push(b); status('bAArt praat …');
    }
    await laatste; if (ik === praat) stil();
  } catch (e) { if (ik === praat) { console.error(e); stil(); status('De stem van bAArt is nu niet bereikbaar.'); } }
}
const luister = t => `<button class="luister" data-zeg="${t.replace(/"/g,'&quot;')}">🔊 Luister</button>`;

const punt = s => /[.!?]\)?$/.test(s) ? s : s + '.';
const opsom = k => k.some(x => x.includes(', ')) ? k.join('. Of: ') + '.' : punt(k.length < 3 ? k.join(' of ') : k.slice(0,-1).join(', ') + ' of ' + k.at(-1));
const zegVraag = v => v.zeg || spreek(punt(v.vraag)) + (v.keuze ? ' ' + spreek(opsom(v.keuze.map(k => k[0]))) : '');
const zegGoed = (v, uitleg) => v.zegGoed || 'Goed zo! ' + spreek(punt(uitleg));
const zegFout = tip => 'Nog niet. ' + spreek(punt(tip));

/* ---- voortgang ---- */
const alle = () => ONDERDELEN.flatMap(o => o.lessen.map(l => l[0]));
const voortgang = () => `${alle().filter(id => klaar[id]).length} van ${alle().length} lessen klaar`;
const bewaar = () => { try { localStorage.setItem(KEY, JSON.stringify(klaar)); } catch {} };

/* ---- menu links: staat op elk scherm ---- */
/* Op een telefoon zit het menu achter een knop. */
function menuOpen(ja){ view.classList.toggle('menuopen', ja); $('#menuknop').setAttribute('aria-expanded', ja); }
$('#menuknop').onclick = () => menuOpen(!view.classList.contains('menuopen'));
function tekenMenu(plek){
  menuOpen(false);
  $('#menu').innerHTML = `<button class="menuknop ${plek==='begin'?'active':''}" id="begin"><span aria-hidden="true">🏠</span>Begin</button>
  ${ONDERDELEN.map((o,i) => `<button class="menuknop ${plek===i?'active':''} ${open===i?'open':''}" data-onderdeel="${i}" aria-expanded="${open===i}"><span aria-hidden="true">${o.icoon}</span>${o.naam}<i aria-hidden="true">›</i></button>
  ${open===i ? `<div class="sub">${o.lessen.map(([id,naam],j) => `<button class="lessonlink ${nu && nu.o===i && nu.l===j?'active':''}" data-o="${i}" data-l="${j}" ${LESSEN[id]?'':'disabled title="Binnenkort"'}><span>${klaar[id]?'✓':j+1}</span>${naam}</button>`).join('')}</div>` : ''}`).join('')}`;
}
/* ---- schermen (rechts) ---- */
function begin(){
  stil(); nu = null; open = null; tekenMenu('begin');
  pagina.innerHTML = `<div class="hero"><div class="hero-art"><span class="tekens" aria-hidden="true"><i>+</i><i>×</i><i>%</i><i>÷</i><i>=</i><i>−</i></span><img src="assets/baart.webp?v=3" alt="bAArt, een paars met oranje robot met bril en een rekenboek"></div>
  <div class="hero-copy"><p class="kicker">Rekenen · Medewerker ICT</p><h1>Hallo! Ik ben bAArt.</h1><p>Jouw rekenmaat. Samen rekenen we met kabels, laptops en servers. Stap voor stap.</p>
  <div class="rij"><button class="primary oranje" data-onderdeel="0">▶ Start met rekenen</button>${luister(HALLO)}</div></div></div>`;
}
function onderdeel(i){
  stil(); nu = null; open = i; tekenMenu(i);
  const o = ONDERDELEN[i], n = o.lessen.filter(l => klaar[l[0]]).length;
  pagina.innerHTML = `<div class="menu"><div class="sectionhead"><div><h1>${o.icoon} ${o.naam}</h1><p>Onderdeel ${i+1} van ${ONDERDELEN.length}. Kies een les.</p></div><div class="progressbox">${n} van ${o.lessen.length} ${o.lessen.length===1?'les':'lessen'} klaar<div class="meter"><i style="width:${n/o.lessen.length*100}%"></i></div></div></div>
  <div class="lessen">${o.lessen.map(([id,naam],j) => `<button class="les" data-o="${i}" data-l="${j}" ${LESSEN[id]?'':'disabled'}><span class="num">${j+1}</span><span class="tekst"><b>${naam}</b><small>${LESSEN[id] ? LESSEN[id].start.titel : 'Binnenkort'}</small></span><span class="pijl">${klaar[id]?'✓':LESSEN[id]?'→':''}</span></button>`).join('')}</div></div>`;
}
function openLes(o, l){ open = o; nu = { o, l, stap:0, vraag:0, af:new Set() }; toon(); }

const lesId = () => ONDERDELEN[nu.o].lessen[nu.l][0];
const vragen = L => [[L.start], L.opwarmen, L.samen.stappen, []][nu.stap];
function toon(){
  stil(); tekenMenu();
  const O = ONDERDELEN[nu.o], id = lesId(), L = LESSEN[id], rij = vragen(L), v = rij[nu.vraag];
  let kaart;
  if (nu.stap === 0) {
    const z = v.zeg || spreek(punt(v.titel) + ' ' + v.html + ' ') + ' ' + zegVraag(v);
    kaart = `<div class="kop"><h2>${v.titel}</h2>${luister(z)}</div>` + (v.beeld ? `<div class="twee start"><div class="beeld">${v.beeld}</div><div class="opdracht">${v.html}${vraagHtml(v)}</div></div>` : v.html + vraagHtml(v));
  }
  if (nu.stap === 1) kaart = `<div class="kop"><span class="pill">Vraag ${nu.vraag+1} van ${rij.length}</span>${luister(zegVraag(v))}</div>${vraagHtml(v)}`;
  if (nu.stap === 2) kaart = `<div class="twee"><div class="situatie"><div class="ticket"><div class="hd"><span>TICKET ${L.samen.ticket}</span><span>${L.samen.plek}</span></div><p>${L.samen.tekst}</p></div><div class="beeld">${L.samen.beeld}</div></div>
    <div class="opdracht"><div class="kop"><span class="pill">Stap ${nu.vraag+1} van ${rij.length}</span>${luister((nu.vraag ? '' : (L.samen.zeg || spreek(L.samen.tekst)) + ' ') + zegVraag(v))}</div>${vraagHtml(v)}</div></div>`;
  if (nu.stap === 3) kaart = `<div class="twee"><div><div class="kop"><h2>Nu zelf oefenen</h2>${luister(L.ff.zeg || 'Onthoud dit goed. ' + (L.ff.zegOnthoud || spreek(L.ff.onthoud.map(punt).join(' ') + ' ' + L.ff.regel)) + ' Ga nu zelf oefenen in ffRekenen. Succes!')}</div><ol class="onderdelen">${L.ff.onderdelen.map(x => `<li>${x}</li>`).join('')}</ol>
    <a class="primary oranje" id="ff" href="${L.ff.link}" target="_blank" rel="noopener">Open ffRekenen ↗</a></div>
    <div class="onthoud"><h3>Onthoud</h3>${L.ff.onthoud.map(x => `<b>${x}</b>`).join('')}<p>${L.ff.regel}</p></div></div>`;
  pagina.innerHTML = `<div class="mainlesson"><div class="lessonheading"><h1>${nu.stap===2 ? L.samen.titel : O.lessen[nu.l][1]}</h1><small>Les ${nu.l+1} van ${O.lessen.length}</small></div>
    <div class="tabs">${STAPPEN.map((s,i) => `<button class="tab ${i===nu.stap?'current':''}" data-stap="${i}" ${i===nu.stap?'aria-current="step"':''}>${i+1} · ${s}</button>`).join('')}</div>
    <div class="lessoncard">${kaart}</div>
    <div class="nav"><button class="secondary" id="terug">← Terug</button><span class="counter">${rij.length > 1 ? rij.map((_,i) => `<i class="${i===nu.vraag?'hier':''} ${nu.af.has(nu.stap+'-'+i)?'af':''}"></i>`).join('') : ''}</span><button class="primary" id="verder">${nu.stap===3 ? 'Les klaar ✓' : 'Volgende →'}</button></div></div>`;
  $('#terug').disabled = nu.stap === 0;
}
function vraagHtml(v){
  return `<p class="prompt">${v.vraag}</p>${v.keuze
    ? `<div class="choicegrid n${v.keuze.length}">${v.keuze.map((k,i) => `<button class="choice" data-k="${i}">${k[0]}</button>`).join('')}</div>`
    : `<form class="inputanswer"><input inputmode="decimal" autocomplete="off" aria-label="Jouw antwoord in ${v.eenheid}" placeholder="?"><span>${v.eenheid}</span><button class="primary">Controleer</button><button type="button" class="secondary" id="toonantwoord">Toon antwoord</button></form>`}
  <div class="feedback" aria-live="polite"></div>`;
}
function reactie(soort, tekst){
  const f = $('.feedback'); f.className = 'feedback ' + soort;
  f.innerHTML = `<span class="kopje" aria-hidden="true"></span><span><b>${{goed:'Goed zo!',fout:'Nog niet.',info:'Kijk mee:'}[soort]}</b> ${tekst}</span>`;
  if (soort !== 'fout') { nu.af.add(nu.stap+'-'+nu.vraag); document.querySelectorAll('.counter i')[nu.vraag]?.classList.add('af'); }
}
const huidig = () => vragen(LESSEN[lesId()])[nu.vraag];
/* Komma of punt als decimaalteken; 1.500 mag ook als duizendtal. */
function getal(s){
  s = s.trim().replace(/\s/g,'').replace(/[a-z]+$/i,'');
  if (/^\d{1,3}(\.\d{3})+(,\d+)?$/.test(s)) s = s.replace(/\./g,'');
  return /^\d+([.,]\d+)?$/.test(s) ? Number(s.replace(',','.')) : NaN;
}
function verder(r){
  const aantal = vragen(LESSEN[lesId()]).length;
  if (r > 0 && nu.stap === 3) { klaar[lesId()] = 1; bewaar(); return onderdeel(nu.o); }
  if (nu.vraag + r >= 0 && nu.vraag + r < aantal) nu.vraag += r;
  else { nu.stap += r; nu.vraag = r < 0 ? vragen(LESSEN[lesId()]).length - 1 : 0; }
  toon();
}

view.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.zeg) return zeg(b.dataset.zeg, b);
  if (b.dataset.o) return openLes(+b.dataset.o, +b.dataset.l);
  if (b.dataset.stap) { nu.stap = +b.dataset.stap; nu.vraag = 0; return toon(); }
  if (b.id === 'begin') return begin();
  if (b.dataset.onderdeel) return onderdeel(+b.dataset.onderdeel);
  if (b.id === 'terug') return verder(-1);
  if (b.id === 'verder') return verder(1);
  if (b.id === 'toonantwoord') return reactie('info', huidig().uitleg);
  if (b.dataset.k) {
    const v = huidig(), k = v.keuze[b.dataset.k];
    document.querySelectorAll('.choice').forEach(c => c.classList.remove('correct','wrong'));
    b.classList.add(k[2] ? 'correct' : 'wrong'); reactie(k[2] ? 'goed' : 'fout', k[1]);
    if (stemAan) zeg(k[2] ? zegGoed(v, k[1]) : zegFout(k[1]));
  }
});
/* bAArt leest elke pagina vanzelf voor en geeft gesproken feedback, tenzij de student de stem uitzet.
   Browsers laten geluid meestal pas toe na de eerste klik; tot die tijd wacht hij. */
let stemAan = true, straksPraten; try { stemAan = localStorage.getItem(KEY + '-stem') !== 'uit'; } catch {}
const magGeluid = () => navigator.userActivation?.hasBeenActive || geluid?.state === 'running';
function vanzelf(){
  clearTimeout(straksPraten);
  straksPraten = setTimeout(() => {
    const b = $('#pagina .luister');
    if (b && stemAan && magGeluid() && !b.classList.contains('bezig') && !navigator.connection?.saveData) zeg(b.dataset.zeg, b);
  }, 250);
}
function stemKnop(){
  const b = $('#stem'); b.textContent = stemAan ? '🔊' : '🔇'; b.setAttribute('aria-pressed', stemAan);
  b.title = b.ariaLabel = stemAan ? 'De stem van bAArt staat aan. Klik om uit te zetten.' : 'De stem van bAArt staat uit. Klik om aan te zetten.';
}
$('#stem').onclick = () => {
  stemAan = !stemAan; try { localStorage.setItem(KEY + '-stem', stemAan ? 'aan' : 'uit'); } catch {}
  stemKnop(); clearTimeout(straksPraten); stil(); if (stemAan) vanzelf();
};
stemKnop();
view.addEventListener('submit', e => {
  e.preventDefault();
  const v = huidig(), inp = e.target.querySelector('input'), g = getal(inp.value);
  inp.classList.remove('correct','wrong');
  if (Number.isNaN(g)) return reactie('fout', 'Typ een getal, bijvoorbeeld 12 of 1,5.');
  const ok = Math.abs(g - v.invul) < 1e-9; inp.classList.add(ok ? 'correct' : 'wrong');
  reactie(ok ? 'goed' : 'fout', ok ? v.uitleg : v.tip);
  if (stemAan) zeg(ok ? zegGoed(v, v.uitleg) : v.zegTip ? 'Nog niet. ' + v.zegTip : zegFout(v.tip));
});
$('#home').onclick = begin;
$('#help').onclick = () => $('#dialog').showModal();
$('#sluit').onclick = () => $('#dialog').close();
$('#wis').onclick = () => { if (confirm('Wil je alle voortgang op dit apparaat wissen?')) { klaar = {}; bewaar(); $('#dialog').close(); begin(); } };
begin();
/* Tussen 600 en 1020 pixels breed schaalt het hele frame mee; smaller is de telefoonweergave. */
function schaal(){ $('#stage').style.zoom = innerWidth >= 600 ? Math.min(1, (innerWidth - 20) / 1000) : ''; }
addEventListener('resize', schaal); schaal();
laadStem();
new MutationObserver(() => { alvast(); vanzelf(); }).observe(pagina, { childList:true });
/* Begroeting: meteen als de browser het toestaat, anders bij de eerste klik naast een knop. */
try { geluid = new (window.AudioContext || window.webkitAudioContext)(); } catch {}
vanzelf();
document.addEventListener('click', e => { if (!e.target.closest('button,a,input')) vanzelf(); }, { once:true });
