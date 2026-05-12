// ---- NAVBAR: scroll & hamburger ----
const navbar   = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
    backToTop.classList.add('show');
  } else {
    navbar.classList.remove('scrolled');
    backToTop.classList.remove('show');
  }
  updateActiveLink();
});

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});

// Close mobile menu when a link is clicked
navLinks.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

// ---- ACTIVE NAV LINK on scroll ----
function updateActiveLink() {
  const sections = document.querySelectorAll('section[id]');
  const links    = document.querySelectorAll('.nav-link');
  let current = '';

  sections.forEach(sec => {
    const top = sec.offsetTop - 100;
    if (window.scrollY >= top) current = sec.getAttribute('id');
  });

  links.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) link.classList.add('active');
  });
}

// ---- BACK TO TOP ----
const backToTop = document.getElementById('backToTop');
backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// ---- INTERSECTION OBSERVER: fade-in cards & timeline ----
const observerOptions = { threshold: 0.15 };

const cardObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const delay = parseInt(el.dataset.delay || 0);
      setTimeout(() => el.classList.add('visible'), delay);
      cardObserver.unobserve(el);
    }
  });
}, observerOptions);

document.querySelectorAll('.problema-card').forEach(el => cardObserver.observe(el));
document.querySelectorAll('.timeline-item').forEach((el, i) => {
  el.dataset.delay = i * 150;
  cardObserver.observe(el);
});

// ---- COUNTER ANIMATION ----
function animateCounter(el, target, duration = 1800) {
  let start = 0;
  const step = Math.ceil(target / (duration / 16));
  const timer = setInterval(() => {
    start = Math.min(start + step, target);
    el.textContent = start.toLocaleString('es-MX');
    if (start >= target) clearInterval(timer);
  }, 16);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      animateCounter(el, parseInt(el.dataset.target));
      counterObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.counter-num').forEach(el => counterObserver.observe(el));

// ---- CHART.JS PALETTE ----
const verdeOscuro  = '#1a4d2e';
const verdeMedio   = '#2d7a4f';
const verdeClaro   = '#4caf78';
const verdeMenta   = '#a8d5b5';
const tierraMedia  = '#8b5e3c';
const tierraClaro  = '#c49a6c';
const tierraPalida = '#e8d5b7';

Chart.defaults.font.family = "'Lato', sans-serif";
Chart.defaults.color = 'rgba(255,255,255,0.7)';

// Shared options for dark bg charts
const darkGridOpts = {
  responsive: true,
  maintainAspectRatio: true,
  plugins: {
    legend: { labels: { color: 'rgba(255,255,255,0.8)', boxWidth: 14, font: { size: 11 } } },
    tooltip: {
      backgroundColor: 'rgba(26,77,46,0.95)',
      titleColor: verdeMenta,
      bodyColor: '#fff',
      borderColor: verdeClaro,
      borderWidth: 1,
    }
  },
  scales: {
    x: {
      ticks: { color: 'rgba(255,255,255,0.65)', font: { size: 10 } },
      grid: { color: 'rgba(255,255,255,0.08)' }
    },
    y: {
      ticks: { color: 'rgba(255,255,255,0.65)', font: { size: 10 } },
      grid: { color: 'rgba(255,255,255,0.08)' }
    }
  }
};

// 1. Colillas por zona (bar)
const ctxZonas = document.getElementById('chartZonas').getContext('2d');
new Chart(ctxZonas, {
  type: 'bar',
  data: {
    labels: ['Centro Histórico', 'Parques', 'Mercados', 'Transporte', 'Colonias', 'Zona Universitaria'],
    datasets: [{
      label: 'Colillas/mes (miles)',
      data: [48, 32, 27, 41, 19, 22],
      backgroundColor: [
        verdeClaro, verdeMedio, tierraMedia, tierraClaro,
        verdeMenta, '#c49a6c88'
      ],
      borderRadius: 6,
      borderSkipped: false,
    }]
  },
  options: {
    ...darkGridOpts,
    plugins: {
      ...darkGridOpts.plugins,
      legend: { display: false }
    }
  }
});

// 2. Composición tóxica (doughnut)
const ctxToxicos = document.getElementById('chartToxicos').getContext('2d');
new Chart(ctxToxicos, {
  type: 'doughnut',
  data: {
    labels: ['Nicotina', 'Arsénico', 'Plomo', 'Formaldehído', 'Acetato celulosa', 'Otros'],
    datasets: [{
      data: [28, 12, 10, 15, 20, 15],
      backgroundColor: [verdeOscuro, verdeMedio, verdeClaro, tierraMedia, tierraClaro, verdeMenta],
      borderColor: 'rgba(255,255,255,0.1)',
      borderWidth: 2,
      hoverOffset: 10,
    }]
  },
  options: {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      legend: {
        position: 'bottom',
        labels: { color: 'rgba(255,255,255,0.8)', boxWidth: 12, font: { size: 10 }, padding: 10 }
      },
      tooltip: {
        backgroundColor: 'rgba(26,77,46,0.95)',
        titleColor: verdeMenta,
        bodyColor: '#fff',
        callbacks: {
          label: ctx => ` ${ctx.label}: ${ctx.parsed}%`
        }
      }
    },
    cutout: '60%'
  }
});

