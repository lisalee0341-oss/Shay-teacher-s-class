// ── CHARACTERS DATA ──
const characters = [
  { name: "Bart Simpson",        tag: "CARTOON",     emoji: "🟡", search: "bart simpson face",                   img: "bartSimpson.avif" },
  { name: "SpongeBob",           tag: "CARTOON",     emoji: "🟡", search: "spongebob face",                      img: "spongeBob.webp" },
  { name: "Shrek",               tag: "CARTOON",     emoji: "🟢", search: "shrek face dreamworks",               img: "shrek.jpg" },
  { name: "Wednesday Addams",    tag: "TV",          emoji: "🖤", search: "wednesday addams netflix face",        img: "WednesdayAddamsNetflix.webp" },
  { name: "Dracula",             tag: "CLASSIC",     emoji: "🧛", search: "dracula cartoon face",                img: "dracula.jpg" },
  { name: "A Minion",            tag: "CARTOON",     emoji: "💛", search: "despicable me minion face close",     img: "minion.webp" },
  { name: "Bob Belcher",         tag: "CARTOON",     emoji: "🍔", search: "bob belcher bobs burgers face",       img: "bobBelcher.webp" },
  { name: "Donald Trump",        tag: "REAL PERSON", emoji: "🇺🇸", search: "donald trump headshot official",     img: "donaldTrump.webp" },
  { name: "Keanu Reeves (Neo)",  tag: "REAL PERSON", emoji: "🕶️", search: "keanu reeves matrix neo sunglasses", img: "keanuReeves.jpg" },
  { name: "The Rock",            tag: "REAL PERSON", emoji: "💪", search: "dwayne johnson the rock headshot",    img: "theRock.jpg" },
  { name: "Hulk Hogan",          tag: "WRESTLER",    emoji: "🤼", search: "hulk hogan face mustache bandana",    img: "hulkHogan.avif" },
  { name: "Red Power Ranger",    tag: "TV",          emoji: "🔴", search: "red power ranger helmet close up",    img: "redPowerRanger.webp" },
  { name: "Gru (Despicable Me)", tag: "CARTOON",     emoji: "😈", search: "gru despicable me face",             img: "gru.avif" },
  { name: "Darth Vader",         tag: "FILM",        emoji: "⚫", search: "darth vader helmet close up",         img: "darthVader.avif" },
  { name: "The Joker",           tag: "FILM",        emoji: "🃏", search: "joker joaquin phoenix face",          img: "theJoker.webp" },
  { name: "Harry Potter",        tag: "FILM",        emoji: "⚡", search: "harry potter glasses scar face",      img: "harryPotter.webp" },
  { name: "Jack Sparrow",        tag: "FILM",        emoji: "🏴‍☠️", search: "jack sparrow pirates caribbean face",img: "jackSparrow.jpeg" },
  { name: "Frankenstein",        tag: "MONSTER",     emoji: "🟩", search: "frankenstein monster face classic",   img: "frankenstein.jpg" },
  { name: "Gollum",              tag: "FILM",        emoji: "👁️", search: "gollum lord of the rings face",      img: "gollum.jpg" },
  { name: "Mr. T",               tag: "REAL PERSON", emoji: "🥇", search: "mr t mohawk gold chains face",        img: "mrT.webp" },
];

// ── BUILD CHARACTER GRID ──
function buildCharGrid() {
  const grid = document.getElementById('charGrid');
  if (!grid) return;

  characters.forEach(c => {
    const card = document.createElement('div');
    card.className = 'char-card';
    card.onclick = () => openModal(c);

    const imgBox = document.createElement('div');
    imgBox.className = 'char-img-box';

    if (c.img) {
      const img = document.createElement('img');
      img.src = c.img;
      img.alt = c.name;
      img.onerror = () => { imgBox.innerHTML = `<span class="char-placeholder">${c.emoji}</span>`; };
      imgBox.appendChild(img);
    } else {
      imgBox.innerHTML = `<span class="char-placeholder">${c.emoji}</span>`;
    }

    const nameRow = document.createElement('div');
    nameRow.className = 'char-name';
    nameRow.innerHTML = `${c.name} <span>${c.tag}</span>`;

    card.appendChild(imgBox);
    card.appendChild(nameRow);
    grid.appendChild(card);
  });
}

// ── MODAL ──
function openModal(c) {
  document.getElementById('modalTitle').textContent = c.name.toUpperCase();
  const wrap = document.getElementById('modalImgWrap');

  if (c.img) {
    wrap.innerHTML = `<img src="${c.img}" alt="${c.name}"
      onerror="this.parentElement.innerHTML='<div class=modal-placeholder><span class=big-icon>${c.emoji}</span><p>${c.name}</p><small>Search: &quot;${c.search}&quot;</small></div>'">`;
  } else {
    wrap.innerHTML = `<div class="modal-placeholder">
      <span class="big-icon">${c.emoji}</span>
      <p>${c.name}</p>
      <small>Search: "${c.search}"</small>
    </div>`;
  }

  document.getElementById('charModal').classList.add('open');
}

function closeModal(e) {
  if (e.target === document.getElementById('charModal')) closeModalDirect();
}

function closeModalDirect() {
  document.getElementById('charModal').classList.remove('open');
}

// ── EXAMPLES ──
function toggleExample(btn) {
  const wrap = btn.nextElementSibling;
  const isOpen = wrap.style.display === 'block';
  wrap.style.display = isOpen ? 'none' : 'block';
  btn.innerHTML = isOpen ? 'REVEAL SUSPECT &nbsp; &#9660;' : 'HIDE &nbsp; &#9650;';
}

// ── TIMER ──
let timerInterval = null;
let timerSeconds  = 120;
let timerPreset   = 120;
let running       = false;

function setPreset(secs, btn) {
  document.querySelectorAll('.preset-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  timerPreset   = secs;
  timerSeconds  = secs;
  running       = false;
  clearInterval(timerInterval);
  document.getElementById('startStopBtn').textContent = 'START';
  updateTimerDisplay();
}

function updateTimerDisplay() {
  const m       = Math.floor(timerSeconds / 60);
  const s       = timerSeconds % 60;
  const display = document.getElementById('timerDisplay');
  if (!display) return;
  display.textContent = `${m}:${s.toString().padStart(2, '0')}`;
  display.classList.toggle('warning', timerSeconds <= 10 && timerSeconds > 0);
}

function toggleTimer() {
  const btn = document.getElementById('startStopBtn');
  if (running) {
    clearInterval(timerInterval);
    running = false;
    btn.textContent = 'RESUME';
  } else {
    running = true;
    btn.textContent = 'PAUSE';
    timerInterval = setInterval(() => {
      if (timerSeconds <= 0) {
        clearInterval(timerInterval);
        running = false;
        btn.textContent = 'START';
        const display = document.getElementById('timerDisplay');
        display.textContent = 'TIME!';
        display.classList.add('warning');
        return;
      }
      timerSeconds--;
      updateTimerDisplay();
    }, 1000);
  }
}

function resetTimer() {
  clearInterval(timerInterval);
  running      = false;
  timerSeconds = timerPreset;
  document.getElementById('startStopBtn').textContent = 'START';
  const display = document.getElementById('timerDisplay');
  if (display) display.classList.remove('warning');
  updateTimerDisplay();
}

// ── INIT ──
document.addEventListener('DOMContentLoaded', () => {
  buildCharGrid();
  updateTimerDisplay();
});
