'use strict';
{
const API='https://api.quran.com/api/v4';
const WBW_AUDIO='https://audio.qurancdn.com/';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const pick=a=>a[Math.floor(Math.random()*a.length)];
const arNum=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const deNum=n=>n.toLocaleString('de-DE');

const I={
 note:'<svg viewBox="0 0 24 24"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>',
 play:'<svg viewBox="0 0 24 24"><path d="M7 4.5v15l12.5-7.5z"/></svg>',
 pause:'<svg viewBox="0 0 24 24"><path d="M8 5v14M16 5v14"/></svg>',
 stop:'<svg viewBox="0 0 24 24"><rect x="6" y="6" width="12" height="12" rx="1.5"/></svg>',
 mic:'<svg viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>',
 quiz:'<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M7.5 10h9M7.5 14h5"/></svg>',
 close:'<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>',
 back:'<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>',
 back10:'<svg viewBox="0 0 24 24"><path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/><text x="12" y="15.5" text-anchor="middle" font-size="7.5" font-family="sans-serif" fill="currentColor" stroke="none">10</text></svg>',
 fwd10:'<svg viewBox="0 0 24 24"><path d="M21 12a9 9 0 1 1-3-6.7"/><path d="M21 4v5h-5"/><text x="12" y="15.5" text-anchor="middle" font-size="7.5" font-family="sans-serif" fill="currentColor" stroke="none">10</text></svg>',
 lock:'<svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
 plus:'<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>'
};

const FONTS={
 hafs:{n:'Madina-Mushaf',d:'Schrift des Mushaf aus Medina (KFGQPC Hafs)',fam:'Hafs',f:'h',tj:true,pv:'بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ'},
 indopak:{n:'IndoPak',d:'Stil der Ausgaben aus Indien und Pakistan',fam:'IndoPak',f:'ip',tj:false,pv:'بِسۡمِ اللّٰهِ الرَّحۡمٰنِ'},
 amiri:{n:'Amiri Quran',d:'Klassisches Naskh',fam:"'Amiri Quran'",f:'u',tj:true,pv:'بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ'},
 sch:{n:'Scheherazade',d:'Klar, mit viel Platz für die Harakat',fam:"'Scheherazade New'",f:'u',tj:true,pv:'بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ'}
};
const QARIS=[['sa','Salman al-Utaybi (nur ganze Suren)'],[7,'Mishari Rashid al-Afasy'],[12,'Mahmoud Khalil al-Husary, Lehrmodus'],[6,'Mahmoud Khalil al-Husary'],[2,'Abdul Basit Abdul Samad, Murattal'],[1,'Abdul Basit Abdul Samad, Mujawwad'],[9,'Muhammad Siddiq al-Minshawi'],[3,'Abdur-Rahman as-Sudais'],[10,"Sa'ud ash-Shuraim"],[4,'Abu Bakr ash-Shatri'],[5,'Hani ar-Rifai'],[97,'Yasser ad-Dossari'],[161,'Khalifa at-Tunaiji']];
const TJC=new Set(TJ_COLORS.map(c=>c[0]));

/* Speicher */
const KEY='koran-app-v2';
const DEF={opt:{qari:'sa',font:'hafs',fs:1,tr:true,wbw:true,de:true,tj:false,flow:false},s:1,l:0,vc:'allah',notes:[],words:{},vocab:{},done:[]};
let st=JSON.parse(JSON.stringify(DEF));
try{const s=JSON.parse(localStorage.getItem(KEY)||'null');if(s&&typeof s==='object')st={...st,...s,opt:{...DEF.opt,...(s.opt||{})}}}catch(e){}
function save(){try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){toast('Der Browser lässt gerade kein Speichern zu.')}}

function toast(t){const d=document.createElement('div');d.className='toast';d.textContent=t;document.body.append(d);setTimeout(()=>d.remove(),2600)}

