const navToggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.primary-nav');

if (navToggle && nav) {
    navToggle.addEventListener('click', () => {
        const isOpen = nav.classList.toggle('is-open');
        navToggle.setAttribute('aria-expanded', String(isOpen));
    });
}

const yearSpan = document.getElementById('year');
if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
}

const quoteForm = document.querySelector('.quote-form');
if (quoteForm) {
    quoteForm.addEventListener('submit', (event) => {
        event.preventDefault();
        const submitButton = quoteForm.querySelector('button[type="submit"]');
        if (!submitButton) return;

        submitButton.disabled = true;
        submitButton.textContent = 'Calculating...';

        setTimeout(() => {
            submitButton.disabled = false;
            submitButton.textContent = 'Calculate estimate';
            alert('Your instant estimate has been generated. An engineer will be in touch shortly for complex jobs.');
        }, 1200);
    });
}
