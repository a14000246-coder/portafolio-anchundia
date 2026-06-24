// ─── Navbar: visible after scrolling past hero ────────────────────────────
(function () {
    const navbar = document.getElementById('navbar');
    const hero   = document.getElementById('hero');

    function updateNav() {
        if (!hero || !navbar) return;
        const threshold = hero.offsetHeight * 0.75;
        navbar.classList.toggle('nav-visible', window.scrollY > threshold);
    }

    window.addEventListener('scroll', updateNav, { passive: true });
    updateNav();
})();

// ─── Scroll Reveal ────────────────────────────────────────────────────────
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('visible');
    });
}, { threshold: 0.1 });

// ─── DOMContentLoaded ─────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {

    // Observe fade-in elements
    document.querySelectorAll('.fade-in').forEach(el => revealObserver.observe(el));

    // ── Mobile Menu ───────────────────────────────────────────────────────
    const menuBtn   = document.querySelector('.mobile-menu-btn');
    const navLinks  = document.querySelector('.nav-links');
    const navItems  = document.querySelectorAll('.nav-link');

    if (menuBtn && navLinks) {
        menuBtn.addEventListener('click', e => {
            e.stopPropagation();
            menuBtn.classList.toggle('active');
            navLinks.classList.toggle('active');
            document.body.classList.toggle('no-scroll');
        });

        navItems.forEach(link => {
            link.addEventListener('click', () => {
                menuBtn.classList.remove('active');
                navLinks.classList.remove('active');
                document.body.classList.remove('no-scroll');
            });
        });

        document.addEventListener('click', e => {
            if (!navLinks.contains(e.target) && !menuBtn.contains(e.target)) {
                menuBtn.classList.remove('active');
                navLinks.classList.remove('active');
                document.body.classList.remove('no-scroll');
            }
        });
    }

    // ── 3D Tilt on project cards ──────────────────────────────────────────
    document.querySelectorAll('.tilt-card').forEach(card => {
        card.addEventListener('mousemove', e => {
            const rect    = card.getBoundingClientRect();
            const x       = e.clientX - rect.left;
            const y       = e.clientY - rect.top;
            const rotX    = ((y - rect.height / 2) / rect.height) * -8;
            const rotY    = ((x - rect.width  / 2) / rect.width)  *  8;
            card.style.transform  = `perspective(900px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale3d(1.02,1.02,1.02)`;
            card.style.transition = 'none';
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform  = 'perspective(900px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)';
            card.style.transition = 'all 0.5s ease';
        });
    });

    // ── Active nav-link highlight on scroll ───────────────────────────────
    const sections = document.querySelectorAll('section[id]');
    const links    = document.querySelectorAll('.nav-link');

    const sectionObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                links.forEach(link => {
                    link.classList.toggle('active',
                        link.getAttribute('href') === '#' + entry.target.id);
                });
            }
        });
    }, { threshold: 0.35 });

    sections.forEach(s => sectionObserver.observe(s));
});
