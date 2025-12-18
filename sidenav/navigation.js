// Navigation component template
const navigationHTML = `
  <!-- Top Navigation Bar -->
  <div class="l-navigation-bar p-navigation">
    <div class="p-navigation__banner">
      <div class="p-navigation__tagged-logo">
        <a class="p-navigation__link" href="/" aria-label="Canonical 360 - Home">
          <div class="p-navigation__logo-tag">
            <img class="p-navigation__logo-icon" src="https://assets.ubuntu.com/v1/82818827-CoF_white.svg" alt="Canonical logo" width="95">
          </div>
          <span class="p-navigation__logo-title is-fading-when-collapsed">360 Review</span>
        </a>
      </div>
      <ul class="p-navigation__items">
        <li class="p-navigation__item">
            <button class="js-menu-button p-navigation__link">Menu</button>
        </li>
      </ul>
    </div>
  </div>

  <!-- Side Navigation -->
  <header class="l-navigation l-side-navigation is-collapsed">
    <div class="l-navigation__drawer l-side-navigation__drawer">
      <div class="p-panel">
        <div class="p-panel__header is-sticky">
          <div class="p-navigation__tagged-logo">
            <a class="p-navigation__link" href="/" aria-label="Canonical 360 - Home">
              <div class="p-navigation__logo-tag">
                <img class="p-navigation__logo-icon" src="https://assets.ubuntu.com/v1/82818827-CoF_white.svg" alt="Canonical logo" width="95">
              </div>
              <span class="p-navigation__logo-title is-fading-when-collapsed">360 Review</span>
            </a>
          </div>
          <div class="p-side-navigation__controls">
            <button class="p-button--base has-icon u-no-margin js-menu-pin u-rotate-180" aria-label="Collapse navigation" aria-describedby="toggle-tooltip">
              <i class="p-icon--toggle-side-nav"></i>
            </button>
            <button class="p-button--base u-no-margin u-hide--medium js-menu-close" aria-label="Close menu">Close Menu</button>
          </div>
        </div>

        <div class="p-panel__content">
          <div class="p-side-navigation--icons" id="drawer-icons">
            <nav id="main-nav" aria-label="Main navigation">
              <div class="navigation-group" role="group" aria-labelledby="nav-heading-360">
                <ul class="p-side-navigation__list">
                  <li class="p-side-navigation__item" role="menuitem" data-page="notes">
                      <a class="p-side-navigation__link" href="/pages/notes.html">
                        <i class="p-icon--file p-side-navigation__icon"></i>
                        <span class="p-side-navigation__label">Your notes</span>
                      </a>
                  </li>
                  <li class="p-side-navigation__item" role="menuitem" data-page="review">
                      <a class="p-side-navigation__link" href="/pages/review.html">
                        <i class="p-icon--spinner p-side-navigation__icon"></i>
                        <span class="p-side-navigation__label">360 review</span>
                      </a>
                  </li>
                  <li class="p-side-navigation__item" role="menuitem" data-page="results,commentary,analysis">
                    <i class="p-icon--plans p-side-navigation__icon"></i>
                    <button class="p-side-navigation__toggle-button" aria-expanded="false">Your results</button>
                    <div class="js-slide-panel">
                      <ul class="p-side-navigation__list" aria-expanded="false">
                        <li class="p-side-navigation__item collapsible-back-button">
                          <i class="p-icon--chevron-left p-side-navigation__icon"></i>
                          <button class="p-side-navigation__link js-back-button" aria-label="Back">Back</button>
                        </li>
                        <li class="p-side-navigation__item" data-page="results">
                          <a class="p-side-navigation__link" href="/pages/results.html">
                            Results
                          </a>
                        </li>
                        <li class="p-side-navigation__item" data-page="commentary">
                          <a class="p-side-navigation__link" href="/pages/commentary.html">
                            Feedback
                          </a>
                        </li>
                        <li class="p-side-navigation__item" data-page="analysis">
                          <a class="p-side-navigation__link" href="/pages/analysis.html">
                            Analysis
                          </a>
                        </li>
                      </ul>
                    </div>
                  </li>
                  <li class="p-side-navigation__item" role="menuitem" data-page="team-dashboard,individual-results">
                    <i class="p-icon--user-group p-side-navigation__icon"></i>
                    <button class="p-side-navigation__toggle-button" aria-expanded="false">Your team</button>
                    <div class="js-slide-panel">
                      <ul class="p-side-navigation__list" aria-expanded="false">
                        <li class="p-side-navigation__item collapsible-back-button">
                          <i class="p-icon--chevron-left p-side-navigation__icon"></i>
                          <button class="p-side-navigation__link js-back-button" aria-label="Back">Back</button>
                        </li>
                        <li class="p-side-navigation__item" data-page="team-dashboard">
                          <a class="p-side-navigation__link" href="/pages/team-dashboard.html">
                            Team dashboard
                          </a>
                        </li>
                        <li class="p-side-navigation__item" data-page="individual-results">
                          <a class="p-side-navigation__link" href="/pages/individual-results.html">
                            Individual results
                          </a>
                        </li>
                      </ul>
                    </div>
                  </li>
                </ul>
              </div>
            </nav>
          </div>
        </div>

        <div class="p-panel__footer is-sticky">
          <div class="footer__content">
            <div class="footer__row">
              <img src="https://www.gravatar.com/avatar/00000000000000000000000000000000?d=mp&f=y" alt="User Name" class="footer__user-image">
              <span class="footer__user-name is-fading-when-collapsed">John Doe</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </header>
`;

