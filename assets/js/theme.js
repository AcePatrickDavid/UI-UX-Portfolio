// ==================== COLOR THEME ====================
(() => {
    const root = document.documentElement;
    const system = matchMedia('(prefers-color-scheme: dark)');
    const key = 'ace-portfolio-theme';
    function saved() {
        try { return localStorage.getItem(key); } catch { return null; }
    }
    function apply(theme) {
        root.dataset.theme = theme;
        document.querySelectorAll('.theme-toggle').forEach(button => {
            button.textContent = theme === 'dark' ? '☀' : '☾';
            button.setAttribute('aria-pressed', String(theme === 'dark'));
            button.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
        });
    }
    function preferred() {
        return saved() === 'dark' || saved() === 'light' ? saved() : system.matches ? 'dark' : 'light';
    }
    apply(preferred());
    document.addEventListener('DOMContentLoaded', () => {
        apply(preferred());
        document.querySelectorAll('.theme-toggle').forEach(button => {
            button.addEventListener('click', () => {
                const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
                try { localStorage.setItem(key, next); } catch { /* Still works for this page. */ }
                apply(next);
            });
        });
    });
    system.addEventListener('change', () => { if (!saved()) apply(preferred()); });
})();
