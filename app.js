'use strict';

// ==============================
// GLOBAL STATE
// ==============================
const state = {
  currentScreen: 1,
  selectedLanguage: 'en',
  selectedDestination: null,
  selectedRoute: null,
  currentStep: 0,
  totalSteps: 0,
  audioEnabled: false,
  highContrast: false,
  reducedMotion: false,
  largeTouchTargets: false,
  fontSize: 'normal',
  journey: {
    from: 'Central Station',
    to: null,
    route: null,
    steps: [],
    startTime: null,
    endTime: null,
  },
  ui: {
    searchQuery: '',
    accessibilityPanelOpen: false,
    languagePanelOpen: false,
    suggestionIndex: -1,
  },
  recentJourneys: [],
};

// ==============================
// SCREEN RENDERERS
// ==============================

function renderWelcomeScreen() {
  const headline = t('welcomeHeadline');
  const parts = headline.split('\n');
  const line1 = parts[0] || 'Where are you';
  const line2 = parts[1] || 'heading today?';

  return `
  <section id="screen-1" class="screen screen-welcome" data-screen="1" aria-label="Welcome screen" role="region">
    <div class="route-animation-bg" aria-hidden="true">
      <svg class="route-lines-svg" viewBox="0 0 1000 600" preserveAspectRatio="xMidYMid slice">
        <path class="bg-route-line line-blue-anim" d="M-50,200 Q250,150 500,200 T1050,180" />
        <path class="bg-route-line line-green-anim" d="M-50,400 Q300,350 600,400 T1050,380" />
        <path class="bg-route-line line-yellow-anim" d="M200,-50 Q220,200 180,400 T200,650" />
        <circle class="bg-station-dot" cx="200" cy="200" r="6"/>
        <circle class="bg-station-dot" cx="500" cy="200" r="6"/>
        <circle class="bg-station-dot" cx="800" cy="200" r="6"/>
        <circle class="bg-station-dot" cx="350" cy="400" r="6"/>
        <circle class="bg-station-dot" cx="650" cy="400" r="6"/>
      </svg>
    </div>

    <div class="welcome-content">
      <div class="current-station-badge" id="current-station-badge">
        <i data-lucide="map-pin"></i>
        <span id="current-station-name">Central Station</span>
      </div>

      <div class="welcome-hero">
        <h1 class="welcome-headline" id="welcome-headline">
          ${line1}<br>
          <span class="headline-highlight">${line2}</span>
        </h1>
        <p class="welcome-subtext" id="welcome-subtext">
          ${t('welcomeSubtext')}
        </p>
      </div>

      <div class="language-selector-group" role="group" aria-label="Select your language">
        <p class="language-label">${t('selectLanguage')}</p>
        <div class="language-options">
          ${renderLanguageButtons()}
        </div>
      </div>

      <button class="btn-primary btn-xl" id="start-journey-btn" aria-label="Start planning your journey">
        <span id="start-btn-text">${t('startButton')}</span>
        <i data-lucide="arrow-right"></i>
      </button>

      <p class="welcome-help-text">
        <i data-lucide="shield-check" style="width:14px;height:14px;display:inline;"></i>
        ${t('freeToUse')}
      </p>
    </div>

    <div class="welcome-line-legend" aria-hidden="true">
      <div class="legend-item"><span class="legend-dot" style="background:var(--line-red)"></span> Red Line</div>
      <div class="legend-item"><span class="legend-dot" style="background:var(--line-blue)"></span> Blue Line</div>
      <div class="legend-item"><span class="legend-dot" style="background:var(--line-green)"></span> Green Line</div>
      <div class="legend-item"><span class="legend-dot" style="background:var(--line-yellow)"></span> Yellow Line</div>
      <div class="legend-item"><span class="legend-dot" style="background:var(--line-purple)"></span> Purple Line</div>
    </div>
  </section>`;
}

function renderLanguageButtons() {
  const langs = [
    { code: 'en', flag: '🇬🇧', name: 'English' },
    { code: 'hi', flag: '🇮🇳', name: 'हिन्दी' },
    { code: 'es', flag: '🇪🇸', name: 'Español' },
    { code: 'fr', flag: '🇫🇷', name: 'Français' },
    { code: 'ja', flag: '🇯🇵', name: '日本語' },
  ];
  return langs.map(l => `
    <button class="lang-btn ${l.code === state.selectedLanguage ? 'active' : ''}"
      data-lang="${l.code}"
      aria-pressed="${l.code === state.selectedLanguage}"
      aria-label="${l.name}">
      <span class="lang-flag">${l.flag}</span>
      <span class="lang-name">${l.name}</span>
    </button>
  `).join('');
}

