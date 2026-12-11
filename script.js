document.addEventListener('DOMContentLoaded', () => {
  const toastEl = document.getElementById('toastMsg');
  let toastTimer = null;

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('show');
    }, 2800);
  }

  /* =========================================
     1. TOP BAR DROPDOWNS (Currency & Language)
     ========================================= */
  const currencyDropdown = document.getElementById('currencyDropdown');
  const langDropdown = document.getElementById('langDropdown');
  const selectedCurrency = document.getElementById('selectedCurrency');
  const selectedLang = document.getElementById('selectedLang');
  const heroPrice = document.getElementById('heroPrice');

  const currencyPrices = {
    'US Dollar $': '$5.52',
    'Euro €': '€5.09',
    'British Pound £': '£4.35',
    'Armenian Dram ֏': '֏2,140'
  };

  function setupTopDropdown(dropdownEl, onSelect) {
    const btn = dropdownEl.querySelector('.top-dropdown-btn');
    const items = dropdownEl.querySelectorAll('.top-dropdown-menu button');

    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = dropdownEl.classList.contains('open');
      closeAllDropdowns();
      if (!isOpen) {
        dropdownEl.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });

    items.forEach((item) => {
      item.addEventListener('click', () => {
        const val = item.getAttribute('data-value');
        onSelect(val);
        dropdownEl.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  setupTopDropdown(currencyDropdown, (val) => {
    selectedCurrency.textContent = val;
    heroPrice.textContent = currencyPrices[val] || '$5.52';
    showToast(`Currency switched to ${val}`);
  });

  setupTopDropdown(langDropdown, (val) => {
    selectedLang.textContent = val;
    showToast(`Language switched to ${val}`);
  });

  /* =========================================
     2. MAIN NAVIGATION DROPDOWNS
     ========================================= */
  const navItems = document.querySelectorAll('.nav-item.has-dropdown');

  navItems.forEach((item) => {
    const btn = item.querySelector('.nav-link-btn');
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = item.classList.contains('open');
      closeAllDropdowns();
      if (!isOpen) {
        item.classList.add('open');
      }
    });
  });

  document.querySelectorAll('.dropdown-panel a, .mobile-drawer-links a').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const actionName = link.getAttribute('data-action') || link.textContent.trim();
      closeAllDropdowns();
      mobileDrawer.classList.remove('open');
      showToast(`Navigated to: ${actionName}`);
    });
  });

  function closeAllDropdowns() {
    navItems.forEach((item) => item.classList.remove('open'));
    document.querySelectorAll('.top-dropdown').forEach((d) => {
      d.classList.remove('open');
      const b = d.querySelector('.top-dropdown-btn');
      if (b) b.setAttribute('aria-expanded', 'false');
    });
  }

  document.addEventListener('click', () => {
    closeAllDropdowns();
  });

  /* =========================================
     3. MOBILE HAMBURGER MENU
     ========================================= */
  const mobileMenuToggle = document.getElementById('mobileMenuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');

  mobileMenuToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    const open = mobileDrawer.classList.toggle('open');
    mobileMenuToggle.setAttribute('aria-expanded', String(open));
  });

  /* =========================================
     4. INTERACTIVE BENTO CARDS
     ========================================= */
  // Live CPU Load Simulator
  const serverLoadCard = document.getElementById('serverLoadCard');
  const cpuPercent = document.getElementById('cpuPercent');
  const cpuLinePath = document.getElementById('cpuLinePath');
  const cpuAreaPath = document.getElementById('cpuAreaPath');

  const cpuStates = [
    {
      pct: '12%',
      line: 'M0 68 C25 68, 45 66, 65 55 C85 44, 90 25, 112 28 C132 31, 140 33, 152 20 C163 9, 173 25, 188 22 C202 19, 212 10, 220 4'
    },
    {
      pct: '9%',
      line: 'M0 66 C30 64, 52 58, 75 50 C98 42, 118 46, 138 35 C158 24, 178 29, 198 18 C208 13, 215 10, 220 8'
    },
    {
      pct: '15%',
      line: 'M0 64 C22 60, 48 48, 70 42 C92 36, 108 18, 130 24 C150 30, 165 14, 185 16 C200 18, 212 8, 220 3'
    }
  ];
  let cpuIndex = 0;

  serverLoadCard.addEventListener('click', () => {
    cpuIndex = (cpuIndex + 1) % cpuStates.length;
    const state = cpuStates[cpuIndex];
    cpuPercent.textContent = state.pct;
    cpuLinePath.setAttribute('d', state.line);
    cpuAreaPath.setAttribute('d', `${state.line} L220 75 L0 75 Z`);
    showToast(`Live server telemetry updated: ${state.pct} avg CPU`);
  });

  // One-Click App Stack Selector
  const appButtons = document.querySelectorAll('.app-icon-circle');
  appButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      appButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const appName = btn.getAttribute('data-app');
      showToast(`Selected 1-Click Stack: ${appName}`);
    });
  });

  /* =========================================
     5. WORKING BUTTONS & MODAL SYSTEM
     ========================================= */
  const modal = document.getElementById('actionModal');
  const modalClose = document.getElementById('modalClose');
  const modalBadge = document.getElementById('modalBadge');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const modalBody = document.getElementById('modalBody');

  function openModal({ badge, title, desc, html }) {
    modalBadge.textContent = badge;
    modalTitle.textContent = title;
    modalDesc.textContent = desc;
    modalBody.innerHTML = html;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
  }

  function closeModal() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
  }

  modalClose.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal();
      closeAllDropdowns();
    }
  });

  // View VPS Plans Button
  document.getElementById('viewPlansBtn').addEventListener('click', () => {
    openModal({
      badge: '40% OFF Flash Sale',
      title: 'Select Your NVMe VPS Plan',
      desc: 'Instant deployment with dedicated AMD vCPU 4.2 GHz & free DDoS protection.',
      html: `
        <div class="plan-option">
          <div>
            <strong>VPS Basic — $5.52/mo</strong>
            <span>1 vCPU • 1 GB DDR5 RAM • 30 GB NVMe</span>
          </div>
          <button type="button" class="plan-select-btn" onclick="alert('VPS Basic added to cart!')">Deploy</button>
        </div>
        <div class="plan-option">
          <div>
            <strong>VPS Business — $9.50/mo</strong>
            <span>2 vCPU • 2 GB DDR5 RAM • 60 GB NVMe</span>
          </div>
          <button type="button" class="plan-select-btn" onclick="alert('VPS Business added to cart!')">Deploy</button>
        </div>
        <div class="plan-option">
          <div>
            <strong>VPS Pro — $16.90/mo</strong>
            <span>4 vCPU • 4 GB DDR5 RAM • 100 GB NVMe</span>
          </div>
          <button type="button" class="plan-select-btn" onclick="alert('VPS Pro added to cart!')">Deploy</button>
        </div>
      `
    });
  });

  // Get Started Risk-Free Button
  document.getElementById('riskFreeBtn').addEventListener('click', () => {
    openModal({
      badge: '30-Day Money-Back Guarantee',
      title: 'Start Risk-Free Today',
      desc: 'Try Ultahost VPS for 30 days with full refund protection and free migration.',
      html: `
        <input type="email" class="modal-input" placeholder="Enter your work email..." />
        <button type="button" class="btn-primary" style="width:100%" onclick="document.getElementById('modalClose').click()">
          Claim 40% Discount &amp; Start
        </button>
      `
    });
  });

  // Client Area Button
  document.getElementById('clientAreaBtn').addEventListener('click', () => {
    openModal({
      badge: 'Customer Portal',
      title: 'Sign in to Client Area',
      desc: 'Manage your VPS instances, snapshots, domains, and billing.',
      html: `
        <input type="email" class="modal-input" placeholder="Email address" />
        <input type="password" class="modal-input" placeholder="Password" />
        <button type="button" class="btn-primary" style="width:100%" onclick="document.getElementById('modalClose').click()">
          Log In
        </button>
      `
    });
  });

  // UltaAI Button
  document.getElementById('ultaAiBtn').addEventListener('click', () => {
    openModal({
      badge: 'UltaAI Server Advisor',
      title: 'AI Infrastructure Assistant',
      desc: 'Describe your project traffic and stack to get an instant VPS sizing recommendation.',
      html: `
        <input type="text" class="modal-input" placeholder="e.g. Node.js API + PostgreSQL with 50k daily users" />
        <button type="button" class="btn-primary" style="width:100%" onclick="document.getElementById('modalClose').click()">
          Recommend Best VPS
        </button>
      `
    });
  });

  // Contact Us & Knowledge Base links
  document.querySelectorAll('[data-modal]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      const type = el.getAttribute('data-modal');
      if (type === 'contact') {
        openModal({
          badge: '24/7 Live Support',
          title: 'Contact Ultahost Team',
          desc: 'Average response time under 3 minutes via live chat or ticket.',
          html: `
            <input type="text" class="modal-input" placeholder="How can our engineers help you?" />
            <button type="button" class="btn-primary" style="width:100%" onclick="document.getElementById('modalClose').click()">
              Start Live Chat
            </button>
          `
        });
      } else {
        openModal({
          badge: 'Documentation',
          title: 'Knowledge Base',
          desc: 'Search tutorials for SSH setup, NVMe optimization, and server security.',
          html: `
            <input type="text" class="modal-input" placeholder="Search guides (e.g. Install Docker on Ubuntu)..." />
          `
        });
      }
    });
  });
});