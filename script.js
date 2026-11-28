const menuButton = document.querySelector('.menu');
const nav = document.querySelector('#primary-nav');

if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  });
  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Open navigation');
    });
  });
}

const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();

const contactForm = document.querySelector('#contactForm');
const feedback = document.querySelector('#formFeedback');
if (contactForm && feedback) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;

    const formData = new FormData(contactForm);
    const name = String(formData.get('name') || '').trim();
    const email = String(formData.get('email') || '').trim();
    const message = String(formData.get('message') || '').trim();
    const subject = encodeURIComponent('NUVORA website enquiry');
    const body = encodeURIComponent(`Name: ${name}\nBusiness email: ${email}\n\nMessage:\n${message}`);

    feedback.textContent = 'Thank you for reaching out to NUVORA. Your email app is opening with your enquiry prepared. Please review it and press Send in your email app. You can return to this page afterwards.';
    feedback.classList.add('show');

    window.location.href = `mailto:hello@nuvoratech.in?subject=${subject}&body=${body}`;
  });
}
