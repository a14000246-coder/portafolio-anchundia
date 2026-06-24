// Typewriter effect for hero role
(function () {
    const roles = {
        es: ['Desarrollador Frontend.', 'Data Analyst.', 'Ing. en Computación.'],
        en: ['Frontend Developer.', 'Data Analyst.', 'CS Engineer.']
    };

    const el = document.getElementById('typewriter');
    if (!el) return;

    let roleIdx  = 0;
    let charIdx  = 0;
    let deleting = false;
    let paused   = false;

    function getLang() {
        return localStorage.getItem('preferredLang') || 'es';
    }

    function tick() {
        const lang  = getLang();
        const list  = roles[lang] || roles.es;
        const current = list[roleIdx];

        if (paused) return;

        if (deleting) {
            charIdx--;
            el.textContent = current.slice(0, charIdx);
            if (charIdx === 0) {
                deleting = false;
                roleIdx  = (roleIdx + 1) % list.length;
                setTimeout(tick, 400);
                return;
            }
            setTimeout(tick, 45);
        } else {
            charIdx++;
            el.textContent = current.slice(0, charIdx);
            if (charIdx === current.length) {
                paused = true;
                setTimeout(() => {
                    paused   = false;
                    deleting = true;
                    tick();
                }, 2200);
                return;
            }
            setTimeout(tick, 90);
        }
    }

    // Reset when language changes
    document.addEventListener('langChanged', () => {
        charIdx  = 0;
        deleting = false;
        paused   = false;
        roleIdx  = 0;
        el.textContent = '';
        setTimeout(tick, 200);
    });

    setTimeout(tick, 800);
})();
