/* NO BRAINCELLS — stable playable core, compatible with the published data files. */
'use strict';
(() => {
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => [...document.querySelectorAll(s)];
  const DB = window.NO_BRAINCELLS_CHARACTERS;
  // The catalogue file in the project has appeared under both global names.
  const rawCategories = window.ANIME_CATALOG || window.ANIME_CATEGORIES ||
    (typeof ANIME_CATEGORIES !== 'undefined' ? ANIME_CATEGORIES : []);
  const categories = Array.isArray(rawCategories) ? rawCategories : [];
  const KEY = 'nobraincells_v3';
  let state;
  try { state = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (_) { state = {}; }
  state.points = Number(state.points) || 0;
  state.progress = state.progress || {};
  state.settings = state.settings || { language: 'en', sfx: true, vfx: true };
  state.guestName = state.guestName || `LARPER-${Math.floor(1000 + Math.random() * 9000)}`;
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (_) {} };
  let selected = null, current = null, scratch = null, roundLocked = false;
  let pool = [], poolIndex = 0, imageToken = 0;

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
    if (note) { note.textContent = `${getCharacters(cat.id).length} characters available.`; note.classList.remove('hidden'); }
    show('info');
  }
  const normalize = value => String(value || '').normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim().replace(/\s+/g, ' ');
  function scoreFor(percent) {
    const p = Math.max(0, Math.min(100, percent));
    return Math.max(100, Math.ceil((100 - p) / 10) * 100);
  }
  function imageCandidates(ch, cat) {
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
      img.onload = () => resolve(token === imageToken);
      img.onerror = () => { if (token !== imageToken) return resolve(false); i += 1; if (i < candidates.length) img.src = candidates[i]; else resolve(false); };
      img.src = candidates[i];
    });
  }
  async function startRound() {
    if (!selected) return;
    const characters = getCharacters(selected.id).filter(c => c && c.name);
    if (!characters.length) { toast('No character records found for this anime.'); return; }
    if (!pool.length || poolIndex >= pool.length) { pool = characters.slice().sort(() => Math.random() - 0.5); poolIndex = 0; }
    current = pool[poolIndex++]; roundLocked = false;
    $('#roundResult').classList.add('hidden'); $('#nextRoundBtn').classList.add('hidden');
    $('#guessForm').classList.remove('hidden'); $('#guessInput').disabled = false; $('#guessInput').value = '';
    $('#gameHeading').textContent = selected.name.toUpperCase();
    $('#scratchStatus').textContent = 'Loading character…';
    const loaded = await loadImage(current, selected);
    if (!loaded) { $('#scratchStatus').textContent = 'Could not load this character image. Check the image filename or folder.'; show('game'); return; }
    if (scratch) { scratch.destroy(); scratch = null; }
    const canvas = $('#scratchCanvas');
    if (!window.NO_BRAINCELLS_SCRATCH) { $('#scratchStatus').textContent = 'Scratch engine failed to load.'; show('game'); return; }
    scratch = window.NO_BRAINCELLS_SCRATCH.create(canvas, { onProgress: ({ revealedPercent }) => {
      $('#scratchStatus').textContent = revealedPercent < 1 ? 'Scratch the picture to reveal the character.' : 'Keep scratching…';
    }});
    show('game'); $('#guessInput').focus();
  }
  function finishRound(correct) {
    if (roundLocked || !current || !selected) return;
    roundLocked = true;
    const percent = scratch ? scratch.getRevealedPercent() : 100;
    const p = state.progress[selected.id] || (state.progress[selected.id] = { rounds: 0, done: 0, best: 0, points: 0 });
    p.rounds = (p.rounds || 0) + 1;
    if (correct) {
      const earned = scoreFor(percent) + 500;
      state.points += earned; p.done = (p.done || 0) + 1; p.points = (p.points || 0) + earned; p.best = Math.max(p.best || 0, earned);
      if (scratch) scratch.revealAll();
      $('#roundResult').innerHTML = `<p>🎉 CORRECT!</p><p class="result-answer">${current.name}</p><p>${selected.name}</p><p>Image revealed: ${Math.floor(percent)}%</p><p>Points earned: ${earned} (includes 500 completion bonus)</p>`;
    } else {
      state.points = Math.max(0, state.points - 100);
      $('#roundResult').innerHTML = `<p>NOT QUITE 💀</p><p>Correct answer: <b>${current.name}</b></p><p>-100 points</p>`;
      if (scratch) scratch.revealAll();
    }
    save(); $('#roundResult').classList.remove('hidden'); $('#guessForm').classList.add('hidden'); $('#nextRoundBtn').classList.remove('hidden');
    $('#scratchStatus').textContent = correct ? 'Character revealed!' : 'Round finished.';
  }
  function renderProfile() {
    $('#pfName').textContent = state.guestName; $('#pfPoints').textContent = state.points;
    $('#pfCols').textContent = Object.values(state.progress).filter(p => (p.done || 0) > 0).length;
    $('#pfBadges').textContent = 0; $('#pfStreak').textContent = `${state.streak || 0} days`;
  }
  function renderLeaderboard() { if ($('#lbPoints')) $('#lbPoints').textContent = state.points; if ($('#lbStreak')) $('#lbStreak').textContent = `${state.streak || 0} days`; }

  document.addEventListener('click', event => {
    const nav = event.target.closest('[data-nav]');
    if (nav) { const id = nav.dataset.nav; show(id); if (id === 'profile') renderProfile(); if (id === 'leaderboard') renderLeaderboard(); return; }
    const card = event.target.closest('[data-cat]');
    if (card) { const cat = categories.find(c => c.id === card.dataset.cat); if (cat) openInfo(cat); }
  });
  $('#searchInput')?.addEventListener('input', e => renderCatalogue(e.target.value));
  $('#startBtn')?.addEventListener('click', () => { pool = []; poolIndex = 0; startRound(); });
  $('#nextRoundBtn')?.addEventListener('click', startRound);
  $('#guessForm')?.addEventListener('submit', e => {
    e.preventDefault(); if (!current || roundLocked) return;
    const guess = normalize($('#guessInput').value);
    const accepted = [current.name, ...(current.acceptedNames || [])].map(normalize);
    const parts = normalize(current.name).split(' ');
    const shortNames = parts.filter(part => part.length >= 4);
    finishRound(accepted.includes(guess) || shortNames.includes(guess));
  });
  $('#resetScratchBtn')?.addEventListener('click', () => { if (scratch) scratch.reset(); $('#scratchStatus').textContent = 'Scratch area reset.'; });
  $('#resetBtn')?.addEventListener('click', () => { if (confirm('Reset all local progress?')) { state.points = 0; state.progress = {}; save(); renderProfile(); renderCatalogue($('#searchInput')?.value || ''); toast('Progress reset.'); } });
  if ($('#guestNote')) $('#guestNote').textContent = `Playing as ${state.guestName}`;
  save(); renderCatalogue(); renderLeaderboard();
  // Fail loudly and visibly if a required data dependency is missing.
  if (!categories.length) toast('Anime catalogue data did not load.');
  if (!DB) toast('Character database did not load.');
})();