/* Text-Normalisierung für Vergleich und Suche */
const norm=s=>String(s).replace(/[ؐ-ًؚ-ٰٟۖ-ۭـ]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/ؤ/g,'و').replace(/ئ/g,'ي').trim();
const skel=s=>norm(s).replace(/[اويء]/g,'');
function lev(a,b){const m=a.length,n=b.length;if(!m)return n;if(!n)return m;let p=Array.from({length:n+1},(_,i)=>i);for(let i=1;i<=m;i++){const c=[i];for(let j=1;j<=n;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c}return p[n]}
const sim=(a,b)=>{if(!a&&!b)return 1;return 1-lev(a,b)/Math.max(a.length,b.length)};

/* Daten von quran.com */
const cache={ch:new Map(),key:new Map(),tj:new Map(),aud:new Map(),full:null};
let CH=null;
async function getJSON(u){const r=await fetch(u);if(!r.ok)throw new Error('HTTP '+r.status);return r.json()}
async function loadChapters(){
  if(CH)return CH;
  try{const c=JSON.parse(localStorage.getItem('koran-chapters')||'null');if(c&&c.length===114){CH=c;return CH}}catch(e){}
  const d=await getJSON(API+'/chapters?language=de');
  CH=d.chapters.map(c=>({n:c.id,name:c.name_simple,ar:c.name_arabic,vc:c.verses_count,bism:c.bismillah_pre,place:c.revelation_place}));
  try{localStorage.setItem('koran-chapters',JSON.stringify(CH))}catch(e){}
  return CH;
}
const textOf=h=>{const d=new DOMParser().parseFromString(h,'text/html');d.querySelectorAll('sup').forEach(s=>s.remove());return d.body.textContent.replace(/\s+/g,' ').trim()};
function prepVerse(v){
  const ws=v.words.filter(w=>w.char_type_name==='word');
  const de=DE_WBW[v.verse_key],useDe=!!de&&de.length===ws.length;
  return {key:v.verse_key,ch:+v.verse_key.split(':')[0],num:v.verse_number,de:textOf(v.translations?.[0]?.text||''),
    w:ws.map((w,i)=>({p:w.position,u:w.text_uthmani,ip:w.text_indopak||w.text_uthmani,h:w.text_qpc_hafs||w.text_uthmani,im:w.text_imlaei||w.text_uthmani,tr:w.transliteration?.text||'',gl:useDe?de[i]:'',en:!useDe,au:w.audio_url}))};
}
const WF='words=true&word_fields=text_uthmani,text_indopak,text_qpc_hafs,text_imlaei&translations=27';
async function loadChapter(n,onp){
  if(cache.ch.has(n))return cache.ch.get(n);
  let page=1,all=[];
  while(page){const d=await getJSON(`${API}/verses/by_chapter/${n}?${WF}&per_page=50&page=${page}`);all=all.concat(d.verses);onp&&onp(all.length);page=d.pagination.next_page}
  const vs=all.map(prepVerse);cache.ch.set(n,vs);vs.forEach(v=>cache.key.set(v.key,v));return vs;
}
async function loadKey(k){if(cache.key.has(k))return cache.key.get(k);const d=await getJSON(`${API}/verses/by_key/${k}?${WF}`);const v=prepVerse(d.verse);cache.key.set(k,v);return v}
async function loadTajweed(n){
  if(cache.tj.has(n+':'))return;
  const d=await getJSON(`${API}/quran/verses/uthmani_tajweed?chapter_number=${n}`);
  d.verses.forEach(v=>cache.tj.set(v.verse_key,tjTokens(v.text_uthmani_tajweed)));cache.tj.set(n+':',true);
}
function tjTokens(html){
  /* Schreibvarianten im Tajweed-Text von quran.com an den normalen Uthmani-Text angleichen */
  html=html.replace(/ٲ/g,'ٰ').replace(/ٮ/g,'ى').replace(/ى(<[^>]*>)?ٕ/g,'ئ$1').replace(/‌/g,'');
  const root=new DOMParser().parseFromString('<div>'+html+'</div>','text/html').body.firstChild,runs=[];
  const clean=t=>t.replace(/[<>]/g,'');
  root.childNodes.forEach(nd=>{
    if(nd.nodeType===3)runs.push([clean(nd.textContent),'']);
    else if(nd.nodeType===1&&!nd.classList.contains('end')){const c=(nd.getAttribute('class')||'').split(' ')[0];runs.push([clean(nd.textContent),TJC.has(c)?c:''])}
  });
  /* Beginnt ein farbiger Teil mit einem Zeichen ohne Grundbuchstaben, den Buchstaben davor mitnehmen, sonst trennt der Browser die Harakat ab */
  const MK=/[ؐ-ًؚ-ٰٟۖ-ۭ࣓-ࣿ]/;
  for(let i=1;i<runs.length;i++){
    const r=runs[i],p=runs[i-1];
    if(!r[0]||!MK.test(r[0][0])||!p[0])continue;
    let k=p[0].length-1;while(k>0&&MK.test(p[0][k]))k--;
    if(p[0][k]===' ')continue;
    r[0]=p[0].slice(k)+r[0];p[0]=p[0].slice(0,k);
  }
  const words=[[]];
  for(const [t,c] of runs)t.split(' ').forEach((p,i)=>{if(i>0)words.push([]);if(p)words[words.length-1].push([p,c])});
  const out=[];
  for(const w of words){if(!w.length)continue;const txt=w.map(r=>r[0]).join('');if(out.length&&/^[ۖ-ۭ۞۩]+$/.test(txt)){out[out.length-1].push(...w);continue}out.push(w)}
  return out.map(w=>w.map(([t,c])=>c?`<span class="${c}">${esc(t)}</span>`:esc(t)).join(''));
}
/* Den ganzen Korantext nur einmal laden, auch wenn mehrere Stellen gleichzeitig danach fragen */
let fullP=null,fullOnp=null;
function loadFull(onp){
  if(onp)fullOnp=onp;
  if(cache.full)return Promise.resolve(cache.full);
  if(!fullP)fullP=loadFullNow(b=>fullOnp&&fullOnp(b)).catch(e=>{fullP=null;throw e});
  return fullP;
}
async function loadFullNow(onp){
  const r=await fetch(API+'/quran/verses/imlaei');if(!r.ok)throw new Error('HTTP '+r.status);
  let txt;
  if(r.body&&r.body.getReader){const rd=r.body.getReader(),parts=[];let got=0;for(;;){const {done,value}=await rd.read();if(done)break;parts.push(value);got+=value.length;onp&&onp(got)}const all=new Uint8Array(got);let o=0;for(const p of parts){all.set(p,o);o+=p.length}txt=new TextDecoder().decode(all)}
  else txt=await r.text();
  const d=JSON.parse(txt),freq=new Map();
  const vs=d.verses.map(v=>{const raw=v.text_imlaei.split(/\s+/).filter(Boolean);const n=raw.map(norm);n.forEach(t=>freq.set(t,(freq.get(t)||0)+1));return {key:v.verse_key,raw,n}});
  cache.full={vs,freq};return cache.full;
}

/* Darstellung */
const font=()=>FONTS[st.opt.font]||FONTS.hafs;
const wtext=w=>w[font().f]||w.u;
function applyOpt(){
  const o=st.opt,b=document.body.classList;
  b.toggle('node',!o.de);b.add('flow');
  document.documentElement.style.setProperty('--fs',o.fs);
  document.documentElement.style.setProperty('--qf',font().fam);
}
function ncount(){const n=st.notes.length,b=$('#ncount');b.hidden=!n;b.textContent=n}

/* Einstellungen */
function renderSettings(){
  const o=st.opt,p=$('#settings');
  const sw=(k,t,d)=>`<label class="sw"><span>${t}${d?`<br><small class="mut">${d}</small>`:''}</span><input type="checkbox" data-opt="${k}" ${o[k]?'checked':''}></label>`;
  p.innerHTML=`<div class="ph"><h2>Einstellungen</h2><button class="ibtn" data-act="closeset" aria-label="Schließen">${I.close}</button></div>
  <div class="fld"><label for="qari">Qari</label><select id="qari">${QARIS.map(([id,n])=>`<option value="${id}" ${String(o.qari)===String(id)?'selected':''}>${esc(n)}</option>`).join('')}</select></div>
  <div class="fld"><span>Schriftstil</span><div class="fontprev">${Object.entries(FONTS).map(([k,f])=>`<button data-font="${k}" class="${o.font===k?'on':''}"><span><b>${f.n}</b><br><small class="mut">${f.d}</small></span><span class="q" style="font-family:${f.fam}">${f.pv}</span></button>`).join('')}</div></div>
  <div class="fld"><label for="fs">Schriftgröße arabisch: <b id="fsv">${Math.round(o.fs*100)} %</b></label><input type="range" id="fs" min="0.7" max="2" step="0.05" value="${o.fs}"></div>
  ${sw('de','Deutsche Bedeutung unter dem Vers','Übersetzung von Bubenheim und Elyas')}${sw('tj','Tajweed-Farben','Nicht im IndoPak-Stil')}
  <p class="mut small">Tippst du beim Lesen auf ein Wort, kannst du es einzeln anhören. Wort für Wort üben geht im Quiz und im Bereich Arabisch.</p>`;
  $('#qari').onchange=e=>{o.qari=e.target.value;save();stopAudio();toast('Qari gewechselt')};
  $('#fs').oninput=e=>{o.fs=+e.target.value;$('#fsv').textContent=Math.round(o.fs*100)+' %';applyOpt()};
  $('#fs').onchange=save;
}

/* Audio */
const aud=$('#aud'),aud2=$('#aud2');
let play={mode:null,key:null,a:null,to:0,ch:0,q:''},mini=null;
/* Salman al-Utaybi gibt es nur als ganze Suren (mp3quran.net, ohne Zeitmarken pro Vers) */
const SALMAN={url:'https://cdn.mp3quran.net/audio/salman-otaibi/r1/',
  /* Diese drei Suren gibt es nicht bei mp3quran.net, dafür im Archiv (Sure an-Nur: wohl dieselbe Aufnahme wie im YouTube-Video, ohne Takbir am Anfang) */
  extra:{12:1,18:1,24:1},extraUrl:'https://archive.org/download/002_20221104/',
  suras:new Set([1,2,3,10,11,12,14,18,19,24,23,25,32,36,38,39,40,46,48,50,52,55,56,58,59,61,62,63,64,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114])};
const ERSATZ='6';
const qName=id=>{const q=QARIS.find(x=>String(x[0])===String(id));return q?q[1]:''};
async function getAudio(ch,qari){
  const k=qari+':'+ch;if(cache.aud.has(k))return cache.aud.get(k);
  let a;
  if(qari==='sa'){const f=String(ch).padStart(3,'0')+'.mp3';a={url:(SALMAN.extra[ch]?SALMAN.extraUrl:SALMAN.url)+f,ts:[],whole:true}}
  else{
    const d=await getJSON(`${API}/chapter_recitations/${qari}/${ch}?segments=true`);
    a={url:d.audio_file.audio_url,ts:d.audio_file.timestamps.map(t=>{const rel=t.segments&&t.segments.length&&t.timestamp_from>0&&t.segments[0][1]<t.timestamp_from-50;return {...t,segments:(t.segments||[]).filter(s=>s.length>=3).map(s=>rel?[s[0],s[1]+t.timestamp_from,s[2]+t.timestamp_from]:s)}})};
  }
  cache.aud.set(k,a);return a;
}
async function playFrom(key,mode){
  try{
    const ch=+key.split(':')[0];let qari=String(st.opt.qari);
    if(qari==='sa'&&(mode==='verse'||!SALMAN.suras.has(ch))){
      qari=ERSATZ;
      toast(mode==='verse'?'Von Salman al-Utaybi gibt es nur ganze Suren. Diesen Vers liest al-Husary.':'Diese Sure hat Salman al-Utaybi nicht aufgenommen. Es liest al-Husary.');
    }
    const a=await getAudio(ch,qari);
    if(aud.src!==a.url){aud.src=a.url;await new Promise((res,rej)=>{aud.addEventListener('loadedmetadata',res,{once:true});aud.addEventListener('error',rej,{once:true});aud.load()})}
    if(a.whole){play={mode,key:'Sure '+ch,a,ch,to:Infinity,q:qari};aud.currentTime=0}
    else{
      const t=a.ts.find(x=>x.verse_key===key);
      if(!t)return toast('Für diesen Vers gibt es keine Aufnahme.');
      play={mode,key,a,ch,to:t.timestamp_to,q:qari};aud.currentTime=t.timestamp_from/1000;
    }
    await aud.play();playUI();
  }catch(e){toast('Audio lässt sich nicht laden. Bist du online?')}
}
function stopAudio(){aud.pause();play.mode=null;clearNow();playUI()}
function clearNow(){$$('.word.now').forEach(w=>w.classList.remove('now'));$$('.verse.cur').forEach(v=>v.classList.remove('cur'))}
function markNow(key,pos){
  const v=$(`.verse[data-key="${key}"]`);
  if(v&&!v.classList.contains('cur')){$$('.verse.cur').forEach(x=>x.classList.remove('cur'));v.classList.add('cur');if(play.mode==='sura')v.scrollIntoView({block:'center',behavior:'smooth'})}
  const w=v&&$(`.word[data-p="${pos}"]`,v);
  if(w&&!w.classList.contains('now')){$$('.word.now').forEach(x=>x.classList.remove('now'));w.classList.add('now')}
}
function tick(){
  if(aud.paused||!play.a)return;
  const ms=aud.currentTime*1000;
  if(play.mode==='verse'&&ms>=play.to-30){aud.pause();clearNow();playUI();return}
  const t=play.a.ts.find(x=>ms>=x.timestamp_from&&ms<x.timestamp_to);
  if(t){const nk=t.verse_key!==play.key;play.key=t.verse_key;const s=t.segments.find(x=>ms>=x[1]&&ms<x[2]);markNow(t.verse_key,s?s[0]:0);if(nk)updMini()}
  requestAnimationFrame(tick);
}
aud.addEventListener('play',()=>{requestAnimationFrame(tick);playUI()});
aud.addEventListener('pause',playUI);
aud.addEventListener('ended',()=>{play.mode=null;clearNow();playUI()});
function playUI(){
  const on=!aud.paused;
  $$('[data-act="vplay"]').forEach(b=>{const me=on&&play.mode==='verse'&&b.dataset.key===play.key;b.innerHTML=me?I.stop:I.play;b.setAttribute('aria-label',me?'Anhalten':'Vers anhören')});
  const sb=$('[data-act="splay"]');if(sb){const me=on&&play.mode==='sura';sb.innerHTML=(me?I.stop+' Anhalten':I.play+' Sure anhören')}
  if(!mini){mini=document.createElement('div');mini.className='mini';document.body.append(mini)}
  mini.hidden=!(on||play.mode)||curView()!=='lesen';updMini();
}
const mmss=s=>isFinite(s)?Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0'):'0:00';
function updMini(){
  if(!mini||mini.hidden)return;
  const qn=qName(play.q||st.opt.qari),sura=play.mode==='sura';
  mini.classList.toggle('wide',sura);
  mini.innerHTML=`<div class="mtxt small"><b>${esc(play.key||'')}</b> <span class="mut">${esc(qn)}</span>${sura?`<span class="mt mut" id="mtime">${mmss(aud.currentTime)} / ${mmss(aud.duration)}</span>`:''}</div>
  ${sura?`<div class="mbar"><input type="range" id="mseek" min="0" max="${isFinite(aud.duration)?Math.floor(aud.duration):0}" step="1" value="${Math.floor(aud.currentTime)}" aria-label="Stelle in der Sure"></div>`:''}
  <div class="mbtns">${sura?`<button class="ibtn" data-act="mback" aria-label="10 Sekunden zurück" title="10 Sekunden zurück">${I.back10}</button>`:''}<button class="ibtn mplay" data-act="mtoggle" aria-label="${aud.paused?'Weiter':'Pause'}">${aud.paused?I.play:I.pause}</button>${sura?`<button class="ibtn" data-act="mfwd" aria-label="10 Sekunden vor" title="10 Sekunden vor">${I.fwd10}</button>`:''}<button class="ibtn" data-act="mstop" aria-label="Beenden" title="Beenden">${I.close}</button></div>`;
  const sk=$('#mseek');if(sk){sk.oninput=()=>{aud.currentTime=+sk.value;$('#mtime').textContent=mmss(+sk.value)+' / '+mmss(aud.duration)}}
}
function seekBy(s){if(!play.a)return;aud.currentTime=Math.max(0,Math.min((aud.duration||0)-0.5,aud.currentTime+s));updTime()}
function updTime(){const t=$('#mtime'),sk=$('#mseek');if(t)t.textContent=mmss(aud.currentTime)+' / '+mmss(aud.duration);if(sk&&document.activeElement!==sk)sk.value=Math.floor(aud.currentTime)}
aud.addEventListener('timeupdate',updTime);
aud.addEventListener('durationchange',()=>updMini());

/* Lesen */
let readTok=0,goKey=null;
function suraItem(c){return `<button data-sura="${c.n}" class="${c.n===st.s?'on':''}"><span class="star">${c.n}</span><span class="nm"><span>${esc(c.name)}</span><small>${esc(SURA_DE[c.n-1])} · ${c.vc} Verse</small></span><span class="q" style="font-family:'Amiri Quran',serif">${esc(c.ar)}</span></button>`}
function drawSuraList(f){
  const q=(f||'').trim().toLowerCase();
  const list=CH.filter(c=>!q||String(c.n)===q||c.name.toLowerCase().includes(q)||SURA_DE[c.n-1].toLowerCase().includes(q)||c.ar.includes(f.trim()));
  $('#slist').innerHTML=list.map(suraItem).join('')||'<p class="mut">Keine Sure gefunden.</p>';
}
const backBar=(href,label,title)=>`<div class="backbar"><a class="btn" href="${href}" data-back>${I.back} ${esc(label)}</a>${title?`<b>${esc(title)}</b>`:''}</div>`;
/* #lesen = Surenliste, #lesen/24 = Sure 24 allein */
async function renderRead(arg){
  const box=$('#v-lesen');
  if(!CH){box.innerHTML='<p class="ldtxt">Lade die Suren …</p>';try{await loadChapters()}catch(e){box.innerHTML=offline();return}}
  const n=+arg;
  if(n>=1&&n<=114){
    if(st.s!==n){st.s=n;save();stopAudio()}
    const c=CH[n-1];
    box.innerHTML=`${backBar('#lesen','Suren',c.n+'. '+c.name)}<div id="rmain"></div>`;
    window.scrollTo({top:0});
    await drawSura();return;
  }
  readTok++;goKey=null;const c=CH[st.s-1];
  box.innerHTML=`<div class="vh"><div><h1>Koran lesen</h1><p class="mut" style="margin:4px 0 0">Wähle eine Sure.</p></div></div>
  ${st.s>1||st.read?`<button class="lastread" data-sura="${c.n}"><span class="star">${c.n}</span><span style="flex:1"><small class="mut">Weiterlesen</small><br><b>${esc(c.name)}</b> · ${esc(SURA_DE[c.n-1])}</span>${I.play}</button>`:''}
  <input type="search" id="ssearch" placeholder="Sure suchen, Name oder Nummer" aria-label="Sure suchen" style="margin-bottom:12px"><div class="surgrid" id="slist"></div>`;
  $('#ssearch').oninput=e=>drawSuraList(e.target.value);
  drawSuraList('');
}
const offline=()=>`<div class="empty">Keine Verbindung zu quran.com. Die App braucht Internet für den Korantext und die Rezitationen. Tajweed-Lektionen und Notizen gehen auch offline.</div>`;
async function drawSura(){
  const tok=++readTok,c=CH[st.s-1],m=$('#rmain');
  m.innerHTML=`<div class="banner"><div class="q" style="font-family:'Amiri Quran',serif">سُورَةُ ${esc(c.ar)}</div><h1>${esc(c.name)}</h1><p>${esc(SURA_DE[c.n-1])} · Sure ${c.n} · ${c.vc} Verse · ${c.place==='makkah'?'mekkanisch':'medinensisch'}</p><div class="row"><button class="btn pri" data-act="splay">${I.play} Sure anhören</button><button class="btn" data-act="openset">Qari und Schrift</button></div></div><div id="vbox"><p class="ldtxt">Lade Verse …</p><div class="loadbar"><i id="lb"></i></div></div>`;
  try{
    const vs=await loadChapter(c.n,k=>{const b=$('#lb');if(b&&tok===readTok)b.style.width=Math.round(k/c.vc*100)+'%'});
    if(st.opt.tj&&font().tj)await loadTajweed(c.n).catch(()=>toast('Tajweed-Farben ließen sich nicht laden.'));
    if(tok!==readTok||!$('#vbox'))return;
    $('#vbox').innerHTML=`${st.opt.tj&&font().tj?legendHTML(true):''}${c.bism&&c.n!==1?`<div class="bism q">بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ</div>`:''}${vs.map(verseHTML).join('')}`;
    playUI();
    if(goKey){const v=$(`.verse[data-key="${goKey}"]`);goKey=null;if(v){v.scrollIntoView({block:'center'});v.classList.add('cur');setTimeout(()=>v.classList.remove('cur'),2500)}}
  }catch(e){const b=$('#vbox');if(tok===readTok&&b)b.innerHTML=offline()}
}
function legendHTML(details){
  const inner=`<div class="legend tj">${TJ_COLORS.map(([c,t])=>`<span class="${c}"><i></i><span style="color:var(--ink)">${esc(t)}</span></span>`).join('')}</div>`;
  return details?`<details class="rule"><summary>Was bedeuten die Farben?</summary>${inner}</details>`:inner;
}
function tjFor(v){if(!st.opt.tj||!font().tj)return null;const t=cache.tj.get(v.key);return t&&t.length===v.w.length?t:null}
const noteFor=k=>st.notes.find(n=>n.v===k);
function verseHTML(v){
  const n=noteFor(v.key),tj=tjFor(v);
  return `<article class="verse" data-key="${v.key}"><div class="vtop">
  <button class="ibtn ${n?'has':''}" data-act="note" data-key="${v.key}" aria-label="Notiz zu Vers ${v.key}" title="Notiz">${I.note}</button><span class="key">${v.key}</span><span class="sp"></span>
  <button class="ibtn" data-act="vplay" data-key="${v.key}" aria-label="Vers anhören" title="Vers anhören">${I.play}</button>
  <button class="ibtn" data-act="check" data-key="${v.key}" aria-label="Vorlesen und prüfen" title="Vorlesen und prüfen">${I.mic}</button>
  ${v.w[0].en?'':`<button class="ibtn" data-act="vquiz" data-key="${v.key}" aria-label="Wörter zuordnen" title="Wörter zuordnen">${I.quiz}</button>`}</div>
  <div class="words q-line ${tj?'tj':''}">${v.w.map((w,i)=>`<button class="word" data-p="${w.p}" data-key="${v.key}" data-i="${i}"><span class="q">${tj?tj[i]:esc(wtext(w))}</span></button>`).join(' ')} <span class="vend">﴿${arNum(v.num)}﴾</span></div>
  <p class="de">${esc(v.de)}</p>${n?`<div class="vnote" data-act="note" data-key="${v.key}" title="Notiz bearbeiten">${esc(n.text)}</div>`:''}<div class="check" hidden></div></article>`;
}
function refreshVerse(key){const old=$(`.verse[data-key="${key}"]`),v=cache.key.get(key);if(old&&v){const t=document.createElement('div');t.innerHTML=verseHTML(v);old.replaceWith(t.firstElementChild);playUI()}}

function wordCard(key,i){
  const v=cache.key.get(key),w=v&&v.w[i];if(!w)return;
  $('#wcard').innerHTML=`<div class="wcard" role="dialog" aria-label="Wort"><div class="q">${esc(wtext(w))}</div>${w.gl?`<div class="gl">${esc(w.gl)}</div>`:''}<div class="row">${w.au?`<button class="btn" data-act="wplay" data-au="${esc(w.au)}">${I.play} Wort anhören</button>`:''}<button class="btn" data-act="wclose">Schließen</button></div></div>`;
}

/* Vorlesen prüfen */
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
let rec=null;
async function startCheck(key){
  if(rec)await finishCheck(true);
  const v=cache.key.get(key);if(!v)return;
  stopAudio();
  rec={key,v,heard:'',base:'',sess:'',live:true,chunks:[],url:null,err:'',srErr:''};
  const r=rec;
  /* Ohne https (z. B. übers WLAN mit http://192.168…) sperrt der Browser das Mikrofon komplett */
  if(!window.isSecureContext||!navigator.mediaDevices){
    r.live=false;r.blocked=true;drawCheck();return;
  }
  const b=$(`.verse[data-key="${key}"] [data-act="check"]`);if(b)b.classList.add('live');
  drawCheck();
  /* Erst die Erlaubnis fürs Mikrofon holen, dann die Erkennung starten */
  let stream=null;
  try{stream=await navigator.mediaDevices.getUserMedia({audio:true})}
  catch(e){r.err=e&&e.name==='NotAllowedError'?'Das Mikrofon ist blockiert. Tippe oben in der Adressleiste auf das Schloss und erlaube das Mikrofon.':'Kein Mikrofon gefunden.';r.live=false;if(b)b.classList.remove('live');drawCheck();return}
  if(rec!==r){stream.getTracks().forEach(t=>t.stop());return}
  /* Android kann nicht gleichzeitig aufnehmen und erkennen. Dort hat die Erkennung Vorrang. */
  const android=/Android/i.test(navigator.userAgent);
  if(SR&&android){stream.getTracks().forEach(t=>t.stop());stream=null;r.noRec=true}
  if(stream){
    r.stream=stream;
    try{const mr=new MediaRecorder(stream);r.mr=mr;mr.ondataavailable=e=>{if(e.data.size)r.chunks.push(e.data)};
      mr.onstop=()=>{r.url=URL.createObjectURL(new Blob(r.chunks,{type:mr.mimeType||'audio/webm'}));drawCheck()};mr.start()}
    catch(e){r.noRec=true}
  }
  if(SR){
    const s=new SR();s.lang='ar-SA';s.continuous=!android;s.interimResults=true;s.maxAlternatives=5;
    /* Erkannte Wörter aus früheren Durchgängen bleiben in r.base erhalten */
    s.onresult=e=>{let fin='',tmp='';for(let i=0;i<e.results.length;i++){const R=e.results[i],t=R.isFinal?bestAlt(R,r.v):R[0].transcript;if(R.isFinal)fin+=t+' ';else tmp+=t+' '}
      r.sess=fin.trim();r.heard=[r.base,r.sess,tmp.trim()].filter(Boolean).join(' ');drawCheck()};
    s.onerror=e=>{if(!['no-speech','aborted'].includes(e.error)){r.srErr=e.error==='not-allowed'||e.error==='service-not-allowed'?'Die Spracherkennung ist blockiert. Erlaube das Mikrofon für diese Seite.':e.error==='network'?'Die Spracherkennung braucht Internet.':e.error==='language-not-supported'?'Dein Browser erkennt kein Arabisch.':'Spracherkennung: '+e.error;drawCheck()}};
    s.onend=()=>{r.base=[r.base,r.sess].filter(Boolean).join(' ');r.sess='';if(r.live&&!r.srErr)try{s.start()}catch(_){}};
    r.sr=s;try{s.start()}catch(e){}
  }
  drawCheck();
}
async function finishCheck(discard){
  const r=rec;if(!r)return;r.live=false;
  try{r.sr&&r.sr.stop()}catch(e){}
  try{r.mr&&r.mr.state!=='inactive'&&r.mr.stop()}catch(e){}
  if(r.stream)r.stream.getTracks().forEach(t=>t.stop());
  const b=$(`.verse[data-key="${r.key}"] [data-act="check"]`);if(b)b.classList.remove('live');
  if(discard){const c=$(`.verse[data-key="${r.key}"] .check`);if(c)c.hidden=true;$$(`.verse[data-key="${r.key}"] .word`).forEach(w=>w.classList.remove('ok','miss'));rec=null;return}
  await new Promise(res=>setTimeout(res,600));
  r.res=compare(r.v,r.heard);drawCheck();
}
/* Für die Prüfung nur die Buchstaben: ohne Vokalzeichen, ohne Alif und Hamza (die schreibt die Erkennung mal so, mal so) */
const srN=s=>norm(s).replace(/[^ء-غف-ي]/g,'').replace(/[اء]/g,'');
const srWord=w=>w.im||w.u;
/* Vergleicht Buchstabe für Buchstabe über den ganzen Vers. So stört es nicht,
   wenn die Erkennung Wörter anders trennt oder zusammenschreibt. */
function compare(v,heard){
  const len=v.w.map(w=>srN(srWord(w)).length),E=[],W=[];
  v.w.forEach((w,i)=>{for(const ch of srN(srWord(w))){E.push(ch);W.push(i)}});
  const H=[...srN(heard)],m=E.length,n=H.length,hit=new Array(v.w.length).fill(0),N=n+1;
  if(m&&n){
    const D=new Uint16Array((m+1)*N),B=new Uint8Array((m+1)*N);
    for(let i=1;i<=m;i++){D[i*N]=i;B[i*N]=1}
    for(let j=1;j<=n;j++){D[j]=j;B[j]=2}
    for(let i=1;i<=m;i++)for(let j=1;j<=n;j++){
      const k=i*N+j,dg=D[k-N-1]+(E[i-1]===H[j-1]?0:1),up=D[k-N]+1,lf=D[k-1]+1;
      /* Bei Gleichstand das Gehörte der früheren Stelle zuordnen (wichtig, wenn ein Wort im Vers zweimal vorkommt) */
      if(up<=dg&&up<=lf){D[k]=up;B[k]=1}else if(dg<=lf){D[k]=dg;B[k]=0}else{D[k]=lf;B[k]=2}
    }
    let i=m,j=n;
    while(i>0||j>0){const b=i&&j?B[i*N+j]:i?1:2;
      if(b===0){if(E[i-1]===H[j-1])hit[W[i-1]]++;i--;j--}else if(b===1)i--;else j--}
  }
  const ok=new Set();
  len.forEach((l,i)=>{if(!n)return;if(!l||hit[i]/l>=(l<=2?.5:.65))ok.add(i)});
  return {ok,total:v.w.length};
}
/* Aus den Vorschlägen der Erkennung den nehmen, der am besten zum Vers passt */
function bestAlt(res,v){
  if(res.length<2)return res[0].transcript;
  const bg=s=>{const t=srN(s),o=[];for(let i=0;i<t.length-1;i++)o.push(t.slice(i,i+2));return o};
  const want=new Set(bg(v.w.map(srWord).join('')));
  let best=res[0].transcript,top=-1;
  for(let a=0;a<res.length;a++){const g=bg(res[a].transcript);if(!g.length)continue;const sc=g.filter(x=>want.has(x)).length/Math.sqrt(g.length);if(sc>top){top=sc;best=res[a].transcript}}
  return best;
}
function drawCheck(){
  const r=rec;if(!r)return;
  const c=$(`.verse[data-key="${r.key}"] .check`);if(!c)return;c.hidden=false;
  const ws=$$(`.verse[data-key="${r.key}"] .word`);
  let h='';
  if(r.blocked){
    c.innerHTML=`<p><b>Das Mikrofon ist hier gesperrt.</b> Browser erlauben das Mikrofon nur auf sicheren Seiten (https) oder direkt am PC. Über den WLAN-Link <code>${esc(location.host)}</code> geht es deshalb nicht.</p>
    <p class="small">Zum Testen auf einem Android-Handy mit Chrome: Öffne <code>chrome://flags</code>, suche „Insecure origins treated as secure“, trag <code>${esc(location.origin)}</code> ein, stell es auf „Enabled“ und starte Chrome neu.</p>
    <p class="small mut">Dauerhaft löst es eine https-Adresse für die App.</p><div class="row"><button class="btn" data-act="cclose">Schließen</button></div>`;
    return;
  }
  if(r.live){
    h=`<p><b>Ich höre zu.</b> Lies den Vers jetzt in deinem Tempo vor und tippe danach auf Fertig.</p>
    ${SR?`<p class="q" style="font-family:'Amiri Quran',serif;font-size:26px;line-height:2.2;min-height:1.5em">${esc(r.heard)}</p>`:'<p class="mut">Dein Browser hat keine Spracherkennung. Die Aufnahme läuft trotzdem, damit du dich mit dem Qari vergleichen kannst. Für die Wort-Prüfung nimm Chrome oder Edge.</p>'}
    <div class="row"><button class="btn pri" data-act="cdone">Fertig</button><button class="btn" data-act="ccancel">Abbrechen</button></div>`;
  }else if(r.res){
    ws.forEach((w,i)=>{w.classList.toggle('ok',r.res.ok.has(i));w.classList.toggle('miss',!r.res.ok.has(i))});
    const miss=r.v.w.filter((w,i)=>!r.res.ok.has(i));
    h=`<p><b>${r.res.ok.size} von ${r.res.total} Wörtern erkannt.</b> ${miss.length?'Rot markiert sind Wörter, die fehlten oder anders klangen.':'Alle Wörter waren da.'}</p>
    ${SR&&r.heard?`<p class="small mut">Gehört: <span class="q" style="font-family:'Amiri Quran',serif;font-size:20px">${esc(r.heard)}</span></p>`:''}
    ${r.url?`<p class="small mut">Deine Aufnahme:</p><audio controls src="${r.url}" style="width:100%"></audio>`:r.noRec?'<p class="small mut">Auf Android läuft nur die Erkennung, eine Aufnahme zum Nachhören gibt es dort nicht.</p>':''}
    <div class="row" style="margin-top:8px"><button class="btn" data-act="vplay" data-key="${r.key}">${I.play} Qari anhören</button><button class="btn pri" data-act="check" data-key="${r.key}">${I.mic} Nochmal</button><button class="btn" data-act="cclose">Schließen</button></div>
    <p class="small mut">Die Prüfung erkennt fehlende und falsch gelesene Wörter. Ghunna, Madd-Längen und Qalqala hört die Spracherkennung nicht. Dafür hörst du dir deine Aufnahme direkt nach dem Qari an.</p>`;
  }else h='<p class="mut">Werte aus …</p>';
  if(r.err||r.srErr)h+=`<p style="color:var(--bad)">${esc(r.err||r.srErr)}</p>`;
  c.innerHTML=h;playUI();
}

/* Notizen */
let selNote=null,noteTimer=0;
const fmtDate=t=>new Date(t).toLocaleDateString('de-DE',{day:'numeric',month:'short',year:'numeric'});
function dlg(html){$('#dlg').innerHTML=`<div class="dlg" data-act="dbg"><div role="dialog" aria-modal="true">${html}</div></div>`;const f=$('#dlg textarea,#dlg input');if(f)f.focus()}
const closeDlg=()=>{$('#dlg').innerHTML=''};
function noteDlg(key){
  const n=noteFor(key),v=cache.key.get(key);
  dlg(`<h2>Notiz zu Vers ${esc(key)}</h2>${v?`<p class="q" style="font-size:24px;line-height:2.2;margin:0">${v.w.map(w=>esc(wtext(w))).join(' ')}</p>`:''}<textarea id="ntext" placeholder="Was dir auffällt, Erklärungen, Fragen an deinen Lehrer">${esc(n?.text||'')}</textarea><div class="row"><button class="btn pri" data-act="nsave" data-key="${esc(key)}">Speichern</button>${n?`<button class="btn dang" data-act="ndel" data-id="${esc(n.id)}">Löschen</button>`:''}<button class="btn" data-act="dclose">Abbrechen</button></div>`);
}
function saveVerseNote(key){
  const t=$('#ntext').value.trim(),n=noteFor(key);
  if(!t){if(n)st.notes=st.notes.filter(x=>x!==n)}
  else if(n){n.text=t;n.u=Date.now()}
  else st.notes.unshift({id:Date.now().toString(36),v:key,title:'',text:t,c:Date.now(),u:Date.now()});
  save();closeDlg();refreshVerse(key);ncount();toast(t?'Notiz gespeichert':'Notiz gelöscht');
}
function renderNotes(){
  const box=$('#v-notizen'),qs=($('#nsearch')?.value||'').toLowerCase();
  const list=st.notes.slice().sort((a,b)=>b.u-a.u).filter(n=>!qs||(n.title+' '+n.text+' '+(n.v||'')).toLowerCase().includes(qs));
  if(selNote&&!st.notes.some(n=>n.id===selNote))selNote=null;
  if(!selNote&&list.length)selNote=list[0].id;
  const n=st.notes.find(x=>x.id===selNote);
  box.innerHTML=`<div class="vh"><div><h1>Notizen</h1><p class="mut" style="margin:4px 0 0">Eigene Notizen und Notizen zu Versen. Eine Vers-Notiz legst du beim Lesen über den Stift oben links am Vers an.</p></div><div class="row"><button class="btn pri" data-act="nnew">${I.plus} Neue Notiz</button><button class="btn" data-act="nexport">Sichern</button><label class="btn" for="nimport">Sicherung laden</label><input type="file" id="nimport" accept=".json,application/json" hidden></div></div>
  <div class="notes"><div class="nlist"><input type="search" id="nsearch" placeholder="Notizen durchsuchen" aria-label="Notizen durchsuchen" value="${esc(qs)}">${list.map(x=>`<button data-note="${esc(x.id)}" class="${x.id===selNote?'on':''}"><b>${esc(x.title||(x.v?'Vers '+x.v:'Ohne Titel'))}</b><span class="pv">${esc(x.text||'Noch leer')}</span><small>${x.v&&x.title?'Vers '+esc(x.v)+' · ':''}${fmtDate(x.u)}</small></button>`).join('')||'<div class="empty">Noch keine Notizen.</div>'}</div>
  <div>${n?`<div class="ned"><input type="text" id="ntitle" placeholder="${n.v?'Titel, zum Beispiel ein Stichwort zum Vers':'Titel'}" value="${esc(n.title)}" aria-label="Titel">${n.v?`<div class="row"><span class="mut">Vers ${esc(n.v)}</span><button class="btn" data-act="goverse" data-key="${esc(n.v)}">Vers im Koran öffnen</button></div>`:''}<textarea id="nbody" aria-label="Notiz">${esc(n.text)}</textarea><div class="row"><span class="mut small" id="nstate">Wird beim Tippen gespeichert</span><span style="flex:1"></span><button class="btn dang" data-act="ndel" data-id="${esc(n.id)}">Löschen</button></div></div>`:'<div class="empty">Leg eine Notiz an, zum Beispiel zu einer Tajweed-Regel oder zu einer Sure, die du gerade lernst.</div>'}</div></div>`;
  ncount();
  const s=$('#nsearch');s.oninput=()=>{const p=s.selectionStart;renderNotes();const s2=$('#nsearch');s2.focus();s2.setSelectionRange(p,p)};
  $('#nimport').onchange=importNotes;
  const upd=()=>{const x=st.notes.find(y=>y.id===selNote);if(!x)return;x.title=$('#ntitle').value;x.text=$('#nbody').value;x.u=Date.now();clearTimeout(noteTimer);$('#nstate').textContent='Speichert …';noteTimer=setTimeout(()=>{save();const e=$('#nstate');if(e)e.textContent='Gespeichert'},400)};
  if(n){$('#ntitle').oninput=upd;$('#nbody').oninput=upd}
}
function exportNotes(){
  const blob=new Blob([JSON.stringify({app:'koran-verstehen',version:3,saved:new Date().toISOString(),notes:st.notes,words:st.words,vocab:st.vocab,done:st.done,abc:st.abc||null,tjBest:st.tjBest||null},null,1)],{type:'application/json'});
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);const d=new Date();a.download=`koran-notizen-${d.getFullYear()}-${d.getMonth()+1}-${d.getDate()}.json`;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000);
}
async function importNotes(e){
  const f=e.target.files[0];if(!f)return;
  try{const d=JSON.parse(await f.text());if(!Array.isArray(d.notes))throw 0;let add=0;
    const okId=x=>/^[a-z0-9]{1,20}$/i.test(String(x));
    d.notes.forEach(n=>{if(n&&typeof n.text==='string'&&!st.notes.some(x=>x.id===String(n.id))){st.notes.push({id:okId(n.id)?String(n.id):Date.now().toString(36)+add,v:n.v&&/^\d{1,3}:\d{1,3}$/.test(n.v)?String(n.v):null,title:String(n.title||''),text:n.text,c:+n.c||Date.now(),u:+n.u||Date.now()});add++}});
    /* Lernstand übernehmen: jeweils den besseren Wert behalten */
    const isObj=x=>x&&typeof x==='object'&&!Array.isArray(x);
    const mergeCnt=(dst,src)=>{if(isObj(src))for(const k in src){const s=src[k];if(Array.isArray(s)&&s.length===2){const o=dst[k]||[0,0];dst[k]=[Math.max(o[0],+s[0]||0),Math.max(o[1],+s[1]||0)]}}};
    mergeCnt(st.words,d.words);mergeCnt(st.vocab,d.vocab);
    if(Array.isArray(d.done))d.done.forEach(x=>{if(TJ.some(l=>l.id===x)&&!st.done.includes(x))st.done.push(x)});
    if(isObj(d.tjBest)){const b=tjBest();for(const k in d.tjBest)b[k]=Math.max(b[k]||0,+d.tjBest[k]||0)}
    if(isObj(d.abc)){const a=abcSt();a.lvl=Math.max(a.lvl,Math.min(ABC.length,+d.abc.lvl||0));if(isObj(d.abc.best))for(const k in d.abc.best)a.best[k]=Math.max(a.best[k]||0,+d.abc.best[k]||0);if(isObj(d.abc.known))Object.assign(a.known,d.abc.known);mergeCnt(a.q,d.abc.q)}
    save();renderNotes();toast(add+' Notizen und dein Lernstand übernommen');
  }catch(err){toast('Die Datei ist keine Sicherung dieser App.')}
}