// 3. Tiempo de degradación (horizontal bar)
const ctxDeg = document.getElementById('chartDegradacion').getContext('2d');
new Chart(ctxDeg, {
  type: 'bar',
  data: {
    labels: ['Papel', 'Cáscara fruta', 'Bolsa plástico', 'Lata aluminio', 'Colilla cigarro', 'Vidrio'],
    datasets: [{
      label: 'Años en degradarse',
      data: [0.08, 0.16, 20, 100, 10, 4000],
      backgroundColor: [
        verdeMenta, verdeClaro, verdeMedio, tierraClaro, '#e74c3c', verdeOscuro
      ],
      borderRadius: 4,
    }]
  },
  options: {
    indexAxis: 'y',
    ...darkGridOpts,
    plugins: {
      ...darkGridOpts.plugins,
      legend: { display: false }
    },
    scales: {
      ...darkGridOpts.scales,
      x: {
        ...darkGridOpts.scales.x,
        type: 'logarithmic',
        title: { display: true, text: 'Años (escala log)', color: 'rgba(255,255,255,0.6)', font: { size: 10 } }
      }
    }
  }
});

// 4. Tendencia 2019-2024 (line)
const ctxTend = document.getElementById('chartTendencia').getContext('2d');
new Chart(ctxTend, {
  type: 'line',
  data: {
    labels: ['2019', '2020', '2021', '2022', '2023', '2024'],
    datasets: [
      {
        label: 'Colillas recogidas (miles)',
        data: [1.2, 0.8, 1.5, 2.1, 3.4, 4.5],
        borderColor: verdeClaro,
        backgroundColor: 'rgba(76,175,120,0.15)',
        tension: 0.4,
        fill: true,
        pointBackgroundColor: verdeClaro,
        pointRadius: 5,
        pointHoverRadius: 8,
      },
      {
        label: 'Voluntarios activos (×10)',
        data: [0.5, 0.3, 0.9, 1.4, 2.2, 3.1],
        borderColor: tierraClaro,
        backgroundColor: 'rgba(196,154,108,0.1)',
        tension: 0.4,
        fill: true,
        pointBackgroundColor: tierraClaro,
        pointRadius: 5,
        pointHoverRadius: 8,
        borderDash: [5, 3],
      }
    ]
  },
  options: {
    ...darkGridOpts,
    plugins: {
      ...darkGridOpts.plugins,
      legend: {
        labels: { color: 'rgba(255,255,255,0.8)', boxWidth: 14, font: { size: 10 } }
      }
    }
  }
});

// ---- FORM SUBMISSION con Formspree ----
const ctaForm     = document.getElementById('ctaForm');
const formSuccess = document.getElementById('formSuccess');
const formError   = document.getElementById('formError');
const submitBtn   = document.getElementById('submitBtn');

ctaForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  const nombre = document.getElementById('formNombre').value.trim();
  const email  = document.getElementById('formEmail').value.trim();
  const rol    = document.getElementById('formRol').value;

  if (!nombre || !email || !rol) {
    alert('Por favor completa todos los campos.');
    return;
  }

  // Estado de carga
  submitBtn.textContent = 'Enviando… ⏳';
  submitBtn.disabled = true;
  formError.style.display = 'none';

  try {
    const response = await fetch(ctaForm.action, {
      method: 'POST',
      body: new FormData(ctaForm),
      headers: { 'Accept': 'application/json' }
    });

    if (response.ok) {
      // Éxito: ocultar form y mostrar mensaje
      ctaForm.style.display = 'none';
      formSuccess.style.display = 'block';
      ctaForm.reset();
    } else {
      // Error del servidor
      const data = await response.json();
      throw new Error(data?.errors?.map(e => e.message).join(', ') || 'Error del servidor');
    }
  } catch (err) {
    console.error('Formspree error:', err);
    formError.style.display = 'block';
  } finally {
    submitBtn.textContent = 'Quiero participar 🌿';
    submitBtn.disabled = false;
  }
});

// ---- GALERÍA: lightbox simple ----
document.querySelectorAll('.galeria-item img').forEach(img => {
  img.addEventListener('click', () => {
    const overlay = document.createElement('div');
    overlay.style.cssText = `
      position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,0.92);
      display:flex;align-items:center;justify-content:center;cursor:zoom-out;
      animation:fadeUp 0.3s ease;
    `;
    const bigImg = document.createElement('img');
    bigImg.src = img.src;
    bigImg.style.cssText = 'max-width:90vw;max-height:88vh;border-radius:10px;object-fit:contain;';
    overlay.appendChild(bigImg);
    overlay.addEventListener('click', () => overlay.remove());
    document.body.appendChild(overlay);
  });
});

// ---- SMOOTH SCROLL for all anchor links ----
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', (e) => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 70;
      window.scrollTo({ top: target.offsetTop - offset, behavior: 'smooth' });
    }
  });
});

// ---- KEYBOARD ACCESSIBILITY: close mobile menu on Escape ----
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && navLinks.classList.contains('open')) {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  }
});

// ---- SCROLL PROGRESS INDICATOR (thin bar at top) ----
const progressBar = document.createElement('div');
progressBar.style.cssText = `
  position:fixed;top:0;left:0;height:3px;
  background:linear-gradient(90deg,#4caf78,#c49a6c);
  z-index:2000;width:0%;transition:width 0.1s linear;
  pointer-events:none;
`;
document.body.appendChild(progressBar);

window.addEventListener('scroll', () => {
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const scrolled  = (window.scrollY / docHeight) * 100;
  progressBar.style.width = `${scrolled}%`;
});

/* ============================================
   SOPA DE LETRAS — Game Logic
   ============================================ */

const WORDS = [
  { word: 'COLILLA',    fact: 'Una colilla puede contaminar hasta 1,000 litros de agua con sus químicos tóxicos.' },
  { word: 'NICOTINA',   fact: 'La nicotina de las colillas es letal para peces e insectos acuáticos en pequeñas concentraciones.' },
  { word: 'BASURERO',   fact: 'Solo el 30% de las colillas llegan a un basurero; el resto termina en calles, parques y cuerpos de agua.' },
  { word: 'CUIDADO',    fact: 'Con cuidado del entorno podemos reducir drásticamente la contaminación por colillas en nuestra ciudad.' },
  { word: 'RECICLAJE',  fact: 'Empresas como TerraCycle convierten colillas recicladas en plástico industrial reutilizable.' },
  { word: 'PLASTICO',   fact: 'El filtro de una colilla es de acetato de celulosa, un plástico que tarda 10 años en degradarse.' },
  { word: 'TOXICO',     fact: 'Las colillas contienen más de 7,000 sustancias químicas, incluyendo arsénico y plomo.' },
  { word: 'PRECAUCION',  fact: 'Tomar precaución al desechar colillas en ceniceros puede salvar miles de litros de agua limpia.' },
  { word: 'AMBIENTE',   fact: 'El cigarrillo es el artículo de basura más recolectado en limpiezas de playas y ríos del mundo.' },
  { word: 'CENICERO',   fact: 'Distribuir ceniceros portátiles gratuitos reduce el abandono de colillas hasta en un 60%.' },
];

const GRID_SIZE = 15;
const DIRECTIONS = [
  [0,1],[1,0],[1,1],[1,-1],
  [0,-1],[-1,0],[-1,-1],[-1,1]
];

// Color palette for found words (alternating)
const FOUND_COLORS = ['found-cell','found-cell-alt'];

