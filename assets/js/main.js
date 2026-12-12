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

// ==================== TEMPORARY PREVIEW DIALOG ====================
// Replace data-pending buttons with real links when the content is ready.
const dialog = document.querySelector('#pending');
const message = document.querySelector('#pending-message');
let previousFocus;

document.querySelectorAll('[data-pending]').forEach((element) => {
    element.addEventListener('click', () => {
        previousFocus = element;
        message.textContent = `${element.dataset.pending} will be connected in a later update. This is a local design preview.`;
        dialog.showModal();
    });
});

dialog.addEventListener('close', () => {
    if (previousFocus && previousFocus.getClientRects().length) {
        previousFocus.focus();
    } else {
        menu.focus();
    }
});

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