/* Tajweed */
const hl=s=>esc(s).replace(/\[(.+?)\]/g,'<span class="mk">$1</span>');
/* #tajweed = Übersicht, #tajweed/2 = Lektion, #tajweed/farben = Farben im Koran */
const TQ=10,TPASS=8;
const tjBest=()=>st.tjBest||(st.tjBest={});
function renderTj(arg){
  const box=$('#v-tajweed');tq=null;
  if(arg==='farben'){
    box.innerHTML=`${backBar('#tajweed','Tajweed','Farben im Koran')}<p class="intro">Schalte die Tajweed-Farben ein. Dann färbt die App beim Lesen jede Regel so ein:</p>${legendHTML(false)}<p class="mut">Die Markierung stammt von quran.com und funktioniert mit den Stilen Madina-Mushaf, Amiri und Scheherazade.</p><button class="btn pri" data-act="tjon">${st.opt.tj?'Tajweed-Farben sind an ✓':'Tajweed-Farben einschalten'}</button>`;return;
  }
  const li=arg!==undefined&&/^\d+$/.test(arg)?+arg:-1;
  if(li>=0&&TJ[li]){tjLesson(li);return}
  const b=tjBest(),n=TJ.filter(l=>st.done.includes(l.id)).length,nx=TJ.findIndex(l=>!st.done.includes(l.id));
  box.innerHTML=`<div class="vh"><div><h1>Tajweed</h1><p class="mut" style="margin:4px 0 0">Acht Lektionen. Lies die Regeln und mach danach das Quiz mit ${TQ} Fragen. Ab ${TPASS} richtigen ist die Lektion geschafft.</p></div></div>
  <div class="row" style="justify-content:space-between;margin-bottom:6px"><b>${n} von ${TJ.length} Lektionen geschafft</b>${nx>=0?`<a class="btn pri" href="#tajweed/${nx}" style="text-decoration:none">Weiter mit ${esc(TJ[nx].t)}</a>`:''}</div>
  <div class="prog" style="margin-bottom:16px"><i style="width:${n/TJ.length*100}%"></i></div>
  <div class="tjlist">${TJ.map((l,i)=>{const d=st.done.includes(l.id);return `<a class="tjc ${d?'done':''} ${i===nx?'now':''}" href="#tajweed/${i}"><span class="tjn">${d?'✓':i+1}</span><span class="tjt"><b>${esc(l.t)}</b><small>${l.r.length} Regeln${b[l.id]?` · bestes Quiz ${b[l.id]} %`:''}</small></span><span class="q">${esc(l.ar)}</span></a>`}).join('')}
  <a class="tjc" href="#tajweed/farben"><span class="tjn">●</span><span class="tjt"><b>Farben im Koran</b><small>Tajweed beim Lesen farbig anzeigen</small></span></a></div>`;
}
function tjLesson(li){
  const l=TJ[li],b=tjBest()[l.id];
  $('#v-tajweed').innerHTML=`${backBar('#tajweed','Tajweed',`${li+1}. ${l.t}`)}
  <div class="lh"><div><h1>${esc(l.t)}</h1><span class="mut">Lektion ${li+1} von ${TJ.length}</span></div><span class="q" style="font-family:'Amiri Quran',serif">${esc(l.ar)}</span></div>
  <p class="intro">${esc(l.intro)}</p>
  ${l.r.map(r=>`<div class="rule"><div class="rh"><h3>${esc(r.n)}</h3><span class="q" style="font-family:'Amiri Quran',serif">${esc(r.ar)}</span></div>${r.l?`<div class="let ${/[a-zäöü]/i.test(r.l)?'':'q'}" ${/[a-zäöü]/i.test(r.l)?'':`style="font-family:'Amiri Quran',serif"`}>${esc(r.l)}</div>`:''}<p>${esc(r.d)}</p><div class="ex">${r.x.map(x=>`<div class="exi"><span class="q">${hl(x[0])}</span>${x[1]?`<button class="lnk small" data-act="goverse" data-key="${esc(x[1])}">${esc(x[1])}</button>`:''}</div>`).join('')}</div></div>`).join('')}
  ${l.note?`<p class="intro mut">${esc(l.note)}</p>`:''}
  <div class="qcard" style="text-align:center"><p class="qq" style="margin-top:0">Jetzt üben</p><p class="mut">${TQ} Fragen zu ${esc(l.t)}. Ab ${TPASS} richtigen ist die Lektion geschafft.${b?` Dein bestes Ergebnis: ${b} %.`:''}</p>
  <div class="row" style="justify-content:center"><button class="btn pri" data-act="tjstart" data-les="${li}">Quiz starten</button>${TJ[li+1]?`<a class="btn" href="#tajweed/${li+1}" style="text-decoration:none">Nächste Lektion</a>`:''}</div></div>`;
}
/* Tajweed-Quiz */
let tq=null;
const MIM_IZHAR='ت ث ج د ذ ر ز س ش ص ض ط ظ ع غ ف ق ك ل ن ه و ي ء ح خ';
const tjLetters=(l,r)=>l.id==='mim'&&r.n==='Iẓhār shafawī'?MIM_IZHAR.split(' '):r.l&&!/[a-zäöü]/i.test(r.l)?r.l.split(' ').filter(Boolean):[];
const LETQ={nun:x=>`Auf ein Nūn sākin oder Tanwīn folgt <span class="q tjl">${x}</span>. Welche Regel gilt?`,mim:x=>`Auf ein Mīm sākin folgt <span class="q tjl">${x}</span>. Welche Regel gilt?`,lam:x=>`Nach dem Artikel „al“ kommt <span class="q tjl">${x}</span>. Wie sprichst du das Lām?`,gq:x=>`Zu welcher Regel gehört <span class="q tjl">${x}</span>?`};
function tjOpts(l,r){
  const own=shuf(l.r.filter(x=>x.n!==r.n).map(x=>x.n)),other=shuf(TJ.filter(x=>x!==l).flatMap(x=>x.r).map(x=>x.n));
  return shuf([r.n,...[...own,...other].filter((x,i,a)=>a.indexOf(x)===i).slice(0,3)]);
}
function tjQs(li){
  const l=TJ[li],pool=[];
  const ask=l.id==='zeichen'?'Welches Zeichen ist markiert?':l.id==='waqf'?'Was bedeutet dieses Zeichen?':'Welche Regel gilt an der markierten Stelle?';
  for(const r of l.r){
    for(const x of r.x)pool.push({r,prompt:ask,big:hl(x[0]),ref:x[1]});
    const ls=tjLetters(l,r);if(LETQ[l.id])for(const c of shuf(ls).slice(0,3))pool.push({r,prompt:LETQ[l.id](esc(c))});
    pool.push({r,prompt:l.id==='zeichen'||l.id==='waqf'?'Welches Zeichen ist gemeint?':'Welche Regel ist gemeint?',desc:r.d});
  }
  let qs=[];while(qs.length<TQ)qs=qs.concat(shuf(pool));
  return qs.slice(0,TQ).map(q=>({...q,opts:tjOpts(l,q.r)}));
}
function tqDraw(){
  const c=tq,q=c.qs[c.k];
  $('#v-tajweed').innerHTML=`${backBar('#tajweed/'+c.li,'Abbrechen',`${TJ[c.li].t} · Frage ${c.k+1} von ${TQ}`)}
  <div class="qcard"><div class="qhead"><div class="prog"><i style="width:${c.k/TQ*100}%"></i></div><span class="score">${c.ok} richtig</span></div>
  <p class="qq">${q.prompt}</p>
  ${q.big?`<div class="big"><span class="q" style="font-family:'Amiri Quran',serif;font-size:calc(48px*var(--fs));line-height:2.2">${q.big}</span>${q.ref?`<div class="mut small" style="text-align:center">Koran ${esc(q.ref)}</div>`:''}</div>`:''}
  ${q.desc?`<div class="tjdesc">${esc(q.desc)}</div>`:''}
  <div class="opts">${q.opts.map((o,k)=>`<button class="opt" data-act="tjo" data-v="${k}">${esc(o)}</button>`).join('')}</div><div id="tjfb"></div></div>`;
}
function tqAnswer(k){
  const c=tq;if(!c||c.done)return;c.done=true;const q=c.qs[c.k],ok=q.opts[k]===q.r.n;
  $$('#v-tajweed .opt').forEach((b,j)=>{b.disabled=true;if(q.opts[j]===q.r.n)b.classList.add('ok');else if(j===k)b.classList.add('bad')});
  if(ok)c.ok++;
  $('#tjfb').innerHTML=`<div class="fb ${ok?'ok':'bad'}"><b>${ok?'Richtig.':'Leider falsch.'}</b><p><b>${esc(q.r.n)}</b>: ${esc(q.r.d)}</p><button class="btn pri" data-act="tjnext">${c.k+1<TQ?'Weiter':'Ergebnis ansehen'}</button></div>`;
  $('#tjfb [data-act="tjnext"]').focus();
}
function tqNext(){
  const c=tq;if(!c)return;c.k++;c.done=false;
  if(c.k<TQ){tqDraw();window.scrollTo({top:0});return}
  const l=TJ[c.li],pct=Math.round(c.ok/TQ*100),pass=c.ok>=TPASS,b=tjBest();
  b[l.id]=Math.max(b[l.id]||0,pct);if(pass&&!st.done.includes(l.id))st.done.push(l.id);
  save();tq=null;const nx=TJ[c.li+1];
  $('#v-tajweed').innerHTML=`${backBar('#tajweed','Tajweed',l.t)}<div class="qcard result"><div class="big">${pct} %</div><p class="qq">${c.ok} von ${TQ} richtig</p>
  ${pass?`<p>Gut gemacht! Die Lektion ${esc(l.t)} ist geschafft.</p><div class="row" style="justify-content:center">${nx?`<a class="btn pri" href="#tajweed/${c.li+1}" style="text-decoration:none">Weiter mit ${esc(nx.t)}</a>`:''}<a class="btn" href="#tajweed" style="text-decoration:none">Zur Übersicht</a></div>`
  :`<p>Du brauchst mindestens ${TPASS} richtige. Lies die Regeln nochmal und versuch es erneut.</p><div class="row" style="justify-content:center"><button class="btn pri" data-act="tjstart" data-les="${c.li}">Nochmal versuchen</button><a class="btn" href="#tajweed/${c.li}" style="text-decoration:none">Regeln ansehen</a></div>`}</div>`;
  window.scrollTo({top:0});
}

