/* Native image lightbox; links remain usable without JavaScript. */
const imageLinks = [...document.querySelectorAll('.case-figure a[href]')].filter(link => /\.(png|webp|jpe?g|svg)$/i.test(link.getAttribute('href')));
if (imageLinks.length && typeof HTMLDialogElement !== 'undefined') {
    const viewer = document.createElement('dialog');
    viewer.className = 'image-viewer';
    viewer.setAttribute('aria-labelledby', 'image-viewer-title');
    viewer.innerHTML = `<header class="image-viewer-header"><div><h2 id="image-viewer-title"></h2><p class="image-viewer-hint"></p></div><button type="button" aria-label="Close image" autofocus><svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M6 6L18 18M18 6L6 18"/></svg></button></header><div class="image-viewer-scroll" tabindex="0" aria-label="Image viewing area"><img alt=""><div class="form-viewport" hidden><img class="form-fixed-header" alt="HR System header"><div class="form-viewport-body"><aside><img class="form-fixed-sidebar" alt="HR System navigation"></aside><div class="form-content-scroll" tabindex="0" role="region" aria-label="Scrollable applicant form"><img class="form-content-image" alt=""><img class="form-footer" alt="HR System footer"></div></div></div></div>`;
    document.body.append(viewer);
    const image = viewer.querySelector('img');
    const scrollArea = viewer.querySelector('.image-viewer-scroll');
    const closeButton = viewer.querySelector('button');
    const formViewport = viewer.querySelector('.form-viewport');
    const formScroll = viewer.querySelector('.form-content-scroll');
    let trigger;
    imageLinks.forEach(link => {
        link.removeAttribute('target');
        link.setAttribute('aria-haspopup', 'dialog');
        link.addEventListener('click', event => {
            if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
            event.preventDefault();
            trigger = link;
            const figure = link.closest('figure');
            const preview = figure.querySelector('img');
            const tall = !!figure.querySelector('.form-preview');
            viewer.classList.toggle('is-tall', tall);
            image.alt = preview.alt;
            viewer.querySelector('h2').textContent = preview.alt;
            viewer.querySelector('.image-viewer-hint').textContent = tall ? (document.body.classList.contains('hc-case') ? 'Scroll to view the complete screen.' : 'Scroll to view the complete form.') : 'Full image preview';
            const formMatch = tall && new URL(link.href).pathname.match(/\/(add|update)-preview\.webp$/);
            viewer.classList.toggle('is-form-viewport', !!formMatch);
            formViewport.hidden = !formMatch;
            image.hidden = !!formMatch;
            if (formMatch) {
                const base = link.href.replace(/-preview\.webp$/, '');
                formViewport.querySelector('.form-fixed-header').src = new URL('Navbar.png', link.href).href;
                formViewport.querySelector('.form-fixed-sidebar').src = new URL('Sidebar.png', link.href).href;
                const content = formViewport.querySelector('.form-content-image');
                content.src = base + '-content.png';
                formViewport.querySelector('.form-footer').src = new URL('Footer.png', link.href).href;
                content.alt = preview.alt;
                viewer.querySelector('.image-viewer-hint').textContent = 'Screenshot preview · Scroll the form content.';
                image.removeAttribute('src');
            } else {
                image.src = link.href;
            }
            document.documentElement.classList.add('image-viewer-open');
            viewer.showModal();
            scrollArea.scrollTop = 0;
            formScroll.scrollTop = 0;
            closeButton.focus();
        });
    });
    closeButton.addEventListener('click', () => viewer.close());
    viewer.addEventListener('click', event => {
        if (event.target === viewer) {
            const bounds = viewer.getBoundingClientRect();
            if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) viewer.close();
        }
    });
    viewer.addEventListener('close', () => {
        document.documentElement.classList.remove('image-viewer-open');
        image.removeAttribute('src');
        trigger?.focus({ preventScroll: true });
    });
}
