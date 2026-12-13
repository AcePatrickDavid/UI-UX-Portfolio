// ==================== MOBILE NAVIGATION ====================
const menu = document.querySelector('.menu');
const links = document.querySelector('.navlinks');

function closeMenu() {
    links.classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
    menu.textContent = '☰';
}

menu.addEventListener('click', () => {
    if (links.classList.contains('open')) {
        closeMenu();
    } else {
        links.classList.add('open');
        menu.setAttribute('aria-expanded', 'true');
        menu.textContent = '×';
    }
});

links.addEventListener('click', (event) => {
    if (event.target.closest('a, button')) {
        closeMenu();
    }
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && links.classList.contains('open')) {
        closeMenu();
        menu.focus();
    }
});

window.matchMedia('(min-width: 768px)').addEventListener('change', closeMenu);

// ==================== COPY EMAIL ADDRESS ====================
const copyEmailButton = document.getElementById('copy-email');
const emailAddress = document.getElementById('email-address');
const copyFeedback = document.getElementById('copy-feedback');
let copyFeedbackTimeout;

if (copyEmailButton && emailAddress && copyFeedback) {
    copyEmailButton.addEventListener('click', async () => {
        try {
            await navigator.clipboard.writeText(emailAddress.textContent.trim());
            copyFeedback.textContent = 'Copied!';
            copyEmailButton.title = 'Email copied';
        } catch (error) {
            copyFeedback.textContent = 'Please copy the email manually.';
        }
        clearTimeout(copyFeedbackTimeout);
        copyFeedbackTimeout = setTimeout(() => {
            copyFeedback.textContent = '';
            copyEmailButton.title = 'Copy email address';
        }, 2000);
    });
}

// ==================== ARCHIVAL PORTRAIT ====================
const portraitReveal = document.querySelector('.portrait-reveal');
if (portraitReveal) {
    const photoFrame = portraitReveal.closest('.photo-frame');
    portraitReveal.addEventListener('click', () => {
        const revealed = photoFrame.classList.toggle('is-revealed');
        portraitReveal.setAttribute('aria-expanded', String(revealed));
    });
}