function renderSearchScreen() {
  const popularHTML = POPULAR_DESTINATIONS.map(id => {
    const s = STATIONS.find(st => st.id === id);
    if (!s) return '';
    return `
    <button class="destination-chip" data-station="${s.id}"
      aria-label="${s.name}, ${s.primaryLine} Line, ${s.estimatedMinutes} minutes">
      <span class="chip-icon">${s.emoji || '📍'}</span>
      <span class="chip-text">
        <strong>${s.name}</strong>
        <span>${s.estimatedMinutes} min</span>
      </span>
      <span class="chip-line-badge line-${s.primaryLine.toLowerCase()}">${s.primaryLine}</span>
    </button>`;
  }).join('');

  return `
  <section id="screen-2" class="screen screen-search" data-screen="2" aria-label="Search destination" role="region">
    <div class="screen-inner">
      <div class="screen-header">
        <button class="btn-back" id="back-btn-2" aria-label="Go back to welcome screen">
          <i data-lucide="arrow-left"></i>
        </button>
        <div class="screen-title-group">
          <h2 class="screen-title">${t('planYourJourney')}</h2>
          <p class="screen-subtitle">${t('enterDestination')}</p>
        </div>
      </div>

      <div class="journey-input-card" role="group" aria-label="Journey details">
        <div class="input-group">
          <label for="from-input" class="input-label">
            <span class="input-label-dot" style="background:var(--color-success)"></span>
            ${t('fromLabel')}
          </label>
          <div class="input-wrapper">
            <i data-lucide="map-pin" class="input-icon input-icon-green"></i>
            <input type="text" id="from-input" class="journey-input"
              value="Central Station (Current Location)"
              placeholder="Your starting point" aria-label="Starting station">
            <button class="input-clear-btn" aria-label="Clear starting point"><i data-lucide="x"></i></button>
          </div>
        </div>

        <div class="swap-row">
          <div class="input-connector-line" aria-hidden="true"></div>
          <button class="swap-btn" id="swap-btn" aria-label="Swap from and to destinations" title="Swap destinations">
            <i data-lucide="arrow-up-down"></i>
          </button>
          <div class="input-connector-line" aria-hidden="true"></div>
        </div>

        <div class="input-group">
          <label for="to-input" class="input-label">
            <span class="input-label-dot" style="background:var(--line-red)"></span>
            ${t('toLabel')}
          </label>
          <div class="input-wrapper">
            <i data-lucide="navigation" class="input-icon input-icon-red"></i>
            <input type="text" id="to-input" class="journey-input"
              placeholder="${t('searchDestination')}"
              aria-label="Destination station" autocomplete="off"
              aria-autocomplete="list" aria-controls="search-suggestions" aria-haspopup="listbox">
            <button class="input-clear-btn" aria-label="Clear destination" id="clear-to-btn">
              <i data-lucide="x"></i>
            </button>
          </div>
          <ul id="search-suggestions" class="search-suggestions" role="listbox"
            aria-label="Station suggestions" hidden></ul>
        </div>
      </div>

      <div class="quick-select-section">
        <h3 class="section-label">${t('popularDestinations')}</h3>
        <div class="quick-destinations" role="group" aria-label="Popular destinations">
          ${popularHTML}
        </div>
      </div>

      <button class="btn-primary btn-full" id="search-routes-btn" disabled
        aria-label="Find routes to selected destination">
        <i data-lucide="search"></i>
        <span id="search-btn-text">${t('selectDestination')}</span>
      </button>
    </div>
  </section>`;
}

function renderRoutesScreen() {
  const dest = state.selectedDestination;
  const destName = dest ? dest.name : 'Destination';
  const routes = ROUTE_TEMPLATES.default;
  const now = new Date();

  const routeCardsHTML = routes.map((route, idx) => {
    const arriveTime = new Date(now.getTime() + route.durationMin * 60000);
    const arriveStr = formatTime(arriveTime);

    const diagramHTML = renderRouteDiagram(route);

    return `
    <article class="route-card" role="listitem" data-route-id="${route.id}" tabindex="0"
      aria-label="Route ${idx+1}: ${route.badge}, ${route.durationMin} minutes">
      <div class="route-badge ${route.badgeClass}">${route.badge}</div>
      <div class="route-card-header">
        <div class="route-time-group">
          <span class="route-duration">${route.durationMin} min</span>
          <span class="route-arrive">Arrives ${arriveStr}</span>
        </div>
        <div class="route-stats">
          <span class="route-stat"><i data-lucide="repeat-2"></i> ${route.transfers} change${route.transfers !== 1 ? 's' : ''}</span>
          <span class="route-stat"><i data-lucide="indian-rupee"></i> ₹${route.fare}</span>
        </div>
      </div>
      ${diagramHTML}
      <button class="btn-select-route" aria-label="Select this route">
        Select Route <i data-lucide="chevron-right"></i>
      </button>
    </article>`;
  }).join('');

  return `
  <section id="screen-3" class="screen screen-routes" data-screen="3" aria-label="Route options">
    <div class="screen-inner">
      <div class="screen-header">
        <button class="btn-back" id="back-btn-3" aria-label="Back to search">
          <i data-lucide="arrow-left"></i>
        </button>
        <div class="screen-title-group">
          <h2 class="screen-title">${t('chooseRoute')}</h2>
          <p class="screen-subtitle">Central Station → ${destName}</p>
        </div>
      </div>

      <div class="journey-summary-bar">
        <div class="summary-endpoint">
          <span class="endpoint-dot from-dot"></span>
          <span>Central Station</span>
        </div>
        <div class="summary-arrow"><i data-lucide="arrow-right"></i></div>
        <div class="summary-endpoint">
          <span class="endpoint-dot to-dot"></span>
          <span>${destName}</span>
        </div>
      </div>

      <div class="routes-list" role="list" id="routes-list" aria-label="Available routes">
        ${routeCardsHTML}
      </div>

      <button class="btn-ghost btn-full" id="view-map-btn" aria-label="View the full transit network map">
        <i data-lucide="map"></i> View Network Map
      </button>
    </div>
  </section>`;
}

function renderRouteDiagram(route) {
  let html = '<div class="route-diagram" aria-hidden="true">';
  html += `<div class="diagram-start"><div class="diagram-dot start-dot"></div><span class="diagram-station-name">Central</span></div>`;

  route.segments.forEach((seg, i) => {
    html += `<div class="diagram-segment">
      <div class="diagram-line" style="background:var(--${seg.lineCss})"></div>
      <div class="diagram-segment-label" style="color:var(--${seg.lineCss})">${seg.line} Line · ${seg.stops} stops</div>
    </div>`;

    if (i < route.segments.length - 1) {
      html += `<div class="diagram-transfer"><div class="diagram-dot transfer-dot"></div><span class="diagram-station-name">${seg.to}</span></div>`;
    }
  });

  const lastSeg = route.segments[route.segments.length - 1];
  const destName = state.selectedDestination ? state.selectedDestination.name.split(' ')[0] : lastSeg.to;
  html += `<div class="diagram-end"><div class="diagram-dot end-dot"></div><span class="diagram-station-name">${destName}</span></div>`;
  html += '</div>';
  return html;
}

