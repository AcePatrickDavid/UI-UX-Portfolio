/* Sticky navigation and active chapter tracking. */
const caseIndex = document.querySelector('.hr-editorial .case-index');
if (caseIndex) {
    const header = document.querySelector('.case-page .header');
    const marker = document.querySelector('.hr-sticky-marker');
    const back = caseIndex.querySelector('.hr-sticky-back');
    const links = [...caseIndex.querySelectorAll('.hr-index-links a')];
    const sections = links.map(link => document.querySelector(link.hash));
    function updateCaseNavigation() {
        const headerHeight = header.getBoundingClientRect().height;
        const scrollOffset = headerHeight + caseIndex.offsetHeight + 20;
        document.body.style.setProperty('--case-header-height', `${headerHeight}px`);
        document.documentElement.style.setProperty('--case-scroll-offset', `${scrollOffset}px`);
        const stuck = marker.getBoundingClientRect().bottom <= headerHeight + 1;
        caseIndex.classList.toggle('is-stuck', stuck);
        back.tabIndex = stuck ? 0 : -1;
        back.setAttribute('aria-hidden', String(!stuck));
        let active = -1;
        sections.forEach((section, index) => {
            if (section.getBoundingClientRect().top <= scrollOffset + 2) active = index;
        });
        links.forEach((link, index) => {
            if (index === active) link.setAttribute('aria-current', 'location');
            else link.removeAttribute('aria-current');
        });
    }
    window.addEventListener('scroll', updateCaseNavigation, { passive: true });
    window.addEventListener('resize', updateCaseNavigation);
    window.addEventListener('load', updateCaseNavigation);
    updateCaseNavigation();
}


