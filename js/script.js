/* ============================================================
   MAHDI ABDELFATTAH PHOTOGRAPHY — script.js
   ============================================================ */

// ===== NAVBAR: scroll effect + active link =====
const header    = document.getElementById('header');
const navLinks  = document.getElementById('navLinks');
const hamburger = document.getElementById('hamburger');

window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 60);
    updateActiveLink();
});

// ===== MOBILE MENU =====
hamburger.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    hamburger.classList.toggle('open', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
});

navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        hamburger.classList.remove('open');
        document.body.style.overflow = '';
    });
});

// ===== ACTIVE NAV LINK ON SCROLL =====
function updateActiveLink() {
    const sections = document.querySelectorAll('section[id]');
    let current = '';
    sections.forEach(sec => {
        if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
    });
    navLinks.querySelectorAll('a').forEach(a => {
        a.classList.toggle('active-link', a.getAttribute('href') === `#${current}`);
    });
}

// ===== PORTFOLIO FILTER =====
const filterBtns    = document.querySelectorAll('.filter-btn');
const portfolioItems = document.querySelectorAll('.portfolio-item');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.dataset.filter;

        portfolioItems.forEach(item => {
            const show = filter === 'all' || item.dataset.category === filter;
            if (show) {
                item.style.display = 'block';
                requestAnimationFrame(() => { item.style.opacity = '1'; });
            } else {
                item.style.opacity = '0';
                setTimeout(() => { item.style.display = 'none'; }, 280);
            }
        });
    });
});

// ===== SCROLL REVEAL =====
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

function addReveal(selector, delayBase) {
    document.querySelectorAll(selector).forEach((el, i) => {
        el.classList.add('reveal');
        if (delayBase !== undefined) {
            el.classList.add(`reveal-delay-${Math.min((i % 5) + 1, 5)}`);
        }
        revealObserver.observe(el);
    });
}

addReveal('.service-card', true);
addReveal('.portfolio-item', true);
addReveal('.testimonial-card', true);
addReveal('.trust-item', true);
addReveal('.stat-item', true);
addReveal('.about-left', false);
addReveal('.about-center', false);
addReveal('.about-right', false);
addReveal('.contact-info', false);
addReveal('.contact-form-wrap', false);

// ===== COUNTER ANIMATION =====
const statNums   = document.querySelectorAll('.stat-number');
const statsEl    = document.querySelector('.stats-section');
let   counted    = false;

if (statsEl) {
    new IntersectionObserver(entries => {
        if (entries[0].isIntersecting && !counted) {
            counted = true;
            statNums.forEach(el => {
                const target   = parseInt(el.dataset.target, 10);
                const duration = 1800;
                const step     = target / (duration / 16);
                let   current  = 0;

                const tick = () => {
                    current += step;
                    if (current < target) {
                        el.textContent = Math.floor(current);
                        requestAnimationFrame(tick);
                    } else {
                        el.textContent = target;
                    }
                };
                requestAnimationFrame(tick);
            });
        }
    }, { threshold: 0.4 }).observe(statsEl);
}

// ===== CONTACT FORM =====
const contactForm = document.getElementById('contactForm');
const submitBtn   = document.getElementById('submitBtn');

if (contactForm) {
    contactForm.addEventListener('submit', e => {
        e.preventDefault();

        const data     = new FormData(contactForm);
        const name     = data.get('name')     || '';
        const phone    = data.get('phone')    || '';
        const service  = data.get('service')  || 'Non précisé';
        const date     = data.get('date')     || '';
        const time     = data.get('time')     || '';
        const location = data.get('location') || '';
        const msg      = data.get('message')  || '';

        // Format date nicely if provided
        const dateStr = date
            ? new Date(date).toLocaleDateString('fr-MA', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })
            : 'À définir';

        // Build WhatsApp pre-filled message
        const waText = encodeURIComponent(
            `Bonjour Mahdi,\n\n📸 *Nouvelle demande de shooting — Turat Photography*\n\n` +
            `👤 Nom: ${name}\n📞 Téléphone: ${phone}\n🎯 Service: ${service}\n\n` +
            `📅 Date: ${dateStr}\n⏰ Heure: ${time || 'Non précisée'}\n` +
            `📍 Lieu: ${location || 'Non précisé'}\n\n` +
            `💬 Message: ${msg || 'Aucun message'}`
        );
        const waUrl = `https://wa.me/212711913491?text=${waText}`;

        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Envoi en cours...';
        submitBtn.disabled  = true;

        setTimeout(() => {
            submitBtn.innerHTML = '<i class="fas fa-check"></i> Demande Envoyée !';
            submitBtn.style.background   = '#2e7d32';
            submitBtn.style.borderColor  = '#2e7d32';

            // Open WhatsApp with pre-filled message
            window.open(waUrl, '_blank', 'noopener,noreferrer');

            setTimeout(() => {
                submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Envoyer la Demande';
                submitBtn.style.background  = '';
                submitBtn.style.borderColor = '';
                submitBtn.disabled = false;
                contactForm.reset();
            }, 3000);
        }, 900);
    });
}

// ===== SMOOTH SCROLL for anchor links =====
document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
        const target = document.querySelector(a.getAttribute('href'));
        if (target) {
            e.preventDefault();
            const offset = target.getBoundingClientRect().top + window.scrollY - 74;
            window.scrollTo({ top: offset, behavior: 'smooth' });
        }
    });
});
