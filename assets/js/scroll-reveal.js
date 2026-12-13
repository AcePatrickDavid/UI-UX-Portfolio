/* Progressive, one-time content reveals; navigation remains untouched. */
(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motion.matches || !('IntersectionObserver' in window)) return;

    const selectors = [
        '.home-page main .section > :not(.projects):not(.about-grid):not(.contact-grid)',
        '.home-page .projects > .project',
        '.home-page .about-grid > *',
        '.home-page .contact-grid > *',
        '.case-cover > *',
        '.case-section > :not(.hr-process):not(.hr-overview-grid):not(.case-forms)',
        '.hr-overview-grid > *',
        '.hr-process > .hr-process-step',
        '.case-forms > .case-figure',
        '.case-next'
    ];
    const targets = [...document.querySelectorAll(selectors.join(','))];
    const pending = new Set();
    const reveal = (element, delay = 0) => {
        element.style.setProperty('--reveal-delay', `${delay}ms`);
        element.classList.remove('scroll-reveal-pending');
        element.classList.add('scroll-reveal-visible');
        pending.delete(element);
        observer.unobserve(element);
    };
    const observer = new IntersectionObserver(entries => {
        let index = 0;
        entries.forEach(entry => {
            if (entry.isIntersecting && pending.has(entry.target)) {
                reveal(entry.target, Math.min(index++, 4) * 75);
            }
        });
    }, { threshold: 0, rootMargin: '0px 0px -24px 0px' });

    targets.forEach(element => {
        // Keep initial viewport and deep-linked content visible immediately.
        if (element.getBoundingClientRect().top < window.innerHeight) return;
        pending.add(element);
        element.classList.add('scroll-reveal-pending');
        observer.observe(element);
        element.addEventListener('focusin', () => {
            if (pending.has(element)) reveal(element);
        }, { once: true });
    });
    motion.addEventListener?.('change', event => {
        if (event.matches) {
            pending.forEach(element => reveal(element));
            observer.disconnect();
        }
    });
})();
