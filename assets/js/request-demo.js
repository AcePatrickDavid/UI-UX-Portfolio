document.querySelectorAll('.request-demo-panel').forEach(panel => {
    const heading = panel.querySelector('.request-demo-content strong');
    const buttons = panel.querySelectorAll('[data-request]');
    const select = panel.querySelector('select');
    if (select) select.addEventListener('change', () => { heading.textContent = select.value; });
    buttons.forEach(button => button.addEventListener('click', () => {
        buttons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
        heading.textContent = button.dataset.request;
    }));
});