let grid = [], placed = [], foundCount = 0, timerInterval = null, timeLeft = 120;
let isDragging = false, selStart = null, selCells = [];

function initGame() {
  clearInterval(timerInterval);
  foundCount = 0;
  timeLeft = 120;
  isDragging = false;
  selStart = null;
  selCells = [];

  document.getElementById('scoreNum').textContent = '0';
  document.getElementById('scoreTotal').textContent = WORDS.length;
  document.getElementById('timerDisplay').textContent = '02:00';
  document.getElementById('timerDisplay').parentElement.classList.remove('urgent');
  document.getElementById('juegoWin').classList.remove('show');
  document.getElementById('juegoLose').classList.remove('show');
  document.getElementById('factText').textContent = 'Encuentra una palabra para descubrir un dato curioso sobre las colillas.';
  document.getElementById('foundList').innerHTML = '';

  // Build empty grid
  grid = Array.from({length: GRID_SIZE}, () => Array(GRID_SIZE).fill(''));
  placed = [];

  // Place each word
  const shuffled = [...WORDS].sort(() => Math.random() - 0.5);
  shuffled.forEach(({word}) => placeWord(word));

  // Fill empty cells with random letters
  const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  for (let r=0;r<GRID_SIZE;r++)
    for (let c=0;c<GRID_SIZE;c++)
      if (!grid[r][c]) grid[r][c] = letters[Math.floor(Math.random()*26)];

  renderBoard();
  renderWordList();
  startTimer();
}

function placeWord(word) {
  const dirs = [...DIRECTIONS].sort(() => Math.random()-0.5);
  for (let attempt=0; attempt<200; attempt++) {
    const dir = dirs[attempt % dirs.length];
    const r = Math.floor(Math.random()*GRID_SIZE);
    const c = Math.floor(Math.random()*GRID_SIZE);
    if (canPlace(word, r, c, dir)) {
      const cells = [];
      for (let i=0;i<word.length;i++) {
        grid[r+dir[0]*i][c+dir[1]*i] = word[i];
        cells.push([r+dir[0]*i, c+dir[1]*i]);
      }
      placed.push({word, cells, found:false, colorClass: FOUND_COLORS[placed.length % 2]});
      return true;
    }
  }
  return false;
}

function canPlace(word, r, c, [dr,dc]) {
  for (let i=0;i<word.length;i++) {
    const nr=r+dr*i, nc=c+dc*i;
    if (nr<0||nr>=GRID_SIZE||nc<0||nc>=GRID_SIZE) return false;
    if (grid[nr][nc] && grid[nr][nc]!==word[i]) return false;
  }
  return true;
}

function renderBoard() {
  const board = document.getElementById('juegoBoard');
  board.innerHTML = '';
  board.style.gridTemplateColumns = `repeat(${GRID_SIZE}, 1fr)`;

  for (let r=0;r<GRID_SIZE;r++) {
    for (let c=0;c<GRID_SIZE;c++) {
      const cell = document.createElement('div');
      cell.className = 'cell';
      cell.textContent = grid[r][c];
      cell.dataset.r = r;
      cell.dataset.c = c;

      // Mouse events
      cell.addEventListener('mousedown', e => { e.preventDefault(); startSel(r,c); });
      cell.addEventListener('mouseenter', e => { if(isDragging) extendSel(r,c); });
      cell.addEventListener('mouseup', () => endSel());

      // Touch events
      cell.addEventListener('touchstart', e => { e.preventDefault(); startSel(r,c); }, {passive:false});
      cell.addEventListener('touchmove', e => {
        e.preventDefault();
        const touch = e.touches[0];
        const el = document.elementFromPoint(touch.clientX, touch.clientY);
        if (el && el.classList.contains('cell')) extendSel(+el.dataset.r, +el.dataset.c);
      }, {passive:false});
      cell.addEventListener('touchend', () => endSel());

      board.appendChild(cell);
    }
  }
}

function renderWordList() {
  const list = document.getElementById('wordsList');
  list.innerHTML = '';
  WORDS.forEach(({word}) => {
    const li = document.createElement('li');
    li.id = 'word-' + word;
    li.textContent = word;
    list.appendChild(li);
  });
}

function getCellEl(r,c) {
  return document.querySelector(`.cell[data-r="${r}"][data-c="${c}"]`);
}