// LocalStorage utilities for sidenav state
const SidenavStorage = {
  STORAGE_KEY: 'sidenav-state',
  
  getState() {
    try {
      const stored = localStorage.getItem(this.STORAGE_KEY);
      return stored ? JSON.parse(stored) : { isCollapsed: true, expandedItems: [] };
    } catch (e) {
      console.error('Error reading sidenav state from localStorage:', e);
      return { isCollapsed: true, expandedItems: [] };
    }
  },
  
  saveState(isCollapsed, expandedItems) {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify({ isCollapsed, expandedItems }));
    } catch (e) {
      console.error('Error saving sidenav state to localStorage:', e);
    }
  },
  
  addExpandedItem(itemSelector) {
    const state = this.getState();
    if (!state.expandedItems.includes(itemSelector)) {
      state.expandedItems.push(itemSelector);
      this.saveState(state.isCollapsed, state.expandedItems);
    }
  },
  
  removeExpandedItem(itemSelector) {
    const state = this.getState();
    state.expandedItems = state.expandedItems.filter(item => item !== itemSelector);
    this.saveState(state.isCollapsed, state.expandedItems);
  },
  
  setCollapsed(isCollapsed) {
    const state = this.getState();
    this.saveState(isCollapsed, state.expandedItems);
  }
};

