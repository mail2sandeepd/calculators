// shared-nav.js
// Central navigation data for all calculators.
const sharedCalculators = [
  {
    id: 'wealth',
    label: 'Wealth Projection',
    href: 'wealth-projection/',
    icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M3 17l6-6 4 4 8-8" /><path stroke-linecap="round" stroke-linejoin="round" d="M14 7h7v7" /></svg>`
  },
  {
    id: 'sip',
    label: 'SIP Calculator',
    href: 'sip-calculator/',
    icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>`
  },
  {
    id: 'swp',
    label: 'SWP Calculator',
    href: 'swp-calculator/',
    icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2z" /></svg>`
  },
  {
    id: 'emi',
    label: 'EMI Calculator',
    href: 'emi-calculator/',
    icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg>`
  },
  {
    id: 'lumpsum',
    label: 'Lumpsum Calculator',
    href: 'lumpsum-calculator/',
    icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>`
  },
  {
    id: 'goal',
    label: 'Goal Based',
    href: 'goal-calculator/',
    icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>`
  },  
  {
    id: 'homeloan',
    label: 'Home Loan',
    href: 'home-loan-calculator/',
    icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg>`
  },  
  {
    id: 'homeaffordability',
    label: 'Home Affordability',
    href: 'home-affordability-calculator/',
    icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M3 10l9-7 9 7M5 9v10h14V9M9 19v-6h6v6" /></svg>`
  },
  {
  id: 'nps',
  label: 'NPS Calculator',
  href: 'nps-calculator/',
  icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>`
  },
  {
    id: 'retirementbucket',
    label: '3-Bucket Retirement',
    href: 'retirement-bucket-calculator/',
    icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M4 17h4v4H4v-4zm6-6h4v10h-4V11zm6-6h4v16h-4V5z" /></svg>`
  },
  {
    id: 'stock',
    label: 'Stock Average',
    href: 'stock-average-calculator/',
    icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>`
  }, 
  {
    id: 'xirr',
    label: 'XIRR Calculator',
    href: 'xirr-calculator/',
    icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>`
  },  
];

/**
 * Builds the navigation HTML (without container wrappers).
 */
function getSharedNavHTML(activeId, rootPath) {
  let html = '';
  sharedCalculators.forEach(calc => {
    const activeClass = calc.id === activeId ? 'active' : '';
    html += `<a href="${rootPath}${calc.href}" class="sidebar-link ${activeClass}" data-testid="sidebar-${calc.id}"><span class="sidebar-icon">${calc.icon}</span>${calc.label}</a>`;
  });
  return html;
}

/**
 * Injects the shared sidebar into the element with id "shared-sidebar".
 */
function injectSharedSidebar(activeId, rootPath) {
  const container = document.getElementById('shared-sidebar');
  if (!container) return;

  let html = '<nav class="sidebar-nav">';
  html += `<a href="${rootPath}" class="sidebar-link sidebar-home" data-testid="sidebar-home"><span class="sidebar-icon"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg></span>Home</a>`;
  html += getSharedNavHTML(activeId, rootPath);
  html += '</nav>';
  container.innerHTML = html;
}

/**
 * Injects the shared navigation into a mobile drawer element.
 * Includes a close button.
 */
function injectMobileDrawer(activeId, rootPath) {
  const drawer = document.getElementById('mobileDrawer');
  if (!drawer) return;

  let html = `
    <button class="drawer-close" id="drawerCloseBtn" aria-label="Close navigation menu">
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
    </button>
    <nav class="sidebar-nav">
  `;
  html += `<a href="${rootPath}" class="sidebar-link sidebar-home" data-testid="drawer-home"><span class="sidebar-icon"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg></span>Home</a>`;
  html += getSharedNavHTML(activeId, rootPath);
  html += '</nav>';
  drawer.innerHTML = html;
}

/**
 * Toggles the mobile drawer open/closed.
 */