function startSel(r,c) {
  isDragging = true;
  selStart = [r,c];
  selCells = [[r,c]];
  highlightSel();
}

function extendSel(r,c) {
  if (!isDragging) return;
  // Compute direction from start
  const [sr,sc] = selStart;
  const dr = r-sr, dc = c-sc;
  const len = Math.max(Math.abs(dr),Math.abs(dc));
  if (len===0) { selCells=[[sr,sc]]; highlightSel(); return; }

  // Find closest cardinal/diagonal direction
  const normR = dr===0?0:dr/Math.abs(dr);
  const normC = dc===0?0:dc/Math.abs(dc);

  // Only allow if aligned
  if (Math.abs(dr)!==Math.abs(dc) && dr!==0 && dc!==0) {
    // Not aligned — snap to dominant axis
  }

  const cells = [];
  for (let i=0;i<=len;i++) {
    const nr=sr+normR*i, nc=sc+normC*i;
    if (nr>=0&&nr<GRID_SIZE&&nc>=0&&nc<GRID_SIZE) cells.push([nr,nc]);
  }
  selCells = cells;
  highlightSel();
}

function highlightSel() {
  // Clear previous selecting
  document.querySelectorAll('.cell.selecting').forEach(el => el.classList.remove('selecting'));
  selCells.forEach(([r,c]) => {
    const el = getCellEl(r,c);
    if (el && !el.classList.contains('found-cell') && !el.classList.contains('found-cell-alt'))
      el.classList.add('selecting');
  });
}

function endSel() {
  if (!isDragging) return;
  isDragging = false;
  document.querySelectorAll('.cell.selecting').forEach(el => el.classList.remove('selecting'));

  const selected = selCells.map(([r,c]) => grid[r][c]).join('');
  const reversed = selected.split('').reverse().join('');

  let matchWord = null;
  for (const p of placed) {
    if (!p.found && (p.word === selected || p.word === reversed)) {
      matchWord = p;
      break;
    }
  }

  if (matchWord) {
    matchWord.found = true;
    // Color cells
    matchWord.cells.forEach(([r,c]) => {
      const el = getCellEl(r,c);
      if (el) { el.className = 'cell ' + matchWord.colorClass; }
    });
    // Mark word list
    const li = document.getElementById('word-' + matchWord.word);
    if (li) li.classList.add('found');
    // Update score
    foundCount++;
    document.getElementById('scoreNum').textContent = foundCount;
    // Show fact
    showFact(matchWord);
    // Add chip
    addFoundChip(matchWord.word);
    // Check win
    if (foundCount === placed.length) setTimeout(showWin, 500);
  }

  selCells = [];
  selStart = null;
}

function showFact({word, fact}) {
  const factText = document.getElementById('factText');
  factText.style.opacity = 0;
  setTimeout(() => {
    factText.textContent = fact;
    factText.style.transition = 'opacity 0.4s';
    factText.style.opacity = 1;
  }, 200);
}

function addFoundChip(word) {
  const chip = document.createElement('span');
  chip.className = 'found-chip';
  chip.textContent = word;
  document.getElementById('foundList').appendChild(chip);
}

function startTimer() {
  timerInterval = setInterval(() => {
    timeLeft--;
    const m = String(Math.floor(timeLeft/60)).padStart(2,'0');
    const s = String(timeLeft%60).padStart(2,'0');
    document.getElementById('timerDisplay').textContent = `${m}:${s}`;
    if (timeLeft <= 20) document.getElementById('timerDisplay').parentElement.classList.add('urgent');
    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      showLose();
    }
  }, 1000);
}

function showWin() {
  clearInterval(timerInterval);
  document.getElementById('juegoWin').classList.add('show');
}

function showLose() {
  document.getElementById('loseFinal').textContent = foundCount;
  document.getElementById('juegoLose').classList.add('show');
}

// Button listeners
document.getElementById('juegoReset').addEventListener('click', initGame);
document.getElementById('juegoResetWin').addEventListener('click', initGame);
document.getElementById('juegoResetLose').addEventListener('click', initGame);

// Global mouseup safety
document.addEventListener('mouseup', () => { if(isDragging) endSel(); });

// Init on load
window.addEventListener('DOMContentLoaded', initGame);

