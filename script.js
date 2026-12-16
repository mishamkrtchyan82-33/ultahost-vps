document.addEventListener('DOMContentLoaded', () => {
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const navLinks = document.getElementById('navLinks');

  if (hamburgerBtn && navLinks) {
    hamburgerBtn.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
      });
    });
  }

  const simulateBurstBtn = document.getElementById('simulateBurstBtn');
  const cpuMetric = document.getElementById('cpuMetric');
  const cpuBar = document.getElementById('cpuBar');

  if (simulateBurstBtn && cpuMetric && cpuBar) {
    simulateBurstBtn.addEventListener('click', () => {
      const burstLoad = Math.floor(Math.random() * 34) + 38;
      cpuMetric.textContent = ${burstLoad}%;
      cpuBar.style.width = ${burstLoad}%;

      setTimeout(() => {
        const calmLoad = Math.floor(Math.random() * 8) + 12;
        cpuMetric.textContent = ${calmLoad}%;
        cpuBar.style.width = ${calmLoad}%;
      }, 2400);
    });
  }

  document.querySelectorAll('.faq-question').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      if (!item) return;
      item.classList.toggle('open');
      const sign = btn.querySelector('.faq-sign');
      if (sign) {
        sign.textContent = item.classList.contains('open') ? '−' : '+';
      }
    });
  });

  const actionModal = document.getElementById('actionModal');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const modalTitle = document.getElementById('modalTitle');
  const modalSubtitle = document.getElementById('modalSubtitle');
  const modalForm = document.getElementById('modalForm');
  const modalSuccess = document.getElementById('modalSuccess');
  const selectedPlanInput = document.getElementById('selectedPlanInput');

  function openModal(title, subtitle, planName = 'VPS Pro ($12.90/mo)') {
    if (!actionModal) return;
    if (modalTitle) modalTitle.textContent = title;
    if (modalSubtitle) modalSubtitle.textContent = subtitle;
    if (selectedPlanInput) selectedPlanInput.value = planName;
    if (modalForm) {
      modalForm.hidden = false;
      modalForm.reset();
      if (selectedPlanInput) selectedPlanInput.value = planName;
    }
    if (modalSuccess) modalSuccess.hidden = true;
    actionModal.classList.add('open');
    actionModal.setAttribute('aria-hidden', 'false');
  }

  function closeModal() {
    if (!actionModal) return;
    actionModal.classList.remove('open');
    actionModal.setAttribute('aria-hidden', 'true');
  }

  document.getElementById('getStartedNavBtn')?.addEventListener('click', () => {
    openModal('Get Started with Ultahost', 'Enter your email and we will send your instant VPS setup link.');
  });

  document.getElementById('heroGetStartedBtn')?.addEventListener('click', () => {
    openModal('Start Your VPS Instance', 'Claim your 40% flash sale discount and deploy in seconds.', 'VPS Basic ($5.52/mo)');
  });

  document.getElementById('claimOfferBtn')?.addEventListener('click', () => {
    openModal('Claim 40% Flash Sale Offer', 'Lock in promotional VPS pricing today.');
  });

  document.getElementById('contactBtn')?.addEventListener('click', () => {
    openModal('Contact Ultahost Engineering', 'Send your email and our team will help size your VPS workload.');
  });

  document.getElementById('bannerDeployBtn')?.addEventListener('click', () => {
    openModal('Deploy VPS Now', 'Select your plan and receive instant provisioning details.');
  });

  document.querySelectorAll('.select-plan-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const plan = btn.getAttribute('data-plan') || 'VPS Pro ($12.90/mo)';
      openModal(Configure ${plan}, 'Enter your email to continue with this VPS configuration.', plan);
    });
  });

  modalCloseBtn?.addEventListener('click', closeModal);
  actionModal?.addEventListener('click', (e) => {
    if (e.target === actionModal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  modalForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    modalForm.hidden = true;
    if (modalSuccess) modalSuccess.hidden = false;
  });

  const yearSpan = document.getElementById('yearSpan');
  if (yearSpan) {
    yearSpan.textContent = String(new Date().getFullYear());
  }
});