function renderNavigationScreen() {
  const route = state.selectedRoute;
  if (!route) return '';
  const steps = route.steps;
  const currentIdx = state.currentStep;
  const currentStepData = steps[currentIdx];
  const progressPct = ((currentIdx + 1) / steps.length) * 100;

  const stepsHTML = steps.map((step, i) => {
    let stateClass = 'step-upcoming';
    if (i < currentIdx) stateClass = 'step-done';
    else if (i === currentIdx) stateClass = 'step-active';

    return `
    <li class="step-item ${stateClass}" data-step="${i}" ${i === currentIdx ? 'aria-current="step"' : ''}>
      <div class="step-indicator">
        <div class="step-number"><span>${i + 1}</span></div>
        <div class="step-connector" aria-hidden="true"></div>
      </div>
      <div class="step-content">
        <div class="step-header">
          <span class="step-type-badge ${step.badgeClass}">
            <i data-lucide="${step.icon}"></i> ${step.badge}
          </span>
          <span class="step-duration">${step.duration}</span>
        </div>
        <h3 class="step-title">${step.title}</h3>
        <p class="step-description">${step.description}</p>
      </div>
    </li>`;
  }).join('');

  return `
  <section id="screen-4" class="screen screen-navigation" data-screen="4" aria-label="Step by step navigation">
    <div class="screen-inner">
      <div class="screen-header">
        <button class="btn-back" id="back-btn-4" aria-label="Back to route selection">
          <i data-lucide="arrow-left"></i>
        </button>
        <div class="screen-title-group">
          <h2 class="screen-title">${t('step')} ${currentIdx + 1} ${t('of')} ${steps.length}</h2>
          <p class="screen-subtitle">Central Station → ${state.selectedDestination?.name || 'Destination'}</p>
        </div>
      </div>

      <div class="current-step-hero" id="current-step-hero" role="status" aria-live="polite">
        <div class="step-hero-icon" id="step-hero-icon" aria-hidden="true">
          <i data-lucide="${currentStepData.heroIcon || 'arrow-up'}"></i>
        </div>
        <div class="step-hero-content">
          <div class="step-hero-label">${t('step')} <span>${currentIdx + 1}</span> ${t('of')} <span>${steps.length}</span></div>
          <h2 class="step-hero-instruction" id="step-hero-instruction">${currentStepData.title}</h2>
          <p class="step-hero-detail" id="step-hero-detail">${currentStepData.description}</p>
        </div>
        <button class="step-audio-btn" id="step-audio-btn" aria-label="Listen to this instruction">
          <i data-lucide="volume-2"></i>
        </button>
      </div>

      <div class="journey-progress-bar" aria-label="Journey progress" role="progressbar"
        aria-valuenow="${Math.round(progressPct)}" aria-valuemin="0" aria-valuemax="100">
        <div class="progress-fill" id="journey-progress-fill" style="width: ${progressPct}%"></div>
      </div>

      <ol class="steps-list" id="steps-list" aria-label="All navigation steps">
        ${stepsHTML}
      </ol>

      <div class="nav-bottom-actions">
        <button class="btn-ghost" id="prev-step-btn" aria-label="Go to previous step" ${currentIdx === 0 ? 'disabled' : ''}>
          <i data-lucide="chevron-left"></i> ${t('previous')}
        </button>
        <button class="btn-primary" id="next-step-btn" aria-label="Mark step as done and go to next">
          ${currentIdx === steps.length - 1 ? t('platformNumber') + ' Info' : t('nextStep')}
          <i data-lucide="chevron-right"></i>
        </button>
      </div>
    </div>
  </section>`;
}