/* Quiz */
const q={m:'match',src:'lern',vcat:'all',tl:-1,ok:0,bad:0,fix:null,done:false,cur:null};
const MODES=[['match','Wörter zuordnen'],['meaning','Vers-Bedeutung'],['vocab','Vokabeln'],['gap','Vers ergänzen'],['tajweed','Tajweed-Regel']];
/* wbw: nur Verse mit deutschen Wort-Bedeutungen */
async function getPool(wbw){
  const my=qTok;
  if(q.src==='cur'){
    const vs=await loadChapter(st.s),de=vs.filter(v=>!v.w[0].en);
    if(my!==qTok)throw STALE;
    if(!wbw)return vs;
    if(my!==qTok)throw STALE;
    if(de.length)return de;
    toast('Für diese Sure gibt es noch keine deutschen Wort-Bedeutungen. Ich nehme die Lern-Suren.');
    q.src='lern';const s=$('#qsel');if(s)s.value='lern';
  }
  const out=[];
  for(const it of LERN){if(it.keys){out.push(...await Promise.all(it.keys.map(loadKey)))}else out.push(...await loadChapter(it.n))}
  if(my!==qTok)throw STALE;
  return out;
}
/* Wechselt man die Quiz-Art, während noch Verse laden, darf die alte Frage nicht mehr erscheinen */
let qTok=0;const STALE={stale:true};
const VFLAT=VOCAB.flatMap(c=>c.w.map(w=>({ar:w[0],de:w[1],f:w[2],cat:c.k})));
function renderQuiz(){
  const sel=q.m==='tajweed'?`<option value="-1">Alle Lektionen</option>${TJ.map((l,i)=>`<option value="${i}" ${q.tl===i?'selected':''}>${esc(l.t)}</option>`).join('')}`
   :q.m==='vocab'?`<option value="all">Alle Wortgruppen</option>${VOCAB.map(c=>`<option value="${c.k}" ${q.vcat===c.k?'selected':''}>${esc(c.t)}</option>`).join('')}`
   :`<option value="lern" ${q.src==='lern'?'selected':''}>Lern-Suren mit deutschen Wörtern</option><option value="cur" ${q.src==='cur'?'selected':''}>Aktuelle Sure: ${esc(CH?CH[st.s-1].name:'Sure '+st.s)}</option>`;
  $('#v-quiz').innerHTML=`<div class="row" style="margin-bottom:10px">${MODES.map(([k,t])=>`<button class="chip" data-mode="${k}" aria-pressed="${q.m===k}">${t}</button>`).join('')}</div>
  <div class="row" style="margin-bottom:14px"><label for="qsel" class="mut">Auswahl</label><select id="qsel" style="width:auto;max-width:100%">${sel}</select><span class="score" id="score"></span></div><div class="qcard" id="qbox"></div>`;
  $('#qsel').onchange=e=>{const v=e.target.value;if(q.m==='tajweed')q.tl=+v;else if(q.m==='vocab')q.vcat=v;else q.src=v;q.fix=null;next()};
  next();
}
const score=()=>{const s=$('#score');if(s)s.textContent=`Richtig ${q.ok} · Falsch ${q.bad}`};
async function next(){
  q.done=false;const box=$("#qbox");if(!box)return;const tok=++qTok;
  try{
    if(['match','meaning','gap'].includes(q.m))box.innerHTML='<p class="mut">Lade Verse …</p>';
    await ({match:qMatch,meaning:qMeaning,vocab:qVocab,gap:qGap,tajweed:qTj})[q.m]();
  }catch(e){if(e===STALE||tok!==qTok)return;console.error(e);box.innerHTML=navigator.onLine&&!/fetch|network|HTTP|load/i.test(e&&e.message)?`<div class="empty">Da ist etwas schiefgelaufen. Tippe auf eine Quiz-Art, um neu zu starten.</div>`:offline()}
  score();
}
const optsHTML=(o,fn)=>`<div class="opts">${o.map((x,i)=>`<button class="opt${fn?' oa':''}" data-o="${i}">${fn?fn(x):esc(x)}</button>`).join('')}</div><div id="fb"></div>`;
const wbwHTML=v=>`<div class="wbw">${v.w.map(w=>`<span><span class="q">${esc(wtext(w))}</span><small>${esc(w.gl)}</small></span>`).join('')}</div>`;
function mark(k,ok,store){const s=(store[k]||[0,0]).slice();s[ok?0:1]++;store[k]=s}
const lvl=s=>{const [o,b]=s||[0,0];if(!o&&!b)return 0;return o>=3&&o>=b*2?2:1};