/* ============================================
   MEMORAMA — Game Logic
   ============================================ */

const MEM_PAIRS = [
  { word: 'COLILLA',    icon: '🚬', def: 'Residuo del cigarro que tarda 10 años en degradarse y contamina el suelo y el agua.' },
  { word: 'NICOTINA',   icon: '☠️', def: 'Sustancia tóxica que se filtra al agua desde las colillas y mata organismos acuáticos.' },
  { word: 'RECICLAJE',  icon: '♻️', def: 'Proceso que convierte colillas en plástico industrial para darles una segunda vida útil.' },
  { word: 'CENICERO',   icon: '🗑️', def: 'Recipiente portátil que evita que las colillas lleguen a calles, parques y ríos.' },
  { word: 'TOXICO',     icon: '⚠️', def: 'Propiedad de más de 7,000 químicos presentes en una sola colilla de cigarro.' },
  { word: 'AMBIENTE',   icon: '🌿', def: 'Sistema natural afectado cuando las colillas contaminan suelo, aire y agua.' },
  { word: 'BASURERO',   icon: '🗂️', def: 'Solo el 30% de las colillas llegan aquí; el resto contamina espacios públicos.' },
  { word: 'PLASTICO',   icon: '🧪', def: 'Material del filtro de acetato de celulosa que persiste en el ecosistema por décadas.' },
];

let memFlipped = [], memMatched = 0, memMoves = 0;
let memTimerInterval = null, memSeconds = 0, memLocked = false;
let memStarted = false;

function initMemorama() {
  clearInterval(memTimerInterval);
  memFlipped = []; memMatched = 0; memMoves = 0; memSeconds = 0;
  memLocked = false; memStarted = false;

  document.getElementById('memMoves').textContent = '0';
  document.getElementById('memPairs').textContent = '0';
  document.getElementById('memTimer').textContent = '00:00';
  document.getElementById('memWin').classList.remove('show');

  // Build shuffled deck: word cards + def cards
  const deck = [];
  MEM_PAIRS.forEach((pair, idx) => {
    deck.push({ type: 'word', pairId: idx, ...pair });
    deck.push({ type: 'def',  pairId: idx, ...pair });
  });
  // Shuffle
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }

  renderMemorama(deck);
}

function renderMemorama(deck) {
  const board = document.getElementById('memBoard');
  board.innerHTML = '';

  deck.forEach((card, i) => {
    const el = document.createElement('div');
    el.className = 'mem-card';
    el.dataset.index = i;
    el.dataset.pairId = card.pairId;
    el.dataset.type = card.type;

    const inner = document.createElement('div');
    inner.className = 'mem-card-inner';

    // Front (hidden face)
    const front = document.createElement('div');
    front.className = 'mem-card-front';
    front.innerHTML = '<span class="mem-card-front-icon">🌿</span>';

    // Back (revealed face)
    const back = document.createElement('div');
    if (card.type === 'word') {
      back.className = 'mem-card-back word-card';
      back.innerHTML = `<span class="card-icon-sm">${card.icon}</span><span class="card-word">${card.word}</span>`;
    } else {
      back.className = 'mem-card-back def-card';
      back.innerHTML = `<span class="card-def">${card.def}</span>`;
    }

    inner.appendChild(front);
    inner.appendChild(back);
    el.appendChild(inner);

    el.addEventListener('click', () => handleMemClick(el));
    board.appendChild(el);
  });
}

function handleMemClick(el) {
  if (memLocked) return;
  if (el.classList.contains('flipped') || el.classList.contains('matched')) return;

  // Start timer on first click
  if (!memStarted) {
    memStarted = true;
    memTimerInterval = setInterval(() => {
      memSeconds++;
      const m = String(Math.floor(memSeconds / 60)).padStart(2, '0');
      const s = String(memSeconds % 60).padStart(2, '0');
      document.getElementById('memTimer').textContent = `${m}:${s}`;
    }, 1000);
  }

  el.classList.add('flipped');
  memFlipped.push(el);

  if (memFlipped.length === 2) {
    memMoves++;
    document.getElementById('memMoves').textContent = memMoves;
    memLocked = true;
    checkMemMatch();
  }
}

