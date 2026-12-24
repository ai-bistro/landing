// Mobile navigation
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

if (navToggle && navLinks) {
    const setOpen = (open) => {
        navLinks.classList.toggle('open', open);
        navToggle.setAttribute('aria-expanded', String(open));
    };
    navToggle.addEventListener('click', () => setOpen(!navLinks.classList.contains('open')));
    navLinks.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });
}

// Quote links carry #contact?offer=slug. Scroll to the form and pre-select the
// matching dish. Plain anchors are left to the browser.
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        const [hash, query] = href.split('?');
        if (!hash) return;
        const target = document.querySelector(hash);
        if (!target || !query) return;
        e.preventDefault();
        const offer = new URLSearchParams(query).get('offer');
        const sel = document.getElementById('offer-select');
        if (offer && sel && Array.from(sel.options).some(o => o.value === offer)) {
            sel.value = offer;
        }
        target.scrollIntoView({ block: 'start' });
    });
});

// Read ?offer= from the URL itself (e.g., when someone lands on /en/?offer=signature-dish)
(() => {
    const params = new URLSearchParams(window.location.search);
    const offer = params.get('offer');
    if (!offer) return;
    const sel = document.getElementById('offer-select');
    if (!sel) return;
    const opt = Array.from(sel.options).find(o => o.value === offer);
    if (opt) sel.value = offer;
})();

// Formspree AJAX submission with localized redirect
const form = document.querySelector('form[action*="formspree.io"]');
if (form) {
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        const btn = form.querySelector('button[type="submit"]');
        btn.disabled = true;
        btn.style.opacity = '0.6';

        fetch(form.action, {
            method: 'POST',
            body: new FormData(form),
            headers: { 'Accept': 'application/json' }
        }).then(function(response) {
            if (response.ok) {
                const lang = document.documentElement.lang || 'en';
                window.location.href = '/' + lang + '/thank-you.html';
            } else {
                btn.disabled = false;
                btn.style.opacity = '1';
                alert('Something went wrong. Please try again.');
            }
        }).catch(function() {
            btn.disabled = false;
            btn.style.opacity = '1';
            alert('Something went wrong. Please try again.');
        });
    });
}