async function qMatch(){
  let v;
  if(q.fix){const my=qTok;v=cache.key.get(q.fix)||await loadKey(q.fix);q.fix=null;if(my!==qTok)throw STALE}
  if(!v||v.w[0].en){const p=(await getPool(true)).filter(x=>x.w.length>=2);v=pick(p)}
  const n=v.w.length,len=Math.min(6,n),s0=Math.floor(Math.random()*(n-len+1));
  const tiles=v.w.slice(s0,s0+len).map(w=>({...w,done:false,k:skel(w.u)}));
  const chips=shuf(tiles.map(t=>({k:t.k,gl:t.gl})));
  q.cur={v,tiles,chips,c:-1,t:-1,left:len,err:0};
  $('#qbox').innerHTML=`<p class="qq">Welches deutsche Wort gehört zu welchem arabischen?</p><p class="mut" style="margin:0">${esc(v.key)}${len<n?', Ausschnitt':''}. Tippe ein Wort unten an und dann das passende arabische Wort.</p>
  <div class="tiles">${tiles.map((t,k)=>`<button class="tile" data-tile="${k}"><span class="q">${esc(wtext(t))}</span><span class="slot">?</span></button>`).join('')}</div>
  <div class="pool">${chips.map((c,j)=>`<button data-chip="${j}">${esc(c.gl)}</button>`).join('')}</div><div id="fb"></div>`;
}
function selMatch(kind,i){
  const c=q.cur;if(q.m!=='match'||q.done||!c)return;
  if(kind==='t'){if(c.tiles[i].done)return;c.t=c.t===i?-1:i}else c.c=c.c===i?-1:i;
  $$('[data-tile]').forEach(b=>b.classList.toggle('sel',+b.dataset.tile===c.t));
  $$('[data-chip]').forEach(b=>b.classList.toggle('sel',+b.dataset.chip===c.c));
  if(c.c<0||c.t<0)return;
  const ch=c.chips[c.c],t=c.tiles[c.t],tb=$(`[data-tile="${c.t}"]`),cb=$(`[data-chip="${c.c}"]`);
  if(ch.k===t.k||ch.gl===t.gl){t.done=true;c.left--;mark(t.k,true,st.words);tb.classList.remove('sel');tb.classList.add('ok');tb.disabled=true;$('.slot',tb).textContent=t.gl;cb.hidden=true}
  else{c.err++;mark(t.k,false,st.words);tb.classList.add('bad');cb.classList.remove('sel');setTimeout(()=>tb.classList.remove('bad','sel'),450)}
  c.c=-1;c.t=-1;save();
  if(!c.left){q.done=true;c.err?q.bad++:q.ok++;score();
    $('#fb').innerHTML=`<div class="fb ${c.err?'bad':'ok'}"><b>${c.err?(c.err===1?'Ein Fehler':c.err+' Fehler')+', fast geschafft.':'Alles richtig.'}</b><p>${esc(c.v.de)}</p><button class="btn pri" data-act="qnext">Nächste Aufgabe</button></div>`;$('[data-act="qnext"]').focus()}
}
async function qMeaning(){
  const p=await getPool(false),v=pick(p);
  const others=[...new Set(shuf(p.filter(x=>x.de!==v.de)).map(x=>x.de))].slice(0,3);
  const opts=shuf([v.de,...others]);
  q.cur={ans:v.de,opts,explain:()=>v.w[0].en?`<p>${esc(v.de)}</p>`:`<p>Wort für Wort:</p>${wbwHTML(v)}`};
  $('#qbox').innerHTML=`<p class="qq">Was bedeutet dieser Vers?</p><p class="mut" style="margin:0">${esc(v.key)}</p><div class="big q">${v.w.map(w=>esc(wtext(w))).join(' ')}</div>${optsHTML(opts)}`;
}
async function qGap(){
  const p=(await getPool(true)).filter(x=>x.w.length>=3),v=pick(p);
  const idx=pick(v.w.map((w,i)=>i).filter(i=>skel(v.w[i].u).length>=2).concat([0])),t=v.w[idx];
  const seen=new Set([skel(t.u)]),others=[];
  for(const w of shuf(p.flatMap(x=>x.w))){const k=skel(w.u);if(!seen.has(k)&&!v.w.some(y=>skel(y.u)===k)){seen.add(k);others.push(w)}if(others.length===3)break}
  const opts=shuf([t,...others]);
  q.cur={ans:wtext(t),opts:opts.map(wtext),explain:()=>`<p>Richtig ist <span class="q" style="font-size:28px">${esc(wtext(t))}</span>: <b>${esc(t.gl)}</b></p>${wbwHTML(v)}`};
  $('#qbox').innerHTML=`<p class="qq">Welches Wort fehlt?</p><p class="mut" style="margin:0">${esc(v.key)}</p><div class="big q">${v.w.map((w,i)=>i===idx?'<span class="gapw">؟</span>':esc(wtext(w))).join(' ')}</div><p>${esc(v.de)}</p>${optsHTML(opts.map(wtext),a=>`<span class="q">${esc(a)}</span>`)}`;
}
function qVocab(){
  const list=VFLAT.filter(w=>q.vcat==='all'||w.cat===q.vcat);
  const sc=w=>{const [o,b]=st.vocab[w.ar]||[0,0];return o-2*b+Math.random()*2};
  const w=shuf(list).slice(0,6).sort((a,b)=>sc(a)-sc(b))[0];
  const others=[...new Set(shuf(VFLAT.filter(x=>x.de!==w.de)).map(x=>x.de))].slice(0,3);
  const opts=shuf([w.de,...others]);
  q.cur={ans:w.de,opts,vocab:w.ar,explain:()=>`<p><span class="q" style="font-family:'Amiri Quran',serif;font-size:28px">${esc(w.ar)}</span> bedeutet <b>${esc(w.de)}</b>.</p>${cache.full?`<p class="mut">Kommt rund ${deNum(countOf(w))}-mal im Koran vor.</p>`:''}`};
  $('#qbox').innerHTML=`<p class="qq">Was bedeutet dieses Wort?</p><div class="big q" style="font-family:'Amiri Quran',serif">${esc(w.ar)}</div>${optsHTML(opts)}`;
}
function qTj(){
  const ex=TJ.flatMap((l,li)=>l.r.flatMap(r=>r.x.map(x=>({l,li,r,t:x[0],ref:x[1]})))).filter(e=>q.tl<0||e.li===q.tl),e=pick(ex);
  const same=shuf(e.l.r.filter(r=>r.n!==e.r.n).map(r=>r.n)),other=shuf(TJ.flatMap(l=>l.r).map(r=>r.n).filter(n=>n!==e.r.n&&!same.includes(n)));
  const opts=shuf([e.r.n,...same.concat(other).slice(0,3)]);
  const ask=e.l.id==='zeichen'?'Welches Zeichen ist markiert?':e.l.id==='waqf'?'Wie heißt dieses Waqf-Zeichen?':'Welche Regel gilt an der markierten Stelle?';
  q.cur={ans:e.r.n,opts,explain:()=>`<p><b>${esc(e.r.n)}</b>: ${esc(e.r.d)}</p>`};
  $('#qbox').innerHTML=`<p class="qq">${ask}</p><p class="mut" style="margin:0">${esc(e.l.t)}${e.ref?', '+esc(e.ref):''}</p><div class="big"><span class="q" style="font-family:'Amiri Quran',serif">${hl(e.t)}</span></div>${optsHTML(opts)}`;
}
function answer(i){
  if(q.done||!q.cur||q.m==='match')return;q.done=true;
  const c=q.cur,ok=c.opts[i]===c.ans;
  $$('.opt').forEach((b,k)=>{b.disabled=true;if(c.opts[k]===c.ans)b.classList.add('ok');else if(k===i)b.classList.add('bad')});
  if(c.vocab){mark(c.vocab,ok,st.vocab);save()}
  ok?q.ok++:q.bad++;score();
  $('#fb').innerHTML=`<div class="fb ${ok?'ok':'bad'}"><b>${ok?'Richtig.':'Leider falsch.'}</b>${c.explain()}<button class="btn pri" data-act="qnext">Nächste Aufgabe</button></div>`;
  $('[data-act="qnext"]').focus();
}