function toggleMobileDrawer(forceClose = false) {
  const drawer = document.getElementById('mobileDrawer');
  const overlay = document.getElementById('drawerOverlay');
  if (!drawer || !overlay) return;
  if (forceClose) {
    drawer.classList.remove('open');
    overlay.classList.remove('open');
  } else {
    drawer.classList.toggle('open');
    overlay.classList.toggle('open');
  }
}

/**
 * Displays the current local system time in the shared header.
 */
function initSharedClock() {
  const clock = document.getElementById('systemTime');
  if (!clock) return;

  const updateClock = () => {
    clock.textContent = new Intl.DateTimeFormat(undefined, {
      dateStyle: 'medium',
      timeStyle: 'medium'
    }).format(new Date());
  };

  updateClock();
  window.setInterval(updateClock, 1000);
  initAmountWords();
  initSharedSliders();
}

function initSharedSliders() {
  const sliders = [...document.querySelectorAll('input[type="range"]')];
  if (!sliders.length) return;

  sliders.forEach((slider) => {
    if (slider.dataset.sharedSliderReady === 'true') return;
    slider.dataset.sharedSliderReady = 'true';
  });
}

function formatIndianAmountWords(value) {
  const amount = Number(value);
  if (!Number.isFinite(amount)) return '';
  const absolute = Math.abs(amount);
  if (absolute >= 10000000) return `${(amount / 10000000).toFixed(2)} Cr`;
  if (absolute >= 100000) return `${(amount / 100000).toFixed(2)} Lakh`;
  if (absolute >= 1000) return `${(amount / 1000).toFixed(2)} K`;
  return amount.toLocaleString('en-IN', { maximumFractionDigits: 2 });
}

function addAmountWords(input) {
  if (input.dataset.amountWordsReady === 'true') return;
  const field = input.closest('.field, .param-row') || input.parentElement;
  if (!field) return;

  const hasCustomCompactValue = field.querySelector('.compact, .param-compact');
  if (hasCustomCompactValue) return;

  const idText = `${input.id || ''} ${input.name || ''}`.toLowerCase();
  const skipPattern = /(birth.*year|year|age|rate|percent|return|step[- ]?up|stepup|stop|duration|tenure|horizon|annuity.*percent|expected.*return|withdrawal.*start|loan.*tenure|interest.*rate)/i;
  if (skipPattern.test(idText)) return;

  const amountPattern = /(amount|investment|invest|contribution|savings|lumpsum|prepayment|cashflow|price|cost|principal|sip|monthly.*(sip|invest|contribution)|existing.*(nps|savings)|current.*(expense|savings)|loan.*amount|purchase.*price)/i;
  if (!amountPattern.test(idText)) return;

  const words = document.createElement('div');
  words.className = 'amount-words';
  input.dataset.amountWordsReady = 'true';
  field.appendChild(words);

  const update = () => {
    words.textContent = formatIndianAmountWords(input.value);
  };
  input.addEventListener('input', update);
  update();
}

function initAmountWords() {
  if (document.getElementById('root')) return;
  if (document.querySelector('.compact, .param-compact')) return;

  document.querySelectorAll('input[type="number"]').forEach(input => {
    const idText = `${input.id || ''} ${input.name || ''}`.toLowerCase();
    const skipPattern = /(birth.*year|year|age|rate|percent|return|step[- ]?up|stepup|stop|duration|tenure|horizon|annuity.*percent|expected.*return|withdrawal.*start|loan.*tenure|interest.*rate)/i;
    if (skipPattern.test(idText)) return;

    const amountPattern = /(amount|investment|invest|contribution|savings|lumpsum|prepayment|cashflow|price|cost|principal|sip|monthly.*(sip|invest|contribution)|existing.*(nps|savings)|current.*(expense|savings)|loan.*amount|purchase.*price)/i;
    if (amountPattern.test(idText)) addAmountWords(input);
  });
}