function checkMemMatch() {
  const [a, b] = memFlipped;
  const sameType = a.dataset.type === b.dataset.type;
  const samePair = a.dataset.pairId === b.dataset.pairId;

  if (samePair && !sameType) {
    // Match!
    setTimeout(() => {
      a.classList.add('matched');
      b.classList.add('matched');
      a.classList.remove('flipped');
      b.classList.remove('flipped');
      memMatched++;
      document.getElementById('memPairs').textContent = memMatched;
      memFlipped = [];
      memLocked = false;
      if (memMatched === MEM_PAIRS.length) setTimeout(showMemWin, 500);
    }, 600);
  } else {
    // No match
    setTimeout(() => {
      a.classList.add('wrong');
      b.classList.add('wrong');
      setTimeout(() => {
        a.classList.remove('flipped', 'wrong');
        b.classList.remove('flipped', 'wrong');
        memFlipped = [];
        memLocked = false;
      }, 500);
    }, 700);
  }
}

function showMemWin() {
  clearInterval(memTimerInterval);
  const m = String(Math.floor(memSeconds / 60)).padStart(2, '0');
  const s = String(memSeconds % 60).padStart(2, '0');
  document.getElementById('memFinalMoves').textContent = memMoves;
  document.getElementById('memFinalTime').textContent = `${m}:${s}`;

  // Stars based on moves
  let stars = '⭐⭐⭐';
  if (memMoves > 14) stars = '⭐⭐';
  if (memMoves > 22) stars = '⭐';
  document.getElementById('memStars').textContent = stars;

  document.getElementById('memWin').classList.add('show');
}

document.getElementById('memReset').addEventListener('click', initMemorama);
document.getElementById('memResetWin').addEventListener('click', initMemorama);

// Init memorama when section is visible
const memObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting && document.getElementById('memBoard').children.length === 0) {
      initMemorama();
      memObserver.disconnect();
    }
  });
}, { threshold: 0.2 });

const memSection = document.getElementById('memorama');
if (memSection) memObserver.observe(memSection);

/* ============================================
   MODALES — Problema Cards
   ============================================ */