function renderPlatformScreen() {
  const dest = state.selectedDestination;
  const route = state.selectedRoute;
  const firstSeg = route ? route.segments[0] : null;
  const platformNum = dest ? dest.platform : 3;
  const lineName = firstSeg ? firstSeg.line : 'Blue';
  const lineCss = firstSeg ? firstSeg.lineCss : 'line-blue';
  const direction = firstSeg ? firstSeg.to + ' Terminal' : 'City Hub Terminal';

  const trains = getUpcomingTrains(lineName, direction);
  const stationFacilities = dest ? dest.facilities : ['elevator', 'tactile'];

  const trainsHTML = trains.map(tr => `
    <tr class="timetable-row">
      <td class="time-cell">${tr.time}</td>
      <td>${tr.direction}</td>
      <td class="platform-cell">${tr.platform}</td>
      <td><span class="status-badge status-${tr.status}">${tr.status === 'ontime' ? t('onTime') : tr.status === 'arriving' ? t('arriving') : t('delayed')}</span></td>
    </tr>`).join('');

  const facilitiesHTML = stationFacilities.map(f => {
    const fac = FACILITIES_MAP[f];
    if (!fac) return '';
    return `
    <div class="facility-item" role="listitem" aria-label="${fac.label} available">
      <i data-lucide="${fac.icon}"></i>
      <span>${fac.label}</span>
      <span class="facility-available">Available</span>
    </div>`;
  }).join('');

  return `
  <section id="screen-5" class="screen screen-platform" data-screen="5" aria-label="Platform information">
    <div class="screen-inner">
      <div class="screen-header">
        <button class="btn-back" id="back-btn-5" aria-label="Back to navigation steps">
          <i data-lucide="arrow-left"></i>
        </button>
        <div class="screen-title-group">
          <h2 class="screen-title">${t('platformInfo')}</h2>
          <p class="screen-subtitle">Central Station</p>
        </div>
      </div>

      <div class="platform-hero">
        <div class="platform-number-card">
          <span class="platform-label">${t('platformNumber')}</span>
          <span class="platform-number" id="platform-number">${platformNum}</span>
          <span class="platform-line-badge" style="background:var(--${lineCss})">${lineName} Line</span>
        </div>
        <div class="next-train-card">
          <div class="next-train-header">
            <i data-lucide="train-front"></i>
            <span>${t('nextTrain')}</span>
          </div>
          <div class="next-train-time" id="next-train-countdown" aria-live="polite">
            <span class="countdown-number" id="countdown-number">4</span>
            <span class="countdown-unit">${t('minutesAway')}</span>
          </div>
          <div class="next-train-direction" id="next-train-direction">→ ${direction}</div>
        </div>
      </div>

      <div class="capacity-card" role="status" aria-label="Train crowding level: Moderate">
        <div class="capacity-icon"><i data-lucide="users"></i></div>
        <div class="capacity-info">
          <span class="capacity-label">Current Crowding</span>
          <div class="capacity-bar-wrap">
            <div class="capacity-bar">
              <div class="capacity-fill" style="width: 55%; background: var(--color-warning)"></div>
            </div>
            <span class="capacity-text">${t('crowdingMedium')}</span>
          </div>
        </div>
        <div class="capacity-advice">Next train may have more space.</div>
      </div>

      <div class="timetable-card">
        <h3 class="timetable-title"><i data-lucide="clock"></i> ${t('upcomingTrains')}</h3>
        <table class="timetable" aria-label="Upcoming train schedule">
          <thead>
            <tr>
              <th scope="col">Departure</th>
              <th scope="col">Direction</th>
              <th scope="col">${t('platformNumber')}</th>
              <th scope="col">Status</th>
            </tr>
          </thead>
          <tbody id="timetable-body">${trainsHTML}</tbody>
        </table>
      </div>

      <div class="facilities-card">
        <h3 class="facilities-title">${t('stationFacilities')}</h3>
        <div class="facilities-grid" id="facilities-grid" role="list">${facilitiesHTML}</div>
      </div>

      <button class="btn-primary btn-full" id="arrive-btn" aria-label="I have boarded the train">
        <i data-lucide="check-circle"></i> ${t('boardedTrain')}
      </button>
    </div>
  </section>`;
}

function renderCompleteScreen() {
  const dest = state.selectedDestination;
  const route = state.selectedRoute;

  return `
  <section id="screen-6" class="screen screen-complete" data-screen="6" aria-label="Journey complete">
    <div class="screen-inner screen-inner-centered">
      <div class="success-animation" aria-hidden="true">
        <div class="success-ring success-ring-1"></div>
        <div class="success-ring success-ring-2"></div>
        <div class="success-icon-wrap">
          <i data-lucide="check" class="success-icon"></i>
        </div>
      </div>

      <div class="arrived-text">
        <h2 class="arrived-headline">${t('youArrived')}</h2>
        <p class="arrived-destination">${dest ? dest.name : 'Your Destination'}</p>
      </div>

      <div class="journey-summary-card" role="region" aria-label="Journey summary">
        <h3 class="summary-card-title">${t('journeySummary')}</h3>
        <div class="summary-stats">
          <div class="summary-stat-item">
            <i data-lucide="clock"></i>
            <span class="stat-value">${route ? route.durationMin : 38} min</span>
            <span class="stat-label">${t('totalTime')}</span>
          </div>
          <div class="summary-divider"></div>
          <div class="summary-stat-item">
            <i data-lucide="repeat-2"></i>
            <span class="stat-value">${route ? route.transfers : 1}</span>
            <span class="stat-label">${t('changes')}</span>
          </div>
          <div class="summary-divider"></div>
          <div class="summary-stat-item">
            <i data-lucide="indian-rupee"></i>
            <span class="stat-value">₹${route ? route.fare : 45}</span>
            <span class="stat-label">${t('fare')}</span>
          </div>
        </div>
      </div>

      <div class="rating-section" aria-label="Rate your journey">
        <p class="rating-prompt">${t('rateJourney')}</p>
        <div class="star-rating" role="group" aria-label="Star rating">
          <button class="star-btn" data-rating="1" aria-label="1 star">★</button>
          <button class="star-btn" data-rating="2" aria-label="2 stars">★</button>
          <button class="star-btn" data-rating="3" aria-label="3 stars">★</button>
          <button class="star-btn" data-rating="4" aria-label="4 stars">★</button>
          <button class="star-btn" data-rating="5" aria-label="5 stars">★</button>
        </div>
      </div>

      <div class="complete-actions">
        <button class="btn-primary btn-full" id="new-journey-btn" aria-label="Plan a new journey">
          <i data-lucide="map"></i> ${t('planNewJourney')}
        </button>
        <button class="btn-ghost btn-full" id="share-route-btn" aria-label="Share this route">
          <i data-lucide="share-2"></i> ${t('shareRoute')}
        </button>
      </div>
    </div>
  </section>`;
}

// ==============================
// SCREEN NAVIGATION
// ==============================