/* Wortschatz */
const PRE=['','و','ف','ب','ك','ل','وب','فب','ول','فل','وك'];
function variants(f){
  const pre=f.length<=2?['','و','ف']:PRE,out=new Set();
  pre.forEach(p=>out.add(p+f));
  if(f.startsWith('ال')&&f.length>3){const b='لل'+f.slice(2);['','و','ف'].forEach(p=>out.add(p+b))}
  return out;
}
const VAR=new Map();
const varsOf=w=>{if(!VAR.has(w.ar)){const s=new Set();w.f.forEach(f=>variants(f).forEach(x=>s.add(x)));VAR.set(w.ar,s)}return VAR.get(w.ar)};
const countOf=w=>{let n=0;const fr=cache.full.freq;varsOf(w).forEach(x=>n+=fr.get(x)||0);return n};
let fullErr=false;
async function renderWords(){
  const box=$('#v-woerter'),cat=VOCAB.find(c=>c.k===st.vc)||VOCAB[0];
  const ready=!!cache.full;
  const items=cat.w.map(w=>({ar:w[0],de:w[1],f:w[2]})).map(w=>({...w,n:ready?countOf(w):0})).sort((a,b)=>b.n-a.n);
  const max=Math.max(1,...items.map(w=>w.n));
  const sure=VFLAT.filter(w=>lvl(st.vocab[w.ar])===2).length;
  box.innerHTML=`<div class="vh"><div><h1>Wortschatz</h1><p class="mut" style="margin:4px 0 0">Die häufigsten Wörter des Korans in sechs Gruppen. Tippe ein Wort an und du siehst, in welchen Versen es steht. ${sure} von ${VFLAT.length} Wörtern kannst du schon sicher.</p></div><button class="btn pri" data-act="vquizcat">Diese Gruppe üben</button></div>
  <div class="row">${VOCAB.map(c=>`<button class="chip" data-vcat="${c.k}" aria-pressed="${c.k===cat.k}">${esc(c.t)}</button>`).join('')}</div>
  <p class="intro" style="margin-top:14px">${esc(cat.d)}</p>
  ${ready?`<div class="bars">${items.slice(0,8).map(w=>`<div class="bar"><span><span class="q" style="font-family:'Amiri Quran',serif;font-size:22px">${esc(w.ar)}</span> ${esc(w.de)}</span><i style="width:${(w.n/max*100).toFixed(1)}%"></i><span class="mut">${deNum(w.n)}</span></div>`).join('')}</div>`
   :`<div class="ldtxt" id="fullld">${fullErr?offline():'Zähle die Wörter im ganzen Koran …<div class="loadbar"><i id="flb"></i></div>'}</div>`}
  <div class="vgrid">${items.map(w=>`<button class="vc ${lvl(st.vocab[w.ar])===2?'l2':''}" data-voc="${esc(w.ar)}"><span class="q" style="font-family:'Amiri Quran',serif">${esc(w.ar)}</span><b>${esc(w.de)}</b><small>${ready?'rund '+deNum(w.n)+'-mal':''}${lvl(st.vocab[w.ar])===2?' · sicher':''}</small></button>`).join('')}</div>`;
  if(!ready&&!fullErr){
    try{await loadFull(b=>{const e=$('#flb');if(e)e.style.width=Math.min(100,b/1602614*100)+'%'});if(location.hash==='#woerter')renderWords()}
    catch(e){fullErr=true;if(location.hash==='#woerter')renderWords()}
  }
}
async function vocabDetail(ar){
  const w=VFLAT.find(x=>x.ar===ar);if(!w)return;
  dlg(`<h2>Fundstellen</h2><p class="mut">Lade …</p>`);
  let full;try{full=await loadFull()}catch(e){if(!$('#dlg').innerHTML)return;dlg(`<h2>Fundstellen</h2>${offline()}<button class="btn" data-act="dclose">Schließen</button>`);return}
  if(!$('#dlg').innerHTML)return;
  const set=varsOf(w),hits=[];
  for(const v of full.vs){if(v.n.some(t=>set.has(t)))hits.push(v);if(hits.length>=60)break}
  const [o,b]=st.vocab[ar]||[0,0];
  dlg(`<div class="row" style="justify-content:space-between"><span class="q" style="font-family:'Amiri Quran',serif;font-size:44px;line-height:2">${esc(w.ar)}</span><button class="ibtn" data-act="dclose" aria-label="Schließen">${I.close}</button></div>
  <p style="margin:0"><b style="color:var(--lil);font-size:20px">${esc(w.de)}</b><br><span class="mut">Rund ${deNum(countOf(w))}-mal im Koran. Im Quiz ${o}-mal richtig, ${b}-mal falsch.</span></p>
  <p class="mut small" style="margin:0">Die ersten ${hits.length} Stellen. Tippe eine an, um den Vers zu öffnen.</p>
  <div class="hits">${hits.map(v=>`<button class="hit" data-act="goverse" data-key="${v.key}"><span>${v.key}</span><span class="q">${v.raw.map((r,i)=>set.has(v.n[i])?`<mark>${esc(r)}</mark>`:esc(r)).join(' ')}</span></button>`).join('')}</div>`);
}

