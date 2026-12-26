/* NO BRAINCELLS — playable core. Uses the supplied catalogue/database and scratch engine. */
'use strict';
(()=>{
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const DB=window.NO_BRAINCELLS_CHARACTERS;
const categories=(typeof ANIME_CATEGORIES!=='undefined'?ANIME_CATEGORIES:[]);
const KEY='nobraincells_v2';
let state; try{state=JSON.parse(localStorage.getItem(KEY))||{};}catch(e){state={};}
state.points=Number(state.points)||0; state.progress=state.progress||{}; state.settings=state.settings||{language:'en',sfx:true,vfx:true};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(state));}catch(e){}};
let selected=null, current=null, scratch=null, roundLocked=false, currentPool=[], poolIndex=0;
function toast(msg){const t=$('#toast');if(t){t.textContent=msg;t.classList.remove('hidden');setTimeout(()=>t.classList.add('hidden'),2300);}}
function show(id){$$('.view').forEach(v=>v.classList.remove('active'));const el=$('#view-'+id);if(el)el.classList.add('active');window.scrollTo(0,0);}
document.addEventListener('click',e=>{const b=e.target.closest('[data-nav]');if(!b)return;const id=b.dataset.nav;show(id);if(id==='profile')renderProfile();if(id==='leaderboard')renderLeaderboard();});
function getAnimeCharacters(id){
  if(!DB) return [];
  // First try the catalogue ID exactly as before.
  let found = DB.getCharacters(id);
  if(found && found.length) return found;

  const cat = categories.find(item => item.id === id);
  if(!cat || !Array.isArray(DB.list)) return [];

  // The catalogue uses readable/hyphenated IDs while the character database
  // uses compact IDs (for example attack-on-titan vs aot). Match by anime name.
  const clean = value => String(value || '').toLowerCase().replace(/[^a-z0-9]/g, '');
  const targetName = clean(cat.name);
  let record = DB.list.find(item => clean(item.name) === targetName);

  // Handle the catalogue's longer display name for Frieren.
  if(!record) {
    record = DB.list.find(item => {
      const candidate = clean(item.name);
      return candidate && targetName &&
        (candidate.startsWith(targetName) || targetName.startsWith(candidate));
    });
  }

  return record && Array.isArray(record.characters) ? record.characters.slice() : [];
}
function renderCatalogue(){const grid=$('#catalogueGrid');if(!grid)return;grid.innerHTML='';categories.forEach(cat=>{const count=getAnimeCharacters(cat.id).length;const card=document.createElement('button');card.className='catalogue-card character-card';card.type='button';card.innerHTML=`<span class="catalogue-emoji">${cat.emoji||'★'}</span><strong>${cat.name}</strong><small>${count} characters</small>`;card.addEventListener('click',()=>openInfo(cat));grid.append(card);});if(!categories.length)grid.innerHTML='<p>Anime catalogue data did not load. Check data/anime.js.</p>';}
function openInfo(cat){selected=cat;$('#infoName').textContent=cat.name;const cover=$('#infoCover');if(cover){cover.src=cat.cover||'';cover.alt=cat.name;cover.onerror=()=>{cover.style.display='none';};cover.style.display='block';}const p=state.progress[cat.id]||{};$('#statRounds').textContent=p.rounds||0;$('#statDone').textContent=p.done||0;$('#statBest').textContent=p.best||0;$('#statPoints').textContent=p.points||0;show('info');}
function normalize(s){return String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]/g,'');}
function imageCandidates(ch,cat){const folder=cat.name;const name=ch.name;const safe=name.replace(/[\\/:*?"<>|]/g,'').trim();const slug=ch.id;return [`images/${cat.id}/${slug}.png`,`images/${cat.id}/${slug}.jpg`,`images/${cat.id}/${safe}_main.png`,`images/${cat.id}/${safe}_main.jpg`,`images/${folder}/${safe}_main.png`,`images/${folder}/${safe}_main.jpg`,ch.referenceImageUrl].filter(Boolean);}
function loadImage(ch,cat){return new Promise(resolve=>{const candidates=imageCandidates(ch,cat);let i=0;const img=$('#characterPhoto');img.onload=()=>resolve(true);img.onerror=()=>{i++;if(i<candidates.length)img.src=candidates[i];else resolve(false);};img.src=candidates[0];});}
function scoreFor(p){return Math.max(100,Math.round((100-Math.min(100,p))/10)*100);}
async function startRound(){if(!selected)return;const chars=getAnimeCharacters(selected.id).filter(c=>c&&c.name);if(!chars.length){toast('No character records found for this anime.');return;}if(!currentPool.length||poolIndex>=currentPool.length){currentPool=chars.slice().sort(()=>Math.random()-.5);poolIndex=0;}current=currentPool[poolIndex++];roundLocked=false;$('#roundResult').classList.add('hidden');$('#nextRoundBtn').classList.add('hidden');$('#guessInput').value='';$('#guessInput').disabled=false;$('#guessForm').classList.remove('hidden');$('#gameHeading').textContent=selected.name;const ok=await loadImage(current,selected);if(!ok){$('#scratchStatus').textContent='Character image not found in images folder. Check image folder names and paths.';$('#characterPhoto').removeAttribute('src');show('game');return;}show('game');if(scratch){scratch.destroy();scratch=null;}const canvas=$('#scratchCanvas');if(window.NO_BRAINCELLS_SCRATCH){scratch=window.NO_BRAINCELLS_SCRATCH.create(canvas,{onProgress:p=>{$('#scratchStatus').textContent=`${Math.floor(p.revealedPercent)}% revealed`;}});}else{$('#scratchStatus').textContent='Scratch engine did not load. Check data/scratch-engine.js.';}}
function finishRound(correct){if(roundLocked)return;roundLocked=true;const pct=scratch?scratch.getRevealedPercent():100;const result=$('#roundResult');const p=state.progress[selected.id]||(state.progress[selected.id]={rounds:0,done:0,best:0,points:0});p.rounds=(p.rounds||0)+1;let earned=0;if(correct){earned=scoreFor(pct)+500;state.points+=earned;p.done=(p.done||0)+1;p.points=(p.points||0)+earned;p.best=Math.max(p.best||0,earned);if(scratch)scratch.revealAll();$('#roundResult').innerHTML=`<p>🎉 CORRECT!</p><p class="result-answer">${current.name}</p><p>${selected.name}</p><p>Image revealed: ${Math.floor(pct)}%</p><p>Points earned: ${earned} (+500 completion bonus)</p>`;}else{state.points=Math.max(0,state.points-100);$('#roundResult').innerHTML=`<p>NOT QUITE 💀</p><p>Correct answer: <b>${current.name}</b></p><p>-100 points</p>`;if(scratch)scratch.revealAll();}save();result.classList.remove('hidden');$('#guessForm').classList.add('hidden');$('#nextRoundBtn').classList.remove('hidden');$('#scratchStatus').textContent=correct?'Character revealed!':'Round finished.';}
$('#startBtn')?.addEventListener('click',()=>{currentPool=[];poolIndex=0;startRound();});$('#nextRoundBtn')?.addEventListener('click',startRound);
$('#guessForm')?.addEventListener('submit',e=>{e.preventDefault();if(!current||roundLocked)return;const guess=normalize($('#guessInput').value);const answers=[current.name,...(current.acceptedNames||[])].map(normalize);finishRound(answers.includes(guess));});
$('#searchInput')?.addEventListener('input',e=>{const q=e.target.value.toLowerCase();$$('#catalogueGrid button').forEach(b=>b.classList.toggle('hidden',!b.textContent.toLowerCase().includes(q)));});
function renderProfile(){const name=state.guestName||(state.guestName='LARPER-'+Math.floor(1000+Math.random()*9000));$('#pfName').textContent=name;$('#pfPoints').textContent=state.points;$('#pfCols').textContent=Object.values(state.progress).filter(p=>(p.done||0)>0).length;$('#pfBadges').textContent=Object.values(state.progress).filter(p=>(p.done||0)>=10).length;$('#pfStreak').textContent=state.streak||0;save();}
function renderLeaderboard(){if($('#lbPoints'))$('#lbPoints').textContent=state.points;if($('#lbStreak'))$('#lbStreak').textContent=(state.streak||0)+' days';}
$$('[data-setting]').forEach(b=>b.addEventListener('click',()=>{const k=b.dataset.setting;state.settings[k]=!state.settings[k];b.textContent=state.settings[k]?'ON':'OFF';b.classList.toggle('on',state.settings[k]);save();}));
const reset=$('#resetBtn');reset?.addEventListener('click',()=>{if(confirm('Reset all local game progress?')){state={points:0,progress:{},settings:state.settings};save();renderProfile();toast('Progress reset.');}});
if($('#guestNote'))$('#guestNote').textContent='Playing as '+(state.guestName||(state.guestName='LARPER-'+Math.floor(1000+Math.random()*9000)));save();renderCatalogue();renderLeaderboard();
})();