function goToScreen(screenNumber, direction = 'forward') {
  const container = document.getElementById('screen-container');
  const currentScreenEl = container.querySelector('.screen.active');

  const renderers = {
    1: renderWelcomeScreen,
    2: renderSearchScreen,
    3: renderRoutesScreen,
    4: renderNavigationScreen,
    5: renderPlatformScreen,
    6: renderCompleteScreen,
  };

  const renderer = renderers[screenNumber];
  if (!renderer) return;

  const newScreenHTML = renderer();
  const tempDiv = document.createElement('div');
  tempDiv.innerHTML = newScreenHTML;
  const newScreenEl = tempDiv.firstElementChild;

  // Prevent ID collision during transition
  if (currentScreenEl) {
    currentScreenEl.id = 'exiting-' + currentScreenEl.id;
  }

  newScreenEl.classList.add(direction === 'forward' ? 'entering-forward' : 'entering-backward');
  container.appendChild(newScreenEl);

  // Trigger reflow
  void newScreenEl.offsetWidth;

  newScreenEl.classList.add('active');
  newScreenEl.classList.remove('entering-forward', 'entering-backward');

  if (currentScreenEl) {
    currentScreenEl.classList.add(direction === 'forward' ? 'exiting-forward' : 'exiting-backward');
    setTimeout(() => currentScreenEl.remove(), 400);
  }

  state.currentScreen = screenNumber;
  updateProgressNav();

  // Re-initialize Lucide icons
  if (typeof lucide !== 'undefined') lucide.createIcons();

  // Attach listeners scoped to the NEW screen element
  attachScreenListeners(screenNumber, newScreenEl);

  if (state.audioEnabled) {
    speakScreenAnnouncement(screenNumber);
  }

  persistState();
  window.scrollTo(0, 0);
}

// ==============================
// EVENT LISTENERS PER SCREEN
// ==============================

function attachScreenListeners(screen, container = document) {
  switch (screen) {
    case 1: attachWelcomeListeners(container); break;
    case 2: attachSearchListeners(container); break;
    case 3: attachRoutesListeners(container); break;
    case 4: attachNavigationListeners(container); break;
    case 5: attachPlatformListeners(container); break;
    case 6: attachCompleteListeners(container); break;
  }
}

function attachWelcomeListeners(container) {
  container.querySelector('#start-journey-btn')?.addEventListener('click', () => {
    goToScreen(2);
  });

  container.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      selectLanguage(btn.dataset.lang);
    });
  });
}

function attachSearchListeners(container) {
  container.querySelector('#back-btn-2')?.addEventListener('click', () => goToScreen(1, 'backward'));

  // Autocomplete
  initSearchAutocomplete(container);

  // Quick destination chips
  container.querySelectorAll('.destination-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      selectStation(chip.dataset.station, container);
    });
  });

  // Swap button
  container.querySelector('#swap-btn')?.addEventListener('click', () => {
    const fromInput = container.querySelector('#from-input');
    const toInput = container.querySelector('#to-input');
    if (fromInput && toInput) {
      const temp = fromInput.value;
      fromInput.value = toInput.value;
      toInput.value = temp;
    }
  });

  // Clear to input
  container.querySelector('#clear-to-btn')?.addEventListener('click', () => {
    const toInput = container.querySelector('#to-input');
    if (toInput) toInput.value = '';
    state.selectedDestination = null;
    const searchBtn = container.querySelector('#search-routes-btn');
    if (searchBtn) {
      searchBtn.disabled = true;
      searchBtn.querySelector('span').textContent = t('selectDestination');
    }
    container.querySelectorAll('.destination-chip').forEach(c => c.classList.remove('selected'));
  });

  // Search routes button
  container.querySelector('#search-routes-btn')?.addEventListener('click', () => {
    if (!state.selectedDestination) return;
    simulateRouteLoading(container);
  });
}

function attachRoutesListeners(container) {
  container.querySelector('#back-btn-3')?.addEventListener('click', () => goToScreen(2, 'backward'));

  container.querySelectorAll('.route-card').forEach(card => {
    const selectBtn = card.querySelector('.btn-select-route');

    const selectThisRoute = () => {
      const routeId = card.dataset.routeId;
      const route = ROUTE_TEMPLATES.default.find(r => r.id === routeId);
      if (route) {
        state.selectedRoute = route;
        state.journey.route = route;
        state.currentStep = 0;
        state.totalSteps = route.steps.length;
        state.journey.startTime = new Date();

        container.querySelectorAll('.route-card').forEach(c => c.classList.remove('selected'));
        card.classList.add('selected');

        setTimeout(() => goToScreen(4), 300);
      }
    };

    card.addEventListener('click', selectThisRoute);
    if (selectBtn) selectBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      selectThisRoute();
    });
  });
}

function attachNavigationListeners(container) {
  container.querySelector('#back-btn-4')?.addEventListener('click', () => goToScreen(3, 'backward'));

  container.querySelector('#next-step-btn')?.addEventListener('click', () => {
    const route = state.selectedRoute;
    if (!route) return;

    if (state.currentStep < route.steps.length - 1) {
      state.currentStep++;
      goToScreen(4);
    } else {
      // Last step — go to platform
      goToScreen(5);
    }
  });

  container.querySelector('#prev-step-btn')?.addEventListener('click', () => {
    if (state.currentStep > 0) {
      state.currentStep--;
      goToScreen(4, 'backward');
    }
  });

  container.querySelector('#step-audio-btn')?.addEventListener('click', () => {
    speakCurrentStep(container);
  });
}

function attachPlatformListeners(container) {
  container.querySelector('#back-btn-5')?.addEventListener('click', () => {
    state.currentStep = state.selectedRoute ? state.selectedRoute.steps.length - 1 : 0;
    goToScreen(4, 'backward');
  });

  container.querySelector('#arrive-btn')?.addEventListener('click', () => {
    state.journey.endTime = new Date();
    goToScreen(6);
  });

  // Start countdown
  startCountdown(4, container);
}

function attachCompleteListeners(container) {
  container.querySelector('#new-journey-btn')?.addEventListener('click', () => {
    resetJourney();
    goToScreen(1);
  });

  container.querySelector('#share-route-btn')?.addEventListener('click', shareRoute);

  // Star rating
  container.querySelectorAll('.star-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const rating = parseInt(btn.dataset.rating);
      container.querySelectorAll('.star-btn').forEach((s, i) => {
        s.classList.toggle('active', i < rating);
      });
      showToast(`Thank you for your ${rating}-star rating!`);
    });

    btn.addEventListener('mouseenter', () => {
      const rating = parseInt(btn.dataset.rating);
      container.querySelectorAll('.star-btn').forEach((s, i) => {
        s.classList.toggle('active', i < rating);
      });
    });
  });
}