/* Arabisch lernen */
const TAT='\u0640';
const abcSt=()=>{const a=st.abc||(st.abc={}),d={lvl:0,best:{},v:'ا',w:0,known:{},q:{}};for(const k in d)if(a[k]===undefined)a[k]=d[k];return a};
const abcBy=l=>ABC.find(x=>x.l===l);
const forms=L=>L.c?[L.l,L.l+TAT,TAT+L.l+TAT,TAT+L.l]:[L.l,L.l,TAT+L.l,TAT+L.l];
const FORMN=['allein','am Anfang','in der Mitte','am Ende'];
const cons=L=>L.l==='ا'?'ʾ':L.l==='و'?'w':L.l==='ي'?'y':L.t;
const arVoice=()=>window.speechSynthesis&&speechSynthesis.getVoices().find(v=>/^ar/i.test(v.lang));
if(window.speechSynthesis)speechSynthesis.onvoiceschanged=()=>{if(location.hash==='#arabisch')renderAbc()};
function say(t){const v=arVoice();if(!v)return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.voice=v;u.lang=v.lang;u.rate=.7;speechSynthesis.speak(u)}
const sayBtn=t=>arVoice()?`<button class="ibtn" data-abc="say" data-v="${esc(t)}" aria-label="Vorlesen" title="Vorlesen (Computerstimme)">${I.play}</button>`:'';
function syllables(L){
  const b=L.l==='ا'?'أ':L.l,c=cons(L);
  return [
   [b+'\u064E',c+'a','Fatḥa','kurzes a'],[b+'\u0650',c+'i','Kasra','kurzes i'],[b+'\u064F',c+'u','Ḍamma','kurzes u'],
   [L.l==='ا'?'آ':b+'\u064Eا',c+'ā','Fatḥa und Alif','langes ā'],[b+'\u0650ي',c+'ī','Kasra und Yāʾ','langes ī'],[b+'\u064Fو',c+'ū','Ḍamma und Wāw','langes ū'],
   [b+'\u064Bا',c+'an','Tanwīn Fatḥ','an'],[b+'\u064D',c+'in','Tanwīn Kasr','in'],[b+'\u064C',c+'un','Tanwīn Ḍamm','un'],
   ['اَ'+b+'\u0652','a'+c,'Sukūn','ohne Vokal'],['اَ'+b+'\u0651\u064E','a'+c+c+'a','Shadda','doppelt']
  ];
}
const MARKN={'\u064E':'Fatḥa','\u0650':'Kasra','\u064F':'Ḍamma','\u0652':'Sukūn','\u0651':'Shadda','\u064B':'Tanwīn an','\u064D':'Tanwīn in','\u064C':'Tanwīn un','\u0670':'kleines Alif (ā)','\u0653':'Madda'};
const BASEN={'ٱ':'Alif waṣl (stumm beim Weiterlesen)','أ':'Alif mit Hamza','إ':'Alif mit Hamza unten','آ':'Alif mit Madda','ة':'Tāʾ marbūṭa (t oder h)','ى':'Alif maqṣūra (langes ā)','ء':'Hamza','ؤ':'Hamza auf Wāw','ئ':'Hamza auf Yāʾ'};
function clusters(w){
  const out=[];for(const ch of w){if(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED]/.test(ch)&&out.length)out[out.length-1]+=ch;else out.push(ch)}
  return out.map((c,i)=>{const b=c[0],L=abcBy(b),silentL=b==='ل'&&c.length===1&&out[i+1]&&out[i+1].includes('ّ');
    return {c,name:silentL?'Lām, stumm':BASEN[b]||(L?L.n:b),marks:silentL?['Sonnenbuchstabe folgt']:[...c.slice(1)].map(m=>MARKN[m]).filter(Boolean)}});
}
/* Lernpfad: Buchstaben der Reihe nach, jeder mit 15 Fragen, ab 80 % ist der nächste frei */
const NQ=15,PASS=12;
const EXTRAS=[['vokale','Vokale','Kurze und lange Vokale lesen',4],['aehnlich','Ähnliche Buchstaben','Welche Punkte machen den Unterschied',6],['verbinden','Verbinden','Wie Buchstaben im Wort zusammenhängen',10],['ueben','Wiederholen','Gemischte Fragen zu allem, was du schon kannst',2]];
const lvlOf=()=>Math.min(ABC.length,abcSt().lvl||0);
function renderAbc(arg){
  const a=abcSt(),lvl=lvlOf(),box=$('#v-arabisch');lq=null;
  if(arg!==undefined&&/^\d+$/.test(arg)){const i=+arg;if(i<=lvl&&ABC[i]){abcLesson(i);return}location.hash='#arabisch';return}
  const ex=EXTRAS.find(x=>x[0]===arg);
  if(ex){
    if(lvl<ex[3]){location.hash='#arabisch';return}
    box.innerHTML=backBar('#arabisch','Lernpfad',ex[1])+({vokale:abcVowels,aehnlich:abcSimilar,verbinden:abcJoin,ueben:()=>'<div class="qcard" id="abcq"></div>'})[ex[0]]();
    if(ex[0]==='ueben')abcNext();
    return;
  }
  const nx=ABC[lvl];
  box.innerHTML=`<div class="vh"><div><h1>Arabisch lernen</h1><p class="mut" style="margin:4px 0 0">Du lernst die Buchstaben der Reihe nach. Zu jedem gibt es ein Quiz mit ${NQ} Fragen. Hast du mindestens ${PASS} richtig, also 80 %, ist der nächste Buchstabe frei.</p></div></div>
  <div class="row" style="justify-content:space-between;margin-bottom:6px"><b>${lvl} von ${ABC.length} Buchstaben geschafft</b>${nx?`<button class="btn pri" data-abc="open" data-v="${lvl}">Weiter mit ${esc(nx.n)} <span class="q" style="font-family:'Amiri Quran',serif;font-size:24px;color:inherit">${nx.l}</span></button>`:'<span class="mut">Alle Buchstaben geschafft. Mā shāʾ Allāh!</span>'}</div>
  <div class="prog"><i style="width:${lvl/ABC.length*100}%"></i></div>
  <div class="path">${ABC.map((L,i)=>{const s=i<lvl?'done':i===lvl?'now':'lock',b=a.best[L.l];
    return `<button class="node ${s}" data-abc="${s==='lock'?'locked':'open'}" data-v="${i}" aria-label="${esc(L.n)}${s==='lock'?', gesperrt':''}">${s==='lock'?`<span class="lk">${I.lock}</span>`:''}${s==='done'&&b?`<span class="pct">${b} %</span>`:''}<span class="q">${L.l}</span><small>${s==='now'?'Jetzt':esc(L.n)}</small></button>`}).join('')}</div>
  <h2 style="margin:0 0 10px">Mehr üben</h2>
  <div class="extras">${EXTRAS.map(([k,t,d,need])=>lvl>=need?`<button data-abc="x" data-v="${k}"><b>${t}</b><small>${d}</small></button>`:`<button class="lock" data-abc="xlocked" data-v="${need}"><b>${t}</b><small>${I.lock} Frei ab ${need} Buchstaben</small></button>`).join('')}</div>`;
}
function letterCard(L){
  const f=forms(L),hw=ABC_START[L.l];
  return `<div class="abcd"><div class="abcbig q">${L.l}</div><div class="abcinfo"><h2>${esc(L.n)} <span class="mut">· ${esc(L.t)}</span></h2><p>${esc(L.d)}</p><p class="mut small">Aussprache: ${esc(L.m)}${L.c?'':' · verbindet sich nicht mit dem nächsten Buchstaben'}</p>
  <div class="abcforms">${f.map((x,i)=>`<div><span class="q">${x}</span><small>${FORMN[i]}</small></div>`).join('')}</div>
  <div class="abcex"><span class="q">${esc(L.x[0])}</span><span><b>${esc(L.x[1])}</b>, ${esc(L.x[2])}<br><small class="mut">Koran ${esc(L.x[3])}</small></span><button class="btn" data-abc="play" data-v="${esc(L.x[4])}">${I.play} Anhören</button></div>
  ${hw?`<div class="abcex"><span class="q">${esc(hw[0])}</span><span class="mut small">Fängt mit ${esc(L.n)} an</span><button class="btn" data-abc="play" data-v="${esc(hw[1])}">${I.play} Anhören</button></div>`:''}
  ${arVoice()?`<div class="row" style="margin-top:8px"><button class="btn" data-abc="say" data-v="${esc(ABC_AR[L.l]||L.l)}">${I.play} Namen anhören</button></div>`:''}</div></div>`;
}
let lq=null;
function abcLesson(i){
  const L=ABC[i],b=abcSt().best[L.l];
  lq=null;
  $('#v-arabisch').innerHTML=`${backBar('#arabisch','Lernpfad',`${i+1}. ${L.n}`)}${letterCard(L)}
  <div class="qcard" style="text-align:center;margin-top:16px"><p class="qq" style="margin-top:0">Bereit?</p><p class="mut">${NQ} Fragen zu ${esc(L.n)}${i?' und den Buchstaben davor':''}. Ab ${PASS} richtigen Antworten ${ABC[i+1]?`ist ${esc(ABC[i+1].n)} frei`:'hast du alle Buchstaben geschafft'}.${b?` Dein bestes Ergebnis: ${b} %.`:''}</p><button class="btn pri" data-abc="start" data-v="${i}">Quiz starten</button></div>`;
}
/* Fragen bauen */
const hearOf=L=>ABC_START[L.l]||[L.x[0],L.x[4]];
function distract(L,n){
  const i=ABC.indexOf(L),g=(ABC_GROUPS.find(([s])=>s.split(' ').includes(L.l))||[''])[0].split(' ').filter(x=>x&&x!==L.l).map(abcBy);
  const near=[1,2,3,-1,-2].map(d=>ABC[i+d]).filter(Boolean);
  const out=[];for(const x of [...shuf(g),...near,...shuf(ABC)])if(x&&x!==L&&!out.includes(x))out.push(x);
  return shuf(out.slice(0,n+1)).slice(0,n);
}
function makeQ(L,type){
  const ds=distract(L,3),opts=shuf([L,...ds]);
  const letters={opts:opts.map(x=>({v:x.l,label:x.l,ar:true})),ans:L.l};
  switch(type){
    case 'name':return {L,type,prompt:'Wie heißt dieser Buchstabe?',big:L.l,opts:opts.map(x=>({v:x.l,label:x.n})),ans:L.l,ex:`Das ist <b>${esc(L.n)}</b>, gesprochen ${esc(L.t)}.`};
    case 'pick':return {L,type,prompt:`Welcher Buchstabe ist ${esc(L.n)}?`,...letters,ex:`<span class="q" style="font-size:30px">${L.l}</span> ist <b>${esc(L.n)}</b>.`};
    case 'sound':{const o=[L,...ds,...shuf(ABC)].filter((x,k,arr)=>arr.findIndex(y=>y.t===x.t)===k).slice(0,4);
      return {L,type,prompt:'Wie klingt dieser Buchstabe?',big:L.l,opts:shuf(o).map(x=>({v:x.l,label:x.t})),ans:L.l,ex:`<b>${esc(L.n)}</b> klingt ${esc(L.t)}. ${esc(L.d)}`}}
    case 'hear':{const [w,au]=hearOf(L);return {L,type,prompt:'Hör zu: Mit welchem Buchstaben fängt das Wort an?',audio:au,...letters,ex:`Das Wort war <span class="q" style="font-size:30px">${esc(w)}</span>. Es fängt mit <b>${esc(L.n)}</b> an.`}}
    case 'say':return {L,type,prompt:'Hör zu: Welchen Buchstaben hörst du?',sayText:ABC_AR[L.l]||L.l,...letters,ex:`Du hast <b>${esc(L.n)}</b> gehört.`};
    case 'form':{const f=forms(L),k=L.c?1+Math.floor(Math.random()*3):3;return {L,type,prompt:`Dieser Buchstabe steht ${FORMN[k]}. Welcher ist es?`,big:f[k],...letters,ex:`Das ist <b>${esc(L.n)}</b> ${FORMN[k]}.`}}
  }
}
function genQs(i){
  const L=ABC[i],types=shuf(['pick','sound','hear','form'].concat(arVoice()?['say']:[]));types.unshift('name');
  const nT=i?10:NQ,qs=[];
  for(let k=0;k<nT;k++)qs.push(makeQ(L,types[k%types.length]));
  for(let k=nT;k<NQ;k++)qs.push(makeQ(ABC[Math.floor(Math.random()*i)],pick(types)));
  const first=qs.shift();return [first,...shuf(qs)];
}
function lqDraw(){
  const c=lq,q=c.qs[c.k];
  $('#v-arabisch').innerHTML=`${backBar('#arabisch','Abbrechen',`${ABC[c.i].n} · Frage ${c.k+1} von ${NQ}`)}
  <div class="qcard"><div class="qhead"><div class="prog"><i style="width:${c.k/NQ*100}%"></i></div><span class="score">${c.ok} richtig</span></div>
  <p class="qq">${q.prompt}</p>
  ${q.big?`<div class="big q" style="font-family:'Amiri Quran',serif;font-size:calc(80px*var(--fs))">${esc(q.big)}</div>`:''}
  ${q.audio||q.sayText?`<button class="hear" data-abc="replay" aria-label="Nochmal anhören">${I.play}</button><p class="mut small" style="text-align:center;margin-top:-6px">Tippe zum Anhören</p>`:''}
  <div class="opts ${q.opts[0].ar?'optsar':''}">${q.opts.map((o,k)=>`<button class="opt" data-abc="lo" data-v="${k}">${esc(o.label)}</button>`).join('')}</div><div id="abcfb"></div></div>`;
  lqSound();
}
function lqSound(){const q=lq&&lq.qs[lq.k];if(!q)return;if(q.audio){aud2.src=WBW_AUDIO+q.audio;aud2.play().catch(()=>{})}else if(q.sayText)say(q.sayText)}
function lqAnswer(k){
  const c=lq;if(!c||c.done)return;c.done=true;const q=c.qs[c.k],ok=q.opts[k].v===q.ans;
  $$('#v-arabisch .opt').forEach((b,j)=>{b.disabled=true;if(q.opts[j].v===q.ans)b.classList.add('ok');else if(j===k)b.classList.add('bad')});
  if(ok)c.ok++;
  const s=abcSt(),m=(s.q[q.L.l]||[0,0]).slice();m[ok?0:1]++;s.q[q.L.l]=m;save();
  $('#abcfb').innerHTML=`<div class="fb ${ok?'ok':'bad'}"><b>${ok?'Richtig.':'Leider falsch.'}</b><p>${q.ex}</p><button class="btn pri" data-abc="lnext">${c.k+1<NQ?'Weiter':'Ergebnis ansehen'}</button></div>`;
  $('#abcfb [data-abc="lnext"]').focus();
}
function lqNext(){
  const c=lq;if(!c)return;c.k++;c.done=false;
  if(c.k<NQ){lqDraw();window.scrollTo({top:0});return}
  const a=abcSt(),L=ABC[c.i],pct=Math.round(c.ok/NQ*100),pass=c.ok>=PASS;
  a.best[L.l]=Math.max(a.best[L.l]||0,pct);
  let opened=false;if(pass){a.known[L.l]=true;if(c.i>=lvlOf()){a.lvl=c.i+1;opened=true}}
  save();lq=null;const nx=ABC[c.i+1];
  $('#v-arabisch').innerHTML=`${backBar('#arabisch','Lernpfad',L.n)}<div class="qcard result">
  <div class="big">${pct} %</div><p class="qq">${c.ok} von ${NQ} richtig</p>
  ${pass?`<p>${opened&&nx?`Gut gemacht! <b>${esc(nx.n)}</b> <span class="q" style="font-family:'Amiri Quran',serif;font-size:28px">${nx.l}</span> ist jetzt frei.`:opened?'Gut gemacht! Du hast alle 28 Buchstaben geschafft.':'Bestanden.'}</p>
   <div class="row" style="justify-content:center">${nx?`<button class="btn pri" data-abc="open" data-v="${c.i+1}">Weiter mit ${esc(nx.n)}</button>`:''}<a class="btn" href="#arabisch">Zum Lernpfad</a></div>`
  :`<p>Du brauchst mindestens ${PASS} richtige Antworten. Schau dir ${esc(L.n)} nochmal an und versuch es erneut.</p>
   <div class="row" style="justify-content:center"><button class="btn pri" data-abc="start" data-v="${c.i}">Nochmal versuchen</button><button class="btn" data-abc="open" data-v="${c.i}">${esc(L.n)} ansehen</button></div>`}</div>`;
  window.scrollTo({top:0});
}
function abcVowels(){
  const a=abcSt(),L=abcBy(a.v)||ABC[1];
  return `<p class="intro">Arabisch schreibt nur die Konsonanten als Buchstaben. Die kurzen Vokale stehen als kleine Zeichen darüber oder darunter. Wähle einen Buchstaben und lies die Silben.</p>
  <div class="abcpick">${ABC.map(x=>`<button data-abc="v" data-v="${x.l}" class="q ${x.l===L.l?'on':''}">${x.l}</button>`).join('')}</div>
  ${L.l==='ا'?'<p class="mut">Das Alif selbst trägt keine Vokale. Sie stehen auf dem Hamza (أ), deshalb siehst du hier أ.</p>':''}
  <div class="syl">${syllables(L).map(([ar,tr,n,d])=>`<div><span class="q">${ar}</span><b>${esc(tr)}</b><small>${esc(n)}<br>${esc(d)}</small>${sayBtn(ar)}</div>`).join('')}</div>
  ${arVoice()?'<p class="mut small">Die Silben liest eine Computerstimme vor. Für echte Aussprache hör dir die Beispielwörter bei den Buchstaben an.</p>':'<p class="mut small">Dein Gerät hat keine arabische Computerstimme. Die Beispielwörter bei den Buchstaben kannst du trotzdem anhören, die liest ein Qari.</p>'}`;
}
function abcSimilar(){
  return `<p class="intro">Viele Buchstaben haben dieselbe Grundform und unterscheiden sich nur durch Punkte. Wenn du auf die Punkte achtest, hast du die Hälfte schon gelernt.</p>
  <div class="simgrid">${ABC_GROUPS.map(([g,t])=>`<div class="rule"><div class="q simq">${g.split(' ').map(l=>`<button data-abc="seljump" data-v="${l}" title="${esc(abcBy(l)?.n||'')}">${l}</button>`).join('')}</div><p>${esc(t)}</p></div>`).join('')}</div>`;
}
function abcJoin(){
  const a=abcSt(),w=ABC_WORDS[a.w]||ABC_WORDS[0],cs=clusters(w[0]);
  return `<p class="intro">Fast alle Buchstaben verbinden sich mit dem nächsten und ändern dabei ihre Form. Sechs verbinden sich nicht nach links: <span class="q" style="font-size:26px">ا د ذ ر ز و</span>. Nach ihnen beginnt der nächste Buchstabe neu.</p>
  <div class="row" style="margin-bottom:12px">${ABC_WORDS.map((x,i)=>`<button class="chip q" data-abc="w" data-v="${i}" aria-pressed="${i===a.w}" style="font-size:22px;padding:0 14px">${esc(x[0])}</button>`).join('')}</div>
  <div class="qcard"><div class="big q">${esc(w[0])}</div><p style="text-align:center;margin:0"><b>${esc(w[1])}</b>, ${esc(w[2])}</p>
  <p class="mut" style="margin:14px 0 6px">So setzt sich das Wort zusammen, von rechts nach links:</p>
  <div class="split2">${cs.map(c=>`<div><span class="q">${esc(c.c)}</span><b>${esc(c.name)}</b><small>${esc(c.marks.join(', ')||'ohne Zeichen')}</small></div>`).join('')}</div></div>`;
}
/* Übungen */
const ABCQ=[['name','Buchstabe erkennen'],['form','Form erkennen'],['silbe','Silbe lesen'],['wort','Wort lesen']];
let aq={m:'name',ok:0,bad:0,cur:null,done:false};
function abcPick(){
  const a=abcSt(),sc=L=>{const [o,b]=a.q[L.l]||[0,0];return o-2*b+Math.random()*3};
  return shuf(ABC.slice(0,Math.max(1,lvlOf()))).slice(0,8).sort((x,y)=>sc(x)-sc(y))[0];
}
function abcNext(){
  const box=$('#abcq');if(!box)return;aq.done=false;
  const L=abcPick(),others=n=>shuf(ABC.filter(x=>x.l!==L.l)).slice(0,n);
  let q,big,opts,ans,ex;
  if(aq.m==='name'){q='Wie heißt dieser Buchstabe?';big=L.l;ans=L.n;opts=shuf([L,...others(3)]).map(x=>x.n);ex=`<b>${esc(L.n)}</b> spricht man ${esc(L.t)}. ${esc(L.d)}`}
  else if(aq.m==='form'){const i=1+Math.floor(Math.random()*3);q=`Welcher Buchstabe steht hier ${FORMN[i]}?`;big=forms(L)[i];ans=L.l;opts=shuf([L,...others(3)]).map(x=>x.l);ex=`Das ist <b>${esc(L.n)}</b> ${FORMN[i]}. Allein sieht es so aus: <span class="q" style="font-size:28px">${L.l}</span>`}
  else if(aq.m==='silbe'){const s=syllables(L),k=Math.floor(Math.random()*9),cur=s[k];q='Wie liest man diese Silbe?';big=cur[0];ans=cur[1];
    const pool=[...new Set([...s.slice(0,9).map(x=>x[1]),...others(3).map(x=>syllables(x)[k][1])])].filter(x=>x!==ans);opts=shuf([ans,...shuf(pool).slice(0,3)]);ex=`<b>${esc(cur[1])}</b>: ${esc(L.n)} mit ${esc(cur[2])} (${esc(cur[3])}).`}
  else{q='Wie liest man dieses Wort?';big=L.x[0];ans=L.x[1];opts=shuf([L,...others(3)]).map(x=>x.x[1]);ex=`<b>${esc(L.x[1])}</b> heißt „${esc(L.x[2])}“, Koran ${esc(L.x[3])}. <button class="btn" data-abc="play" data-v="${esc(L.x[4])}">${I.play} Anhören</button>`}
  aq.cur={L,ans,opts,ex};
  box.innerHTML=`<div class="row" style="margin-bottom:12px">${ABCQ.map(([k,t])=>`<button class="chip" data-abc="qm" data-v="${k}" aria-pressed="${aq.m===k}">${t}</button>`).join('')}<span class="score">Richtig ${aq.ok} · Falsch ${aq.bad}</span></div>
  <p class="qq">${q}</p><div class="big q" style="font-size:calc(64px*var(--fs))">${esc(big)}</div>
  <div class="opts ${aq.m==='form'?'optsar':''}">${opts.map((o,i)=>`<button class="opt ${aq.m==='form'?'q':''}" data-abc="o" data-v="${i}">${esc(o)}</button>`).join('')}</div><div id="abcfb"></div>`;
}
function abcAnswer(i){
  if(aq.done||!aq.cur)return;aq.done=true;const c=aq.cur,ok=c.opts[i]===c.ans,a=abcSt();
  $$('#abcq .opt').forEach((b,k)=>{b.disabled=true;if(c.opts[k]===c.ans)b.classList.add('ok');else if(k===i)b.classList.add('bad')});
  const s=(a.q[c.L.l]||[0,0]).slice();s[ok?0:1]++;a.q[c.L.l]=s;if(ok&&s[0]>=4&&s[0]>=s[1]*2)a.known[c.L.l]=true;save();
  ok?aq.ok++:aq.bad++;
  $('#abcfb').innerHTML=`<div class="fb ${ok?'ok':'bad'}"><b>${ok?'Richtig.':'Leider falsch.'}</b><p>${c.ex}</p><button class="btn pri" data-abc="next">Weiter</button></div>`;
  $('#abcfb [data-abc="next"]').focus();
}
document.addEventListener('click',e=>{
  const t=e.target.closest('[data-abc]');if(!t)return;
  const a=abcSt(),v=t.dataset.v;
  switch(t.dataset.abc){
    case 'open':goHash('#arabisch/'+v);break;
    case 'locked':{const p=ABC[+v-1];toast(`Noch gesperrt. Schaffe zuerst ${p?p.n:'den Buchstaben davor'} mit 80 %.`);break}
    case 'x':location.hash='#arabisch/'+v;break;
    case 'xlocked':toast(`Wird frei, wenn du ${v} Buchstaben geschafft hast.`);break;
    case 'start':lq={i:+v,k:0,ok:0,done:false,qs:genQs(+v)};lqDraw();window.scrollTo({top:0});break;
    case 'lo':lqAnswer(+v);break;
    case 'lnext':lqNext();break;
    case 'replay':lqSound();break;
    case 'seljump':{const i=ABC.findIndex(x=>x.l===v);if(i<=lvlOf())location.hash='#arabisch/'+i;else toast(`${ABC[i].n} ist noch gesperrt.`);break}
    case 'v':a.v=v;save();go();break;
    case 'w':a.w=+v;save();go();break;
    case 'play':aud2.src=WBW_AUDIO+v;aud2.play().catch(()=>toast('Audio lässt sich nicht abspielen.'));break;
    case 'say':say(v);break;
    case 'qm':aq.m=v;abcNext();break;
    case 'o':abcAnswer(+v);break;
    case 'next':abcNext();break;
  }
});