const MODAL_DATA = {
  zonas: {
    icon: '🏙️',
    title: 'Zonas más afectadas en Tuxtla',
    img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQkDEN5PCuX8VoBUhskLofc_feSLZJ8puE-Q&s',
    content: `
      <p>En Tuxtla Gutiérrez, las colillas de cigarro se acumulan principalmente en zonas de alta afluencia peatonal. Los sitios más críticos son el <strong>Centro Histórico</strong>, los alrededores del <strong>Mercado de los Ancianos</strong>, las <strong>paradas de camión</strong> y los parques públicos como el Parque de La Marimba.</p>
      <div class="modal-stat-row">
        <div class="modal-stat"><strong>68%</strong><span>de colillas en zonas comerciales</span></div>
        <div class="modal-stat"><strong>22%</strong><span>en parques y jardines</span></div>
        <div class="modal-stat"><strong>10%</strong><span>en zonas residenciales</span></div>
      </div>
      <p>Durante la temporada de lluvias (mayo–octubre), el agua arrastra miles de colillas desde las banquetas hacia el sistema de drenaje, que desemboca directamente en el Río Sabinal sin tratamiento previo.</p>
      <div class="modal-tip">Evita fumar cerca de coladeras y desagües. Una colilla arrastrada por la lluvia puede contaminar hasta 1,000 litros de agua.</div>
    `
  },
  agua: {
    icon: '💧',
    title: 'Contaminación del agua',
    img: 'https://images.milenio.com/H3sJgidHCJoqDqJdqyfK_y9ecCo=/375x0/uploads/media/2025/08/15/agua-contaminada-color-ocre-desprende.jpg',
    content: `
      <p>Las colillas de cigarro son la principal fuente de microplásticos en cuerpos de agua urbanos. El filtro de <strong>acetato de celulosa</strong> libera más de <strong>7,000 compuestos químicos</strong> al entrar en contacto con agua, incluyendo nicotina, arsénico, plomo, cadmio y formaldehído.</p>
      <div class="modal-stat-row">
        <div class="modal-stat"><strong>1,000 L</strong><span>de agua contaminada por colilla</span></div>
        <div class="modal-stat"><strong>48 h</strong><span>para que inicie la lixiviación</span></div>
      </div>
      <p>El <strong>Río Sabinal</strong>, principal cuerpo de agua de Tuxtla Gutiérrez, ha registrado niveles elevados de nicotina y metales pesados en estudios realizados por la UNACH, relacionados directamente con el desecho inadecuado de colillas en sus márgenes y calles aledañas.</p>
      <div class="modal-tip">Una sola colilla puede matar peces pequeños e invertebrados acuáticos en tan solo 96 horas de exposición al agua.</div>
    `
  },
  fauna: {
    icon: '🐾',
    title: 'Fauna en riesgo',
    img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR1ik1ErC2SqwXc4nN-43ViWBXJE9uFmkYBSQ&s',
    content: `
      <p>Aves, perros, gatos y fauna silvestre confunden las colillas con alimento, especialmente en parques y zonas verdes. La ingesta de una sola colilla puede ser letal para animales pequeños como <strong>gorriones, palomas y ardillas</strong> debido a la concentración de nicotina.</p>
      <div class="modal-stat-row">
        <div class="modal-stat"><strong>40–60 mg</strong><span>de nicotina en una colilla</span></div>
        <div class="modal-stat"><strong>~1 mg/kg</strong><span>dosis letal en aves pequeñas</span></div>
      </div>
      <p>En el <strong>Zoológico Miguel Álvarez del Toro (ZooMAT)</strong> de Tuxtla Gutiérrez, el personal veterinario ha atendido casos de intoxicación en aves silvestres rescatadas del área urbana con residuos de tabaco en su sistema digestivo.</p>
      <p>Las tortugas, peces y anfibios del Río Sabinal también se ven afectados por los químicos que liberan las colillas disueltas en el agua.</p>
      <div class="modal-tip">Si ves una colilla en el suelo cerca de áreas verdes, recógela con cuidado y deposítala en un contenedor. Puedes salvar la vida de un animal.</div>
    `
  },
  suelo: {
    icon: '🌿',
    title: 'Suelo infértil',
    img: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&q=80',
    content: `
      <p>Los químicos presentes en las colillas alteran la composición química del suelo, inhibiendo la actividad de <strong>microorganismos benéficos</strong> esenciales para la fertilidad. Esto afecta directamente la capacidad del suelo para sostener vegetación nativa de Chiapas.</p>
      <div class="modal-stat-row">
        <div class="modal-stat"><strong>10 años</strong><span>tarda en degradarse una colilla</span></div>
        <div class="modal-stat"><strong>–35%</strong><span>reducción en germinación de semillas</span></div>
      </div>
      <p>Estudios de ecotoxicología han demostrado que el suelo contaminado con colillas reduce la tasa de germinación de plantas en hasta un <strong>35%</strong> y disminuye el crecimiento de raíces hasta en un <strong>50%</strong>. En Chiapas, esto representa una amenaza para la rica biodiversidad vegetal de la región.</p>
      <p>Incluso después de que el filtro se desintegra, los <strong>microplásticos</strong> permanecen en el suelo por décadas, incorporándose a la cadena alimentaria a través de gusanos, insectos y pequeños mamíferos.</p>
      <div class="modal-tip">Plantar vegetación nativa en zonas donde se recogen colillas ayuda a rehabilitar el suelo y restaurar el ecosistema local.</div>
    `
  }
};

// Open modal
function openModal(key) {
  const data = MODAL_DATA[key];
  if (!data) return;

  document.getElementById('modalIcon').textContent  = data.icon;
  document.getElementById('modalTitle').textContent = data.title;
  document.getElementById('modalBody').innerHTML    = data.content;
  document.getElementById('modalImg').src           = data.img;
  document.getElementById('modalImg').alt           = data.title;

  document.getElementById('modalOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

// Close modal
function closeModal() {
  document.getElementById('modalOverlay').classList.remove('open');
  document.body.style.overflow = '';
}

// Card click listeners
document.querySelectorAll('.problema-card[data-modal]').forEach(card => {
  card.addEventListener('click', () => openModal(card.dataset.modal));
});

// Close on button, overlay click, or Escape
document.getElementById('modalClose').addEventListener('click', closeModal);
document.getElementById('modalOverlay').addEventListener('click', e => {
  if (e.target === document.getElementById('modalOverlay')) closeModal();
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
});