// ==============================
// SEARCH AUTOCOMPLETE
// ==============================

function initSearchAutocomplete(container) {
  const toInput = container.querySelector('#to-input');
  const suggestionsEl = container.querySelector('#search-suggestions');
  if (!toInput || !suggestionsEl) return;

  let debounceTimer;

  toInput.addEventListener('input', (e) => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      const query = e.target.value.trim().toLowerCase();
      if (query.length < 2) { hideSuggestions(); return; }

      const results = STATIONS.filter(station =>
        station.name.toLowerCase().includes(query) ||
        station.alternateNames?.some(alt => alt.toLowerCase().includes(query))
      ).slice(0, 6);

      if (results.length === 0) {
        suggestionsEl.innerHTML = `
          <div class="no-results">
            <i data-lucide="search-x"></i>
            <p>No stations found for "<strong>${e.target.value}</strong>"</p>
            <p class="no-results-help">Try typing the station name in English</p>
          </div>`;
        suggestionsEl.removeAttribute('hidden');
        if (typeof lucide !== 'undefined') lucide.createIcons();
        return;
      }

      renderSuggestions(results, container);
    }, 200);
  });

  toInput.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      navigateSuggestions(e.key === 'ArrowDown' ? 1 : -1, container);
    }
    if (e.key === 'Enter') selectHighlightedSuggestion(container);
    if (e.key === 'Escape') hideSuggestions(container);
  });

  // Close suggestions on click outside
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.input-group')) hideSuggestions();
  });
}

function renderSuggestions(stations, container) {
  const suggestionsEl = container.querySelector('#search-suggestions');
  if (!suggestionsEl) return;

  state.ui.suggestionIndex = -1;

  suggestionsEl.innerHTML = stations.map((station, index) => `
    <li role="option" class="suggestion-item" data-station-id="${station.id}" tabindex="-1" id="suggestion-${index}">
      <i data-lucide="${station.icon || 'map-pin'}"></i>
      <div class="suggestion-text">
        <strong>${highlightMatch(station.name, container.querySelector('#to-input').value)}</strong>
        <span>${station.lines.join(' · ')} · ${station.estimatedMinutes} min</span>
      </div>
      <span class="chip-line-badge line-${station.primaryLine.toLowerCase()}">${station.primaryLine}</span>
    </li>
  `).join('');

  suggestionsEl.removeAttribute('hidden');

  suggestionsEl.querySelectorAll('.suggestion-item').forEach(item => {
    item.addEventListener('click', () => selectStation(item.dataset.stationId, container));
  });

  if (typeof lucide !== 'undefined') lucide.createIcons();
}

function highlightMatch(text, query) {
  if (!query) return text;
  const regex = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
  return text.replace(regex, '<mark style="background:var(--color-primary-200);padding:0 2px;border-radius:2px;">$1</mark>');
}

function hideSuggestions(container) {
  const el = container.querySelector('#search-suggestions');
  if (el) el.setAttribute('hidden', '');
  state.ui.suggestionIndex = -1;
}

function navigateSuggestions(dir, container) {
  const items = container.querySelectorAll('.suggestion-item');
  if (items.length === 0) return;

  state.ui.suggestionIndex += dir;
  if (state.ui.suggestionIndex < 0) state.ui.suggestionIndex = items.length - 1;
  if (state.ui.suggestionIndex >= items.length) state.ui.suggestionIndex = 0;

  items.forEach((item, i) => {
    item.setAttribute('aria-selected', i === state.ui.suggestionIndex ? 'true' : 'false');
  });
}

function selectHighlightedSuggestion(container) {
  const items = container.querySelectorAll('.suggestion-item');
  if (state.ui.suggestionIndex >= 0 && state.ui.suggestionIndex < items.length) {
    selectStation(items[state.ui.suggestionIndex].dataset.stationId, container);
  }
}

function selectStation(stationId, container) {
  const station = STATIONS.find(s => s.id === stationId);
  if (!station) return;

  state.selectedDestination = station;
  state.journey.to = station.name;

  const toInput = container.querySelector('#to-input');
  if (toInput) toInput.value = station.name;

  hideSuggestions(container);

  const searchBtn = container.querySelector('#search-routes-btn');
  if (searchBtn) {
    searchBtn.disabled = false;
    const span = searchBtn.querySelector('span');
    if (span) span.textContent = t('findRoutes', { destination: station.name });
  }

  container.querySelectorAll('.destination-chip').forEach(chip => {
    chip.classList.toggle('selected', chip.dataset.station === stationId);
  });

  if (state.audioEnabled) {
    speak(t('destinationSelected', { destination: station.name }));
  }
}

// ==============================
// SIMULATED LOADING
// ==============================

function simulateRouteLoading(container) {
  const btn = container.querySelector('#search-routes-btn');
  if (!btn) return;
  btn.innerHTML = '<div class="spinner"></div> Finding Routes...';
  btn.disabled = true;
  setTimeout(() => goToScreen(3), 1200);
}

// ==============================
// LIVE CLOCK
// ==============================

function startClock() {
  const clockEl = document.getElementById('clock-time');
  function updateClock() {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    if (clockEl) clockEl.textContent = `${hours}:${minutes}`;
  }
  updateClock();
  setInterval(updateClock, 10000);
}

// ==============================
// COUNTDOWN TIMER
// ==============================

let countdownInterval = null;

function startCountdown(initialMinutes, container) {
  let totalSeconds = initialMinutes * 60;
  const countdownEl = container.querySelector('#countdown-number');

  if (countdownInterval) clearInterval(countdownInterval);

  countdownInterval = setInterval(() => {
    totalSeconds--;
    if (totalSeconds <= 0) {
      clearInterval(countdownInterval);
      announceTrainArriving(container);
      return;
    }
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    if (countdownEl) {
      countdownEl.textContent = totalSeconds < 60 ? `${seconds}s` : minutes;
    }
    if (totalSeconds === 60 && state.audioEnabled) {
      speak(t('oneMinuteWarning'));
    }
  }, 1000);
}

