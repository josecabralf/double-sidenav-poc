function setupAppLayout() {
  const navBar = document.querySelector('.l-navigation');

  const headerToggle = document.querySelector('.js-menu-button');
  const sideToggle = document.querySelector('.js-menu-pin');
  const sideClose = document.querySelector('.js-menu-close');
  const toggleTooltip = document.getElementById('toggle-tooltip');

  // const logout = document.querySelector('.js-logout');
  // const logoutTooltip = document.getElementById('logout-tooltip');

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
    document.activeElement.blur();
  };

  // Close menu handler - closes active panels before closing the menu
  const handleCloseMenu = () => {
    // Close any active slide panels
    document.querySelectorAll('.js-slide-panel.is-active').forEach((panel) => {
      panel.classList.remove('is-active');
      // Reset aria-expanded states
      const nestedList = panel.querySelector('.p-side-navigation__list');
      nestedList?.setAttribute('aria-expanded', 'false');
      const item = panel.closest('.p-side-navigation__item');
      const toggleButton = item?.querySelector('.p-side-navigation__toggle-button');
      toggleButton?.setAttribute('aria-expanded', 'false');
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

  // const shouldShowFooterTooltip = () =>
  //   navBar?.classList.contains('is-collapsed') && !navBar.classList.contains('is-pinned');

  // setupTooltip({
  //   trigger: logout,
  //   tooltip: logoutTooltip,
  //   shouldShow: shouldShowFooterTooltip
  // });
}

// Initialize when DOM is ready
document.readyState === 'loading'
  ? document.addEventListener('DOMContentLoaded', setupAppLayout)
  : setupAppLayout();
