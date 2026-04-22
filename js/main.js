// ── NAVBAR SCROLL ──
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

// ── MOBILE MENU ──
function toggleMobile() {
  document.getElementById('mobileMenu').classList.toggle('open');
}
function closeMobile() {
  document.getElementById('mobileMenu').classList.remove('open');
}

// ── SCROLL REVEAL ──
const revealEls = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
revealEls.forEach(el => observer.observe(el));

// ── SMOOTH ACTIVE LINK ──
const sections = document.querySelectorAll('section[id], div[id]');
const navLinks = document.querySelectorAll('.nav-links a');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
  });
  navLinks.forEach(a => {
    a.classList.remove('active');
    if (a.getAttribute('href') === '#' + current) a.classList.add('active');
  });
});

// ── ORDER FORM ──
function submitOrder() {
  const name = document.getElementById('fname').value.trim();
  const phone = document.getElementById('fphone').value.trim();
  const type = document.getElementById('ftype').value;
  const date = document.getElementById('fdate').value;
  const msg = document.getElementById('fmsg').value.trim();

  if (!name || !phone || !type) {
    showToast('Please fill in your name, phone, and cake type! 🎂', 'error');
    return;
  }

  const waMsg = `🎂 *New Order – Bakes by Shifa*\n\n👤 Name: ${name}\n📞 Phone: ${phone}\n🎂 Cake Type: ${type}\n📅 Delivery Date: ${date || 'TBD'}\n📝 Details: ${msg || 'None'}`;
  const waUrl = `https://wa.me/919894176893?text=${encodeURIComponent(waMsg)}`;
  window.open(waUrl, '_blank');
  showToast('Redirecting to WhatsApp! We\'ll confirm your order soon 🎉', 'success');
}

// ── TOAST NOTIFICATION ──
function showToast(message, type = 'success') {
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.style.cssText = `
    position:fixed; bottom:30px; left:50%; transform:translateX(-50%);
    background:${type === 'success' ? 'linear-gradient(135deg,#d4507a,#f9a94b)' : '#e53e3e'};
    color:#fff; padding:14px 28px; border-radius:50px; font-family:'Poppins',sans-serif;
    font-size:0.9rem; font-weight:600; z-index:9999; white-space:nowrap;
    box-shadow:0 8px 30px rgba(0,0,0,0.2);
    animation:toastIn 0.4s ease;
  `;
  toast.textContent = message;

  const style = document.createElement('style');
  style.textContent = `@keyframes toastIn{from{opacity:0;transform:translateX(-50%) translateY(20px);}to{opacity:1;transform:translateX(-50%) translateY(0);}}`;
  document.head.appendChild(style);
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 4000);
}

// ── COUNTER ANIMATION ──
function animateCounters() {
  const stats = document.querySelectorAll('.stat h3');
  stats.forEach(stat => {
    const target = parseInt(stat.textContent);
    if (isNaN(target)) return;
    let current = 0;
    const increment = Math.ceil(target / 60);
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) { stat.textContent = target + '+'; clearInterval(timer); }
      else stat.textContent = current + '+';
    }, 30);
  });
}

// Trigger counter once hero is visible
const heroObserver = new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting) { animateCounters(); heroObserver.disconnect(); }
}, { threshold: 0.5 });
const heroSec = document.getElementById('home');
if (heroSec) heroObserver.observe(heroSec);