function announceTrainArriving(container) {
  const countdownEl = container.querySelector('#countdown-number');
  if (countdownEl) countdownEl.textContent = '0';
  if (state.audioEnabled) speak(t('trainArriving'));

  const platformCard = container.querySelector('.platform-hero');
  if (platformCard) {
    platformCard.classList.add('train-arriving');
    setTimeout(() => platformCard.classList.remove('train-arriving'), 2000);
  }
}

// ==============================
// AUDIO GUIDANCE (Web Speech API)
// ==============================

let speechSynth = window.speechSynthesis;

function speak(text) {
  if (!state.audioEnabled || !speechSynth) return;
  speechSynth.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = getLanguageCode(state.selectedLanguage);
  utterance.rate = 0.9;
  speechSynth.speak(utterance);
}

function getLanguageCode(lang) {
  const codes = { en: 'en-GB', hi: 'hi-IN', es: 'es-ES', fr: 'fr-FR', ja: 'ja-JP' };
  return codes[lang] || 'en-GB';
}

function speakCurrentStep(container) {
  const instruction = container.querySelector('#step-hero-instruction');
  const detail = container.querySelector('#step-hero-detail');
  if (instruction) {
    const prev = state.audioEnabled;
    state.audioEnabled = true;
    speak(`${instruction.textContent}. ${detail?.textContent || ''}`);
    state.audioEnabled = prev;
  }
}

function speakScreenAnnouncement(screen) {
  const announcements = {
    1: 'Welcome to TransitGuide. Select your language and tap Plan My Journey.',
    2: 'Search for your destination or choose from popular routes.',
    3: 'Choose from the available route options.',
    4: 'Follow the step by step navigation instructions.',
    5: 'Platform information. Your train is arriving soon.',
    6: t('journeyComplete'),
  };
  speak(announcements[screen] || '');
}

function toggleAudio() {
  state.audioEnabled = !state.audioEnabled;
  const audioBtn = document.getElementById('audio-btn');
  if (audioBtn) {
    audioBtn.setAttribute('aria-pressed', state.audioEnabled.toString());
    const icon = audioBtn.querySelector('i');
    if (icon) icon.setAttribute('data-lucide', state.audioEnabled ? 'volume-2' : 'volume-x');
    if (typeof lucide !== 'undefined') lucide.createIcons();
  }

  const toggle = document.getElementById('toggle-audio-guidance');
  if (toggle) toggle.checked = state.audioEnabled;

  if (state.audioEnabled) speak(t('audioEnabled'));
  else speechSynth?.cancel();

  persistState();
}

// ==============================
// LANGUAGE SYSTEM
// ==============================

function selectLanguage(langCode) {
  state.selectedLanguage = langCode;
  document.documentElement.lang = langCode;

  // Update all language buttons across the app
  document.querySelectorAll('.lang-btn').forEach(btn => {
    const isActive = btn.dataset.lang === langCode;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-pressed', isActive.toString());
  });

  // Re-render current screen to apply translations
  goToScreen(state.currentScreen);
  persistState();
}

// ==============================
// ACCESSIBILITY SYSTEM
// ==============================

function applyFontSize(size) {
  const sizes = { small: '14px', normal: '16px', large: '19px', xlarge: '22px' };
  document.documentElement.style.fontSize = sizes[size] || '16px';
  state.fontSize = size;

  document.querySelectorAll('.font-size-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.size === size);
    btn.setAttribute('aria-pressed', btn.dataset.size === size ? 'true' : 'false');
  });
  persistState();
}

function toggleHighContrast(enabled) {
  state.highContrast = enabled;
  document.body.classList.toggle('high-contrast', enabled);
  persistState();
}

function toggleReducedMotion(enabled) {
  state.reducedMotion = enabled;
  document.body.classList.toggle('reduced-motion', enabled);
  persistState();
}

function toggleLargeTouchTargets(enabled) {
  state.largeTouchTargets = enabled;
  document.body.classList.toggle('large-targets', enabled);
  persistState();
}

function openAccessibilityPanel() {
  const panel = document.getElementById('accessibility-panel');
  const backdrop = document.getElementById('overlay-backdrop');
  if (panel) panel.setAttribute('aria-hidden', 'false');
  if (backdrop) backdrop.classList.add('visible');
  state.ui.accessibilityPanelOpen = true;

  // Render language buttons inside panel
  const langContainer = document.getElementById('panel-language-select');
  if (langContainer) {
    langContainer.innerHTML = renderLanguageButtons();
    langContainer.querySelectorAll('.lang-btn').forEach(btn => {
      btn.addEventListener('click', () => selectLanguage(btn.dataset.lang));
    });
  }
}

function closeAllPanels() {
  const accPanel = document.getElementById('accessibility-panel');
  const backdrop = document.getElementById('overlay-backdrop');
  if (accPanel) accPanel.setAttribute('aria-hidden', 'true');
  if (backdrop) backdrop.classList.remove('visible');
  state.ui.accessibilityPanelOpen = false;
}

// ==============================
// PERSISTENCE
// ==============================

const STORAGE_KEY = 'sptgs_state';

function persistState() {
  const toSave = {
    selectedLanguage: state.selectedLanguage,
    audioEnabled: state.audioEnabled,
    highContrast: state.highContrast,
    reducedMotion: state.reducedMotion,
    largeTouchTargets: state.largeTouchTargets,
    fontSize: state.fontSize,
    recentJourneys: state.recentJourneys || [],
  };
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(toSave)); } catch (e) {}
}