function setupAppLayout() {
  const navBar = document.querySelector('.l-navigation');

  const headerToggle = document.querySelector('.js-menu-button');
  const sideToggle = document.querySelector('.js-menu-pin');
  const sideClose = document.querySelector('.js-menu-close');
  const toggleTooltip = document.getElementById('toggle-tooltip');

  // Restore collapsed/expanded state from localStorage
  const savedState = SidenavStorage.getState();
  if (savedState.isCollapsed) {
    navBar.classList.add('is-collapsed');
    navBar.classList.add('is-pinned');
    sideToggle.classList.add('u-rotate-180');
  } else {
    navBar.classList.remove('is-collapsed');
    navBar.classList.remove('is-pinned');
    sideToggle.classList.remove('u-rotate-180');
  }

  // Restore expanded accordion items
  savedState.expandedItems.forEach(itemSelector => {
    const item = document.querySelector(itemSelector);
    if (item) {
      const toggleButton = item.querySelector('.p-side-navigation__toggle-button');
      const slidePanel = item.querySelector('.js-slide-panel');
      const nestedList = slidePanel?.querySelector('.p-side-navigation__list');
      
      if (toggleButton && slidePanel && nestedList) {
        toggleButton.setAttribute('aria-expanded', 'true');
        slidePanel.classList.add('is-active');
        nestedList.setAttribute('aria-expanded', 'true');
      }
    }
  });

  // Highlight active navigation item based on current page
  const currentPage = document.body.getAttribute('data-page');
  if (currentPage) {
    // Find all navigation items
    document.querySelectorAll('.p-side-navigation__item[data-page]').forEach(item => {
      const pages = item.getAttribute('data-page').split(',');
      const link = item.querySelector('a.p-side-navigation__link');
      const toggleButton = item.querySelector('.p-side-navigation__toggle-button');
      
      // Check if this is a direct match (for links) or parent match (for expandable menus)
      const isDirectMatch = link && pages.length === 1 && pages.includes(currentPage);
      const isParentMatch = toggleButton && pages.includes(currentPage);
      
      if (isDirectMatch) {
        // Highlight the direct link
        link.setAttribute('aria-current', 'page');
      }
      
      if (isParentMatch) {
        // If this is a parent item with nested menu, expand it but don't highlight the parent
        const slidePanel = item.querySelector('.js-slide-panel');
        toggleButton.setAttribute('aria-expanded', 'true');
        slidePanel?.classList.add('is-active');
        const nestedList = slidePanel?.querySelector('.p-side-navigation__list');
        nestedList?.setAttribute('aria-expanded', 'true');
      }
    });
  }

  // Accordion management
  const handleAccordionToggle = (event) => {
    const button = event.currentTarget;
    const item = button.closest('.p-side-navigation__item');
    const nestedList = item?.querySelector('.p-side-navigation__list');
    const slidePanel = item?.querySelector('.js-slide-panel');

    if (!nestedList) return;

    const isExpanded = button.getAttribute('aria-expanded') === 'true';
    button.setAttribute('aria-expanded', !isExpanded);
    nestedList.setAttribute('aria-expanded', !isExpanded);
    slidePanel?.classList.toggle('is-active');

    // Save expanded state to localStorage
    const itemSelector = `.p-side-navigation__item[data-page="${item.getAttribute('data-page')}"]`;
    if (!isExpanded) {
      SidenavStorage.addExpandedItem(itemSelector);
    } else {
      SidenavStorage.removeExpandedItem(itemSelector);
    }

    // Focus first link when expanding via keyboard (larger screens)
    if (!isExpanded && event.type === 'keydown')
      setTimeout(() => nestedList.querySelector('a')?.focus(), 0);
  };

  // Back button handler
  const handleBackButton = (event) => {
    event.preventDefault();
    const slidePanel = event.currentTarget.closest('.js-slide-panel');
    slidePanel?.classList.remove('is-active');

    // Reset aria-expanded states
    const nestedList = slidePanel?.querySelector('.p-side-navigation__list');
    nestedList?.setAttribute('aria-expanded', 'false');

    const item = slidePanel?.closest('.p-side-navigation__item');
    const toggleButton = item?.querySelector('.p-side-navigation__toggle-button');
    toggleButton?.setAttribute('aria-expanded', 'false');

    // Save collapsed state to localStorage
    if (item) {
      const itemSelector = `.p-side-navigation__item[data-page="${item.getAttribute('data-page')}"]`;
      SidenavStorage.removeExpandedItem(itemSelector);
    }

    if (toggleButton)
      setTimeout(() => toggleButton.focus(), 165); // Match transition duration
  };

  // Setup all accordion buttons
  document.querySelectorAll('.p-side-navigation__toggle-button').forEach((button) => {
    button.addEventListener('click', handleAccordionToggle);
    button.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleAccordionToggle(e);
      }
    });
  });

  // Setup all back buttons in slide panels
  document.querySelectorAll('.js-back-button').forEach((button) => {
    button.addEventListener('click', handleBackButton);
    button.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleBackButton(e);
      }
    });
  });

  // Navigation toggle
  const toggleNavBar = () => {
    navBar.classList.toggle('is-collapsed');
    navBar.classList.toggle('is-pinned');
    sideToggle.classList.toggle('u-rotate-180');

    const isCollapsed = navBar.classList.contains('is-collapsed');
    sideToggle.setAttribute('aria-label', isCollapsed ? 'Expand navigation' : 'Collapse navigation');
    
    // Save collapsed state to localStorage
    const state = SidenavStorage.getState();
    SidenavStorage.setCollapsed(isCollapsed);
    
    document.activeElement.blur();
  };

  // Close menu handler - closes active panels before closing the menu
  const handleCloseMenu = () => {
    // Close any active slide panels that aren't the current page
    document.querySelectorAll('.js-slide-panel.is-active').forEach((panel) => {
      const item = panel.closest('.p-side-navigation__item');
      const pages = item.getAttribute('data-page')?.split(',') || [];
      
      // Don't close if this panel contains the current page
      if (!pages.includes(currentPage)) {
        panel.classList.remove('is-active');
        const nestedList = panel.querySelector('.p-side-navigation__list');
        nestedList?.setAttribute('aria-expanded', 'false');
        const toggleButton = item?.querySelector('.p-side-navigation__toggle-button');
        toggleButton?.setAttribute('aria-expanded', 'false');
      }
    });

    // Then toggle the navigation
    toggleNavBar();
  };

  [headerToggle, sideToggle].forEach(el => el?.addEventListener('click', toggleNavBar));
  sideClose?.addEventListener('click', handleCloseMenu);
  document.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.key === 'e') {
      e.preventDefault();
      toggleNavBar();
    }
  });

  // Tooltip setup
  const setupTooltip = ({ trigger, tooltip, messageFn, delay = 800, shouldShow = () => true }) => {
    if (!trigger?.offsetParent || !tooltip) return; // Skip if trigger is hidden

    let timeout;
    const show = () => {
      if (shouldShow && !shouldShow()) return;
      timeout = setTimeout(() => {
        if (messageFn) {
          const msgEl = tooltip.querySelector('.p-tooltip__message');
          if (msgEl) msgEl.textContent = messageFn();
        }
        const { right, top, height } = trigger.getBoundingClientRect();
        tooltip.style.left = right + 'px';
        tooltip.style.top = top + height / 2 + 'px';
        tooltip.classList.remove('u-hide');
      }, delay);
    };

    const hide = () => {
      clearTimeout(timeout);
      tooltip.classList.add('u-hide');
      // Ensure no lingering tooltip by blurring the trigger after delay
      timeout = setTimeout(() => document.activeElement.blur(), delay);
    };

    ['mouseenter', 'focus'].forEach(e => trigger.addEventListener(e, show));
    ['click', 'mouseleave', 'blur'].forEach(e => trigger.addEventListener(e, hide));
  };

  // Setup tooltips
  setupTooltip({
    trigger: sideToggle,
    tooltip: toggleTooltip,
    messageFn: () => navBar?.classList.contains('is-collapsed') ? 'Expand (Ctrl + E)' : 'Collapse (Ctrl + E)',
    delay: 1000
  });
}

// Initialize navigation
function init() {
  // Insert navigation HTML
  const container = document.getElementById('navigation-container');
  if (container) {
    container.innerHTML = navigationHTML;
    setupAppLayout();
  }
}

// Initialize when DOM is ready
document.readyState === 'loading'
  ? document.addEventListener('DOMContentLoaded', init)
  : init();