/* Navigation */
const R={lesen:renderRead,arabisch:renderAbc,tajweed:renderTj,quiz:renderQuiz,woerter:renderWords,notizen:renderNotes};
const VIEWS=Object.keys(R);
function go(){
  let [v,arg]=location.hash.slice(1).split('/');if(!VIEWS.includes(v))v='lesen';
  VIEWS.forEach(x=>{$('#v-'+x).hidden=x!==v});
  $$('#tabs a').forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+v));
  $('#wcard').innerHTML='';
  if(!arg)window.scrollTo({top:0});
  if(v!=='lesen'&&(play.mode||!aud.paused))stopAudio();
  if(v!=='lesen'&&rec)finishCheck(true);
  try{arg=arg?decodeURIComponent(arg):undefined}catch(e){arg=undefined}
  R[v](arg);
}
const nav=v=>goHash('#'+v);
const goHash=h=>{if(location.hash===h)go();else location.hash=h};
const curView=()=>location.hash.slice(1).split('/')[0]||'lesen';
function openVerse(key){const ch=+key.split(':')[0];closeDlg();goKey=key;if(location.hash==='#lesen/'+ch)drawSura();else location.hash='#lesen/'+ch}
window.addEventListener('hashchange',go);
/* Ein Link auf die Seite, auf der man schon ist, soll sie trotzdem neu zeigen (z. B. Regeln ansehen nach dem Quiz) */
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(a&&a.getAttribute('href')===location.hash){e.preventDefault();go()}});
/* Nach Änderungen in den Einstellungen die offene Ansicht neu zeichnen, damit Schrift und Farben sofort stimmen */
function refreshView(){const v=curView();if(v==='lesen'){if($('#rmain'))drawSura()}else if(v==='quiz')next();else if(v==='arabisch'&&lq)lqDraw();else if(v==='tajweed'&&tq)tqDraw();else if(v!=='notizen')go()}
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeDlg();$('#wcard').innerHTML='';$('#settings').hidden=true}});
$('#opensettings').onclick=()=>{renderSettings();$('#settings').hidden=false};
document.addEventListener('change',e=>{
  const t=e.target;
  if(t.dataset.opt){st.opt[t.dataset.opt]=t.checked;save();applyOpt();if(t.dataset.opt==='tj')refreshView()}
});
document.addEventListener('click',e=>{
  const t=e.target.closest('[data-act],[data-sura],[data-font],[data-les],[data-mode],[data-o],[data-tile],[data-chip],[data-vcat],[data-voc],[data-note],.word');
  if(!t){if(!e.target.closest('.wcard'))$('#wcard').innerHTML='';return}
  const d=t.dataset,a=d.act;
  if(a==='dbg'){if(e.target===t)closeDlg();return}
  if(d.sura){st.read=1;save();location.hash='#lesen/'+d.sura;return}
  if(d.font){st.opt.font=d.font;save();applyOpt();renderSettings();refreshView();return}
  if(d.mode){q.m=d.mode;q.fix=null;renderQuiz();return}
  if(d.o!==undefined){answer(+d.o);return}
  if(d.tile!==undefined){selMatch('t',+d.tile);return}
  if(d.chip!==undefined){selMatch('c',+d.chip);return}
  if(d.vcat){st.vc=d.vcat;save();renderWords();return}
  if(d.voc){vocabDetail(d.voc);return}
  if(d.note){selNote=d.note;renderNotes();return}
  if(t.classList.contains('word')&&!a){if(rec&&rec.live)return;wordCard(d.key,+d.i);return}
  if(d.les!==undefined&&!a){location.hash='#tajweed/'+d.les;return}
  switch(a){
    case 'closeset':$('#settings').hidden=true;break;
    case 'openset':renderSettings();$('#settings').hidden=false;break;
    case 'splay':if(!aud.paused&&play.mode==='sura')stopAudio();else{const first=$('.verse.cur')?.dataset.key||`${st.s}:1`;playFrom(first,'sura')}break;
    case 'vplay':if(!aud.paused&&play.mode==='verse'&&play.key===d.key)stopAudio();else playFrom(d.key,'verse');break;
    case 'mtoggle':aud.paused?aud.play():aud.pause();break;
    case 'mstop':stopAudio();break;
    case 'mback':seekBy(-10);break;
    case 'mfwd':seekBy(10);break;
    case 'wplay':aud2.src=WBW_AUDIO+d.au;aud2.play().catch(()=>toast('Wort-Audio lässt sich nicht abspielen.'));break;
    case 'wclose':$('#wcard').innerHTML='';break;
    case 'note':noteDlg(d.key);break;
    case 'nsave':saveVerseNote(d.key);break;
    case 'ndel':{const n=st.notes.find(x=>x.id===d.id);if(!n)break;if(t.dataset.sure!=='1'){t.dataset.sure='1';t.textContent='Wirklich löschen?';break}st.notes=st.notes.filter(x=>x!==n);save();closeDlg();ncount();if(n.v)refreshVerse(n.v);if(!$('#v-notizen').hidden)renderNotes();toast('Notiz gelöscht');break}
    case 'dclose':closeDlg();break;
    case 'nnew':{const n={id:Date.now().toString(36),v:null,title:'',text:'',c:Date.now(),u:Date.now()};st.notes.unshift(n);selNote=n.id;save();renderNotes();$('#ntitle').focus();break}
    case 'nexport':exportNotes();break;
    case 'goverse':openVerse(d.key);break;
    case 'check':startCheck(d.key);break;
    case 'cdone':finishCheck(false);break;
    case 'ccancel':finishCheck(true);break;
    case 'cclose':{const k=rec?.key;rec=null;if(k)refreshVerse(k);break}
    case 'vquiz':q.m='match';q.fix=d.key;q.src='cur';nav('quiz');break;
    case 'qnext':next();break;
    case 'tjq':q.m='tajweed';q.tl=+d.les;nav('quiz');break;
    case 'tjstart':tq={li:+d.les,k:0,ok:0,done:false,qs:tjQs(+d.les)};tqDraw();window.scrollTo({top:0});break;
    case 'tjo':tqAnswer(+d.v);break;
    case 'tjnext':tqNext();break;
    case 'tjdone':{const id=TJ[+d.les].id;st.done=st.done.includes(id)?st.done.filter(x=>x!==id):[...st.done,id];save();renderTj();break}
    case 'tjon':st.opt.tj=true;if(!FONTS[st.opt.font].tj)st.opt.font='hafs';save();applyOpt();toast('Tajweed-Farben sind an');if(curView()==='tajweed')renderTj('farben');break;
    case 'vquizcat':q.m='vocab';q.vcat=st.vc;nav('quiz');break;
  }
});

applyOpt();ncount();go();
{const sp=$('#splash');if(sp){setTimeout(()=>{sp.classList.add('out');setTimeout(()=>sp.remove(),600)},1200);sp.onclick=()=>sp.classList.add('out')}}
if('serviceWorker' in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js').catch(()=>{});
}
