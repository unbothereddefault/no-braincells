/* NO BRAINCELLS — stable playable core, compatible with the published data files. */
'use strict';
(() => {
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => [...document.querySelectorAll(s)];
  const DB = window.NO_BRAINCELLS_CHARACTERS;
  // The catalogue file in the project has appeared under both global names.
  const rawCategories = window.ANIME_CATALOG || window.ANIME_CATEGORIES ||
    (typeof ANIME_CATEGORIES !== 'undefined' ? ANIME_CATEGORIES : []);
  const categories = Array.isArray(rawCategories) ? rawCategories.slice() : [];
  const flagCountries = Array.isArray(window.NO_BRAINCELLS_FLAGS) ? window.NO_BRAINCELLS_FLAGS : [];
  const flagsCategory = { id: 'flags', name: 'FLAGS', jp: 'COUNTRY FLAGS', cover: flagCountries[0]?.flagUrl || '' };
  if (flagCountries.length && !categories.some(c => c.id === 'flags')) categories.push(flagsCategory);
  const KEY = 'nobraincells_v3';
  let state;
  try { state = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (_) { state = {}; }
  state.points = Number(state.points) || 0;
  state.progress = state.progress || {};
  state.settings = state.settings || { language: 'en', sfx: true, vfx: true };
  state.guestName = state.guestName || `LARPER-${Math.floor(1000 + Math.random() * 9000)}`;
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); window.dispatchEvent(new CustomEvent('nbc-state-saved', { detail: state })); } catch (_) {} };
  let selected = null, current = null, scratch = null, roundLocked = false;
  let pool = [], poolIndex = 0, imageToken = 0;
  let lastRoastIndex = -1;
  const extraRoasts = [
    'Your brain just buffered. Please wait.','Even the loading screen knows more than you.','That guess needs a redemption arc.','The character blinked and you lost the plot.','You are guessing like the subtitles are in another dimension.','A potato with Wi-Fi would do better.','The answer was hiding. Your common sense was missing.','That guess got rejected by the entire anime studio.','Your confidence is inspiring. Your accuracy is not.','You just unlocked the confused spectator achievement.','The character is asking for a new opponent.','Your anime license has been temporarily suspended.','That was not a guess. That was fan fiction.','Even the recap episode understood the question.','The pixels are disappointed in you.','Your eyes are open. Are they receiving data?','Somewhere, a sensei just sighed.','You have mistaken confidence for knowledge.','The answer was right there doing absolutely nothing.','That guess needs subtitles and a translator.','Your braincells are on annual leave.','You are one wrong answer away from guessing the background.','The character is now questioning their own identity.','This is advanced-level missing the point.','Your guess has been sent to the filler department.','The only thing you revealed was your lack of preparation.','Even the opening theme gave you more clues.','That answer was sponsored by pure confusion.','Your deduction skills just got written out of the story.','The croc says try using both eyes.','That guess belongs in an alternate timeline.','You are fighting the image and losing.','The character was easier to identify than your guess.','Your brain took a wrong turn at the intro.','A random anime fan just felt a disturbance.','You have officially confused the narrator.','That guess is not even canon.','The image is blurry. Your logic is blurrier.','You just made the character unrecognisable out of spite.','Your detective arc needs serious work.','The answer was in the room with us the whole time.','That guess has been defeated by basic observation.','Your last braincell has requested backup.','You are making side characters feel famous.','The character wants to file a complaint.','That was a plot twist nobody asked for.','You guessed with the energy of a disconnected controller.','The clues were waving. You waved back.','Your anime knowledge is currently in maintenance mode.','Even the recap skipped that guess.','That answer came from the wrong multiverse.','Your eyes saw it. Your brain declined the request.','You just invented a new character. Congratulations?','The croc is considering taking over your account.','That guess has more holes than a filler plot.','Your accuracy is doing a disappearing act.','You are not cooking. The kitchen is closed.','That was a bold guess. Boldly incorrect.','The character is hiding from your guesses now.','Please update your anime recognition software.'
  ];
  const roastBank = [...(typeof ROASTS !== 'undefined' && Array.isArray(ROASTS) ? ROASTS : []), ...extraRoasts];
  function getRoast() {
    if (!roastBank.length) return 'Your braincells have left the chat. 💀';
    let index = Math.floor(Math.random() * roastBank.length);
    if (roastBank.length > 1 && index === lastRoastIndex) index = (index + 1) % roastBank.length;
    lastRoastIndex = index; return roastBank[index];
  }


  function toast(message) {
    const node = $('#toast');
    if (!node) return;
    node.textContent = message; node.classList.remove('hidden');
    clearTimeout(toast.timer); toast.timer = setTimeout(() => node.classList.add('hidden'), 2600);
  }
  function show(id) {
    $$('.view').forEach(v => v.classList.remove('active'));
    const target = $('#view-' + id); if (target) target.classList.add('active');
    window.scrollTo(0, 0);
  }
  function getCharacters(animeId) {
    if (animeId === 'flags') return flagCountries;
    if (!DB || typeof DB.getCharacters !== 'function') return [];
    // Database records are keyed by animeId. Use catalogue ID first, then exact name.
    let list = DB.getCharacters(animeId);
    if (list && list.length) return list;
    const category = categories.find(c => c.id === animeId);
    if (category && Array.isArray(DB.list)) {
      const clean = value => String(value || '').toLowerCase().replace(/[^a-z0-9]/g, '');
      const wanted = clean(category.name);
      const match = DB.list.find(row => clean(row.name) === wanted);
      if (match && Array.isArray(match.characters)) return match.characters.slice();
    }
    return [];
  }
  function renderCatalogue(filter = '') {
    const grid = $('#catalogueGrid'); if (!grid) return;
    const q = filter.trim().toLowerCase();
    const list = categories.filter(c => !q || `${c.name} ${c.jp || ''}`.toLowerCase().includes(q));
    grid.innerHTML = list.map(cat => {
      const count = getCharacters(cat.id).length;
      return `<button class="anime-card" type="button" data-cat="${cat.id}"><span class="label">${cat.name}</span><small>${count} characters</small></button>`;
    }).join('');
    const empty = $('#noResults'); if (empty) empty.classList.toggle('hidden', list.length > 0);
  }
  function openInfo(cat) {
    selected = cat;
    $('#infoName').textContent = cat.name.toUpperCase();
    const cover = $('#infoCover');
    if (cover) { cover.style.display = cat.cover ? 'block' : 'none'; cover.src = cat.cover || ''; cover.alt = cat.name; }
    const p = state.progress[cat.id] || {};
    $('#statRounds').textContent = getCharacters(cat.id).length;
    $('#statDone').textContent = p.done || 0;
    $('#statBest').textContent = p.best || 0;
    $('#statPoints').textContent = p.points || 0;
    const note = $('#startNote');
    if (note) { note.textContent = cat.id === 'flags' ? `${getCharacters(cat.id).length} country flags available. Guess the country name.` : `${getCharacters(cat.id).length} characters available.`; note.classList.remove('hidden'); }
    show('info');
  }
  const normalize = value => String(value || '').normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim().replace(/\s+/g, ' ');
  function scoreFor(percent) {
    const p = Math.max(0, Math.min(100, percent));
    return Math.max(100, Math.ceil((100 - p) / 10) * 100);
  }
  function imageCandidates(ch, cat) {
    if (cat.id === 'flags') return [ch.flagUrl || `https://flagcdn.com/w640/${ch.code || ch.id}.png`];
    const safe = String(ch.name || '').replace(/[\\/:*?"<>|]/g, '').trim();
    const slug = String(ch.id || safe.toLowerCase().replace(/\s+/g, '-'));
    const folder = cat.id;
    return [
      `images/${folder}/${slug}.jpg`, `images/${folder}/${slug}.png`,
      `images/${folder}/${safe}_main.jpg`, `images/${folder}/${safe}_main.png`,
      `images/${folder}/${safe}.jpg`, `images/${folder}/${safe}.png`,
      ch.referenceImageUrl
    ].filter(Boolean);
  }
  function loadImage(ch, cat) {
    return new Promise(resolve => {
      const img = $('#characterPhoto'); if (!img) return resolve(false);
      const token = ++imageToken, candidates = imageCandidates(ch, cat); let i = 0;
      img.style.visibility = 'hidden';
      img.onload = () => resolve(token === imageToken);
      img.onerror = () => { if (token !== imageToken) return resolve(false); i += 1; if (i < candidates.length) img.src = candidates[i]; else resolve(false); };
      img.src = candidates[i];
    });
  }
  async function startRound() {
    if (!selected) return;
    const characters = getCharacters(selected.id).filter(c => c && c.name);
    if (!characters.length) { toast('No character records found for this anime.'); return; }
    if (!pool.length || poolIndex >= pool.length) {
      const progress = state.progress[selected.id] || (state.progress[selected.id] = {});
      progress.attemptedIds = Array.isArray(progress.attemptedIds) ? progress.attemptedIds : [];
      let remaining = characters.filter(ch => !progress.attemptedIds.includes(String(ch.id || normalize(ch.name))));
      if (!remaining.length) { progress.attemptedIds = []; remaining = characters.slice(); save(); }
      pool = remaining.sort(() => Math.random() - 0.5); poolIndex = 0;
    }
    current = pool[poolIndex++]; roundLocked = false;
    $('#roundResult').classList.add('hidden'); $('#nextRoundBtn').classList.add('hidden'); $('#skipRoundBtn')?.classList.remove('hidden');
    $('#guessForm').classList.remove('hidden'); $('#guessInput').disabled = false; $('#guessInput').value = ''; $('#guessSuggestions')?.classList.add('hidden'); $('#guessSuggestions').innerHTML = '';
    $('#gameHeading').textContent = selected.name.toUpperCase();
    const instruction = $('.game-instruction'); if (instruction) instruction.textContent = selected.id === 'flags' ? 'Scratch the flag and guess the country.' : 'Scratch the covering with your finger. The reveal is measured from the actual transparent pixels.';
    $('#scratchStatus').textContent = 'Loading character…';
    const loaded = await loadImage(current, selected);
    if (!loaded) { $('#scratchStatus').textContent = 'Could not load this character image. Check the image filename or folder.'; show('game'); return; }
    if (scratch) { scratch.destroy(); scratch = null; }
    const canvas = $('#scratchCanvas');
    if (!window.NO_BRAINCELLS_SCRATCH) { $('#scratchStatus').textContent = 'Scratch engine failed to load.'; show('game'); return; }
    scratch = window.NO_BRAINCELLS_SCRATCH.create(canvas, { onProgress: ({ revealedPercent }) => {
      $('#scratchStatus').textContent = revealedPercent < 1 ? 'Scratch the picture to reveal the character.' : 'Keep scratching…';
    }});
    $('#scratchPlaceholder')?.classList.add('hidden');
    $('#characterPhoto').style.visibility = 'visible';
    show('game'); $('#guessInput').focus();
  }
  function finishRound(correct, skipped = false) {
    if (roundLocked || !current || !selected) return;
    roundLocked = true;
    const percent = scratch ? scratch.getRevealedPercent() : 100;
    const characters = getCharacters(selected.id).filter(c => c && c.name);
    const p = state.progress[selected.id] || (state.progress[selected.id] = { rounds: 0, done: 0, best: 0, points: 0, completedIds: [], groupBonusAwarded: false });
    p.completedIds = Array.isArray(p.completedIds) ? p.completedIds : [];
    p.attemptedIds = Array.isArray(p.attemptedIds) ? p.attemptedIds : [];
    const attemptedKey = String(current.id || normalize(current.name));
    if (!p.attemptedIds.includes(attemptedKey)) p.attemptedIds.push(attemptedKey);
    p.rounds = (p.rounds || 0) + 1;
    if (correct) {
      const characterKey = String(current.id || normalize(current.name));
      const isNewCharacter = !p.completedIds.includes(characterKey);
      if (isNewCharacter) {
        p.completedIds.push(characterKey);
        p.done = p.completedIds.length;
      }
      const groupFinished = characters.length > 0 && p.completedIds.length >= characters.length && !p.groupBonusAwarded;
      const baseEarned = scoreFor(percent);
      const completionBonus = groupFinished ? 500 : 0;
      const earned = baseEarned + completionBonus;
      if (groupFinished) p.groupBonusAwarded = true;
      state.points += earned; p.points = (p.points || 0) + earned; p.best = Math.max(p.best || 0, earned);
      if (scratch) scratch.revealAll();
      const bonusLine = completionBonus ? '<p>🎉 ANIME GROUP COMPLETED! +500 completion bonus</p>' : (p.groupBonusAwarded ? '<p>Group completion bonus already claimed.</p>' : `<p>${p.completedIds.length}/${characters.length} unique characters completed in this group.</p>`);
      $('#roundResult').innerHTML = `<p>🎉 CORRECT!</p><p class="result-answer">${current.name}</p><p>${selected.name}</p><p>Image revealed: ${Math.floor(percent)}%</p><p>Points earned: ${earned} (${baseEarned} character points${completionBonus ? ' + 500 group bonus' : ''})</p>${bonusLine}`;
    } else if (skipped) {
      state.points = Math.max(0, state.points - 200);
      $('#roundResult').innerHTML = `<p>⏭️ ROUND SKIPPED</p><p>Correct answer: <b>${current.name}</b></p><p>${selected.name}</p><p>-200 leaderboard points</p>`;
      if (scratch) scratch.revealAll();
    } else {
      state.points = Math.max(0, state.points - 100);
      const roast = getRoast();
      $('#roundResult').innerHTML = `<p>NOT QUITE 💀</p><p>Correct answer: <b>${current.name}</b></p><p>-100 points</p><p class="roast-line">🔥 ${roast}</p>`;
      if (scratch) scratch.revealAll();
    }
    save(); $('#roundResult').classList.remove('hidden'); $('#guessForm').classList.add('hidden'); $('#nextRoundBtn').classList.remove('hidden');
    $('#scratchStatus').textContent = correct ? 'Character revealed!' : (skipped ? 'You skipped this character.' : 'Round finished.');
    $('#skipRoundBtn')?.classList.add('hidden');
  }

  function getProfileStats() {
    const entries = Object.values(state.progress || {});
    const completedCharacters = entries.reduce((sum, p) => sum + (Array.isArray(p.completedIds) ? p.completedIds.length : (Number(p.done) || 0)), 0);
    const collectionsStarted = entries.filter(p => (Number(p.rounds) || 0) > 0 || (Number(p.done) || 0) > 0).length;
    const badges = [];
    if (completedCharacters >= 1) badges.push('FIRST DISCOVERY');
    if (completedCharacters >= 10) badges.push('10 CHARACTERS');
    if (completedCharacters >= 50) badges.push('50 CHARACTERS');
    if (collectionsStarted >= 3) badges.push('ANIME EXPLORER');
    if (Number(state.points) >= 5000) badges.push('POINT COLLECTOR');
    return { completedCharacters, collectionsStarted, badges };
  }
  function renderProfile() {
    const stats = getProfileStats();
    $('#pfName').textContent = state.guestName;
    $('#pfPoints').textContent = state.points;
    $('#pfCharacters').textContent = stats.completedCharacters;
    $('#pfCols').textContent = stats.collectionsStarted;
    $('#pfBadges').textContent = stats.badges.length;
    $('#pfStreak').textContent = `${state.streak || 0} days`;
    if ($('#pfAccountType')) $('#pfAccountType').textContent = state.accountType === 'google' ? 'GOOGLE' : 'GUEST';
    if ($('#pfAccountNote')) $('#pfAccountNote').textContent = state.accountType === 'google' ? 'Google account connected.' : 'Guest profile active — progress is saved on this device.';
  }
  $('#editUsernameBtn')?.addEventListener('click', () => {
    const proposed = window.prompt('Choose your NO BRAINCELLS username:', state.guestName);
    if (proposed === null) return;
    const clean = proposed.trim().replace(/\s+/g, ' ').slice(0, 18);
    if (clean.length < 3) { toast('Username must be at least 3 characters.'); return; }
    state.guestName = clean;
    save(); renderProfile();
    if ($('#guestNote')) $('#guestNote').textContent = `Playing as ${state.guestName}`;
    toast('Username updated!');
  });
  function renderLeaderboard() { if ($('#lbPoints')) $('#lbPoints').textContent = state.points; if ($('#lbStreak')) $('#lbStreak').textContent = `${state.streak || 0} days`; }

  document.addEventListener('click', event => {
    const nav = event.target.closest('[data-nav]');
    if (nav) { const id = nav.dataset.nav;
      if (id === 'info' && current && selected && !roundLocked) {
        const progress = state.progress[selected.id] || (state.progress[selected.id] = {});
        progress.attemptedIds = Array.isArray(progress.attemptedIds) ? progress.attemptedIds : [];
        const key = String(current.id || normalize(current.name));
        if (!progress.attemptedIds.includes(key)) progress.attemptedIds.push(key);
        save(); current = null; pool = []; poolIndex = 0;
      }
      show(id); if (id === 'profile') renderProfile(); if (id === 'leaderboard') renderLeaderboard(); return; }
    const card = event.target.closest('[data-cat]');
    if (card) { const cat = categories.find(c => c.id === card.dataset.cat); if (cat) openInfo(cat); }
  });
  $('#searchInput')?.addEventListener('input', e => renderCatalogue(e.target.value));
  $('#startBtn')?.addEventListener('click', () => { pool = []; poolIndex = 0; startRound(); });
  $('#nextRoundBtn')?.addEventListener('click', startRound);
  $('#skipRoundBtn')?.addEventListener('click', () => {
    if (!current || roundLocked) return;
    finishRound(false, true);
  });
  const guessInput = $('#guessInput');
  const suggestionBox = $('#guessSuggestions');
  function editDistanceAtMostOne(a, b) {
    if (a === b) return true;
    if (Math.abs(a.length - b.length) > 1) return false;
    let i = 0, j = 0, edits = 0;
    while (i < a.length && j < b.length) {
      if (a[i] === b[j]) { i++; j++; continue; }
      if (++edits > 1) return false;
      if (a.length > b.length) i++;
      else if (b.length > a.length) j++;
      else { i++; j++; }
    }
    if (i < a.length || j < b.length) edits++;
    return edits <= 1;
  }
  function nameMatchesQuery(name, query) {
    if (!query) return false;
    if (name.includes(query)) return true;
    const queryWords = query.split(' ');
    const nameWords = name.split(' ');
    if (queryWords.length === 1 && query.length >= 4) {
      return nameWords.some(word => word.startsWith(query) || editDistanceAtMostOne(word, query));
    }
    return false;
  }
  function characterMatches(character, query) {
    const q = normalize(query);
    const names = [character.name, ...(character.acceptedNames || [])].map(normalize).filter(Boolean);
    if (!q) return false;
    if (names.includes(q)) return true;
    // Accept distinctive first/last names and one-character spelling variations.
    return names.some(name => nameMatchesQuery(name, q));
  }
  function escapeHtml(value) {
    return String(value || '').replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function renderGuessSuggestions() {
    if (!guessInput || !suggestionBox || !current || roundLocked || !selected) return;
    const q = normalize(guessInput.value);
    if (q.length < 1) { suggestionBox.innerHTML = ''; suggestionBox.classList.add('hidden'); return; }

    // Always include the character being guessed, then add three believable
    // alternatives from this anime. Matching alternatives are prioritised;
    // remaining slots are filled from the same anime's character list.
    const all = getCharacters(selected.id).filter(ch => ch && ch.name);
    const distractors = all.filter(ch => String(ch.id || ch.name) !== String(current.id || current.name));
    const matching = distractors.filter(ch => {
      const names = [ch.name, ...(ch.acceptedNames || [])].map(normalize);
      return names.some(name => nameMatchesQuery(name, q));
    });
    const chosen = [];
    const addUnique = ch => {
      const key = String(ch.id || normalize(ch.name));
      if (key !== String(current.id || normalize(current.name)) && !chosen.some(x => String(x.id || normalize(x.name)) === key)) chosen.push(ch);
    };
    matching.forEach(addUnique);
    const remaining = distractors.filter(ch => !chosen.includes(ch));
    while (chosen.length < 3 && remaining.length) {
      const index = Math.floor(Math.random() * remaining.length);
      chosen.push(remaining.splice(index, 1)[0]);
    }
    const options = [current, ...chosen.slice(0, 3)];
    // Shuffle so the correct option is not always in the first position.
    for (let i = options.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [options[i], options[j]] = [options[j], options[i]];
    }
    suggestionBox.innerHTML = options.map(ch => {
      const name = escapeHtml(ch.name);
      return `<button type="button" class="guess-suggestion" role="option" data-suggestion="${name}">${name}</button>`;
    }).join('');
    suggestionBox.classList.remove('hidden');
  }
  guessInput?.addEventListener('input', renderGuessSuggestions);
  suggestionBox?.addEventListener('click', e => {
    const option = e.target.closest('[data-suggestion]');
    if (!option || !guessInput) return;
    guessInput.value = option.dataset.suggestion;
    suggestionBox.classList.add('hidden');
    guessInput.focus();
  });
  document.addEventListener('click', e => {
    if (suggestionBox && !e.target.closest('#guessForm')) suggestionBox.classList.add('hidden');
  });
  $('#guessForm')?.addEventListener('submit', e => {
    e.preventDefault(); if (!current || roundLocked) return;
    const guess = normalize(guessInput.value);
    finishRound(characterMatches(current, guess));
    suggestionBox?.classList.add('hidden');
  });
  $('#resetScratchBtn')?.addEventListener('click', () => { if (scratch) scratch.reset(); $('#scratchStatus').textContent = 'Scratch area reset.'; });
  $('#resetBtn')?.addEventListener('click', () => { if (confirm('Reset all local progress?')) { state.points = 0; state.progress = {}; save(); renderProfile(); renderCatalogue($('#searchInput')?.value || ''); toast('Progress reset.'); } });
  if ($('#guestNote')) $('#guestNote').textContent = `Playing as ${state.guestName}`;
  save(); renderCatalogue(); renderLeaderboard();

  // Firebase account controls and cloud leaderboard.
  function ensureCloudControls() {
    const note = $('#pfAccountNote');
    if (!note || $('#cloudAccountControls')) return;
    const box = document.createElement('div'); box.id='cloudAccountControls'; box.className='cloud-controls';
    box.innerHTML = '<button class="big-btn green" id="googleSignInBtn" type="button">CONTINUE WITH GOOGLE</button><button class="big-btn yellow hidden" id="googleSignOutBtn" type="button">SIGN OUT</button><p id="cloudStatus" role="status">Guest progress is saved on this device.</p>';
    note.parentElement.appendChild(box);
    $('#googleSignInBtn').addEventListener('click', async()=>{
      const status=$('#cloudStatus'); status.textContent='Opening Google sign-in…';
      try { await window.NBC_CLOUD.signIn(); } catch(err) { status.textContent='Sign-in failed: '+(err.code||err.message); }
    });
    $('#googleSignOutBtn').addEventListener('click', async()=>{ try { await window.NBC_CLOUD.signOut(); } catch(err) { toast('Could not sign out.'); } });
  }
  function authChanged(user) {
    state.accountType = user ? 'google' : 'guest';
    if (user && user.displayName && (!state.guestName || state.guestName.startsWith('LARPER-'))) state.guestName=user.displayName.slice(0,18);
    save(); renderProfile();
    const signed=!!user;
    $('#googleSignInBtn')?.classList.toggle('hidden',signed);
    $('#googleSignOutBtn')?.classList.toggle('hidden',!signed);
    if ($('#cloudStatus')) $('#cloudStatus').textContent=signed ? `Connected as ${user.displayName || user.email || 'Google user'}. Cloud sync is active.` : 'Guest progress is saved on this device.';
    if ($('#pfAccountNote')) $('#pfAccountNote').textContent=signed ? 'Google account connected. Your profile syncs to the cloud.' : 'Guest profile active — progress is saved on this device.';
  }
  async function loadCloudBoard(kind='global') {
    const target=$('#cloudBoardList'); if(!target) return;
    target.textContent='Loading leaderboard…';
    try {
      const rows=await window.NBC_CLOUD.fetchBoard(kind);
      target.innerHTML=rows.length ? rows.map(r=>`<div class="stat-row"><span>#${r.rank} ${escapeHtml(r.username||'PLAYER')}</span><b>${Number(r.points)||0}</b></div>`).join('') : '<p>No scores yet. Be the first on the board.</p>';
    } catch(err) { target.textContent='Leaderboard unavailable. Check your connection and Firestore rules.'; }
  }
  function addLeaderboardUI() {
    const card=$('#view-leaderboard .notice-card'); if(!card || $('#cloudBoardList')) return;
    card.innerHTML='<p>🌐 <b>GLOBAL LEADERBOARD</b></p><div class="board-tabs"><button type="button" id="globalBoardTab" class="small-action">GLOBAL</button><button type="button" id="dailyBoardTab" class="small-action">TODAY</button></div><div id="cloudBoardList">Sign in and play to appear on the board.</div><div class="lb-local"><h3>YOUR LOCAL SCORE</h3><div class="stat-row"><span>TOTAL POINTS</span><b id="lbPoints">0</b></div><div class="stat-row"><span>STREAK</span><b id="lbStreak">0 days</b></div></div><p class="cloud-disclaimer">Scores are currently client-submitted and are not cheat-proof.</p>';
    $('#globalBoardTab').addEventListener('click',()=>loadCloudBoard('global'));
    $('#dailyBoardTab').addEventListener('click',()=>loadCloudBoard('daily'));
  }
  ensureCloudControls(); addLeaderboardUI();
  window.addEventListener('nbc-auth-changed',e=>authChanged(e.detail.user));
  window.addEventListener('nbc-cloud-merged',()=>{ try { state=JSON.parse(localStorage.getItem(KEY))||state; renderProfile(); renderCatalogue($('#searchInput')?.value||''); renderLeaderboard(); } catch(_){} });
  window.addEventListener('nbc-cloud-error',()=>{ if($('#cloudStatus')) $('#cloudStatus').textContent='Cloud sync error. Check Firestore setup and rules.'; });
  if (window.NBC_CLOUD) window.NBC_CLOUD.ready.then(user=>{ authChanged(user); if($('#view-leaderboard')?.classList.contains('active')) loadCloudBoard('global'); }).catch(console.error);

  // Fail loudly and visibly if a required data dependency is missing.
  if (!categories.length) toast('Anime catalogue data did not load.');
  if (!DB) toast('Character database did not load.');
})();