function loadPersistedState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return;
    const parsed = JSON.parse(saved);
    state.selectedLanguage = parsed.selectedLanguage || 'en';
    state.audioEnabled = parsed.audioEnabled || false;
    state.highContrast = parsed.highContrast || false;
    state.reducedMotion = parsed.reducedMotion || false;
    state.largeTouchTargets = parsed.largeTouchTargets || false;
    state.fontSize = parsed.fontSize || 'normal';
    state.recentJourneys = parsed.recentJourneys || [];

    applyFontSize(state.fontSize);
    if (state.highContrast) toggleHighContrast(true);
    if (state.reducedMotion) toggleReducedMotion(true);
    if (state.largeTouchTargets) toggleLargeTouchTargets(true);
  } catch (e) {}
}

// ==============================
// UTILITY
// ==============================

function resetJourney() {
  state.selectedDestination = null;
  state.selectedRoute = null;
  state.currentStep = 0;
  state.totalSteps = 0;
  state.journey = { from: 'Central Station', to: null, route: null, steps: [], startTime: null, endTime: null };
  if (countdownInterval) clearInterval(countdownInterval);
}

function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('visible');
  setTimeout(() => toast.classList.remove('visible'), 3000);
}

async function shareRoute() {
  const shareData = {
    title: 'My Transit Route — TransitGuide',
    text: `From ${state.journey.from} to ${state.journey.to} — ${state.selectedRoute?.durationMin} min via TransitGuide`,
    url: window.location.href,
  };

  if (navigator.share) {
    try { await navigator.share(shareData); } catch (err) {}
  } else {
    try {
      await navigator.clipboard.writeText(shareData.text);
      showToast('Route copied to clipboard!');
    } catch (e) {
      showToast('Could not share route');
    }
  }
}

function updateProgressNav() {
  const nav = document.getElementById('progress-nav');
  if (!nav) return;

  const steps = [
    { screen: 1, label: 'Home' },
    { screen: 2, label: 'Search' },
    { screen: 3, label: 'Routes' },
    { screen: 4, label: 'Navigate' },
    { screen: 5, label: 'Platform' },
    { screen: 6, label: 'Done' },
  ];

  nav.innerHTML = steps.map((step, i) => `
    <div class="progress-step" aria-hidden="true">
      <div class="progress-dot ${
        step.screen < state.currentScreen ? 'completed' :
        step.screen === state.currentScreen ? 'active' : ''
      }" title="${step.label}"></div>
      ${i < steps.length - 1 ? '<div class="progress-connector"></div>' : ''}
    </div>
  `).join('');
}

// ==============================
// KIOSK MODE: Auto-reset
// ==============================
let inactivityTimer = null;

function resetInactivityTimer() {
  clearTimeout(inactivityTimer);
  inactivityTimer = setTimeout(() => {
    resetJourney();
    goToScreen(1);
  }, 3 * 60 * 1000);
}

// ==============================
// INITIALIZATION
// ==============================

document.addEventListener('DOMContentLoaded', () => {
  // 1. Load persisted settings
  loadPersistedState();

  // 2. Start clock
  startClock();

  // 3. Render initial screen
  const container = document.getElementById('screen-container');
  container.innerHTML = renderWelcomeScreen();
  const firstScreen = container.querySelector('.screen');
  if (firstScreen) firstScreen.classList.add('active');

  // 4. Initialize Lucide icons
  if (typeof lucide !== 'undefined') lucide.createIcons();

  // 5. Attach global listeners
  attachGlobalListeners();

  // 6. Attach screen-specific listeners
  attachScreenListeners(1);

  // 7. Initialize progress nav
  updateProgressNav();

  // 8. Start inactivity timer
  resetInactivityTimer();

  // 9. Check for prefers-reduced-motion
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    toggleReducedMotion(true);
    const toggle = document.getElementById('toggle-motion');
    if (toggle) toggle.checked = true;
  }

  console.log('🚇 TransitGuide SPTGS initialized successfully');
});

function attachGlobalListeners() {
  // Accessibility button
  document.getElementById('accessibility-btn')?.addEventListener('click', openAccessibilityPanel);

  // Language button (opens accessibility panel to language section)
  document.getElementById('language-btn')?.addEventListener('click', openAccessibilityPanel);

  // Audio toggle
  document.getElementById('audio-btn')?.addEventListener('click', toggleAudio);

  // Overlay backdrop click
  document.getElementById('overlay-backdrop')?.addEventListener('click', closeAllPanels);

  // Close accessibility panel button
  document.getElementById('close-accessibility-panel')?.addEventListener('click', closeAllPanels);

  // Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAllPanels();
  });

  // Accessibility panel toggles
  document.getElementById('toggle-contrast')?.addEventListener('change', (e) => {
    toggleHighContrast(e.target.checked);
  });
  document.getElementById('toggle-motion')?.addEventListener('change', (e) => {
    toggleReducedMotion(e.target.checked);
  });
  document.getElementById('toggle-audio-guidance')?.addEventListener('change', (e) => {
    state.audioEnabled = e.target.checked;
    const audioBtn = document.getElementById('audio-btn');
    if (audioBtn) audioBtn.setAttribute('aria-pressed', state.audioEnabled.toString());
    if (state.audioEnabled) speak(t('audioEnabled'));
    persistState();
  });
  document.getElementById('toggle-large-targets')?.addEventListener('change', (e) => {
    toggleLargeTouchTargets(e.target.checked);
  });

  // Font size buttons
  document.querySelectorAll('.font-size-btn').forEach(btn => {
    btn.addEventListener('click', () => applyFontSize(btn.dataset.size));
  });

  // Inactivity reset
  ['click', 'touchstart', 'keydown'].forEach(event => {
    document.addEventListener(event, resetInactivityTimer);
  });

  // Kiosk lockdown (optional)
  // document.addEventListener('contextmenu', e => e.preventDefault());
}
