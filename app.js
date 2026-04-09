/* ==============================
   WORKERS' COMP CLAIM CENTER
   app.js
============================== */

// ── Mobile Nav Toggle ──────────────────────────────
const hamburger = document.getElementById('hamburger');
const mobileNav = document.getElementById('mobileNav');

if (hamburger && mobileNav) {
  hamburger.addEventListener('click', () => {
    const isOpen = mobileNav.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', isOpen);
    mobileNav.setAttribute('aria-hidden', !isOpen);
  });

  // Close on nav link click
  mobileNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mobileNav.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      mobileNav.setAttribute('aria-hidden', 'true');
    });
  });
}

// ── Header Scroll Shadow ───────────────────────────
const header = document.getElementById('header');
if (header) {
  window.addEventListener('scroll', () => {
    header.style.boxShadow = window.scrollY > 20
      ? '0 4px 24px rgba(0,0,0,0.3)'
      : '0 2px 12px rgba(0,0,0,0.2)';
  }, { passive: true });
}

// ── Phone Number Formatting ────────────────────────
function formatPhone(value) {
  const digits = value.replace(/\D/g, '').slice(0, 10);
  if (digits.length <= 3) return digits;
  if (digits.length <= 6) return `(${digits.slice(0,3)}) ${digits.slice(3)}`;
  return `(${digits.slice(0,3)}) ${digits.slice(3,6)}-${digits.slice(6)}`;
}

const phoneInput = document.getElementById('phone');
if (phoneInput) {
  phoneInput.addEventListener('input', (e) => {
    const cursor = e.target.selectionStart;
    const formatted = formatPhone(e.target.value);
    e.target.value = formatted;
  });
}

// ── Form Validation & Submission ──────────────────
const claimForm = document.getElementById('claimForm');
const formSuccess = document.getElementById('formSuccess');

if (claimForm && formSuccess) {
  claimForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const fullName = document.getElementById('fullName');
    const email = document.getElementById('email');
    const phone = document.getElementById('phone');

    // Clear previous errors
    [fullName, email, phone].forEach(clearError);

    let valid = true;

    if (!fullName.value.trim() || fullName.value.trim().length < 2) {
      showError(fullName, 'Please enter your full name.');
      valid = false;
    }
    if (!email.value.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
      showError(email, 'Please enter a valid email address.');
      valid = false;
    }
    const phoneDigits = phone.value.replace(/\D/g, '');
    if (phoneDigits.length < 10) {
      showError(phone, 'Please enter a valid 10-digit phone number.');
      valid = false;
    }

    if (!valid) return;

    // Simulate form submit (replace with real endpoint when ready)
    const submitBtn = claimForm.querySelector('button[type="submit"]');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';

    try {
      // TODO: Replace with real API endpoint pointing to PracticePod
      // const response = await fetch('/api/leads', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({
      //     fullName: fullName.value.trim(),
      //     email: email.value.trim(),
      //     phone: phone.value.trim(),
      //     injury: document.getElementById('injury').value.trim(),
      //     source: 'workers-comp-claim-center',
      //     timestamp: new Date().toISOString()
      //   })
      // });
      // if (!response.ok) throw new Error('Server error');

      // For now: simulate a 1-second delay then show success
      await new Promise(resolve => setTimeout(resolve, 1000));

      claimForm.style.display = 'none';
      formSuccess.removeAttribute('hidden');
      formSuccess.focus();

    } catch (err) {
      submitBtn.disabled = false;
      submitBtn.innerHTML = 'Review My Claim <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>';
      showError(phone, 'Something went wrong. Please call us directly at (888) 888-8888.');
    }
  });
}

function showError(input, message) {
  clearError(input);
  input.style.borderColor = '#c0392b';
  const err = document.createElement('p');
  err.className = 'field-error';
  err.style.cssText = 'color:#c0392b;font-size:0.75rem;margin-top:4px;';
  err.textContent = message;
  input.parentNode.appendChild(err);
}

function clearError(input) {
  input.style.borderColor = '';
  const existing = input.parentNode.querySelector('.field-error');
  if (existing) existing.remove();
}

// ── Scroll Reveal (lightweight) ───────────────────
const revealEls = document.querySelectorAll(
  '.service-card, .stat-card, .trust-badge, .hero-card'
);

if ('IntersectionObserver' in window && revealEls.length) {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = entry.target.style.transform.replace('translateY(16px)', 'translateY(0)');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  revealEls.forEach(el => {
    el.style.opacity = '0';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    if (!el.classList.contains('hero-card')) {
      el.style.transform = 'translateY(16px)';
    }
    obs.observe(el);
  });
}
