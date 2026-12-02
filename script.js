// Shared JS for all pages

// --- Contact form handler (only runs on contact page) ---
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('nameInput').value.trim();
    const email = document.getElementById('emailInput').value.trim();
    const message = document.getElementById('msgInput').value.trim();
    const feedback = document.getElementById('formFeedback');

    if (!name || !email || !message) {
      feedback.innerHTML = '<span style="color:#b91c1c;">Please fill all fields.</span>';
      return;
    }

    // TODO: replace with real submission (Formspree, backend endpoint, etc.)
    // Example:
    // fetch('https://formspree.io/f/YOUR_ID', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify({ name, email, message })
    // });

    feedback.innerHTML = '<span style="color:#15803d;">✅ Thanks! We will get back to you within 24 hours. Meanwhile, chat via WhatsApp for instant replies.</span>';
    contactForm.reset();
    setTimeout(() => { feedback.innerHTML = ''; }, 5000);
  });
}

// --- Fallback for any broken images ---
document.querySelectorAll('img').forEach(img => {
  img.addEventListener('error', function () {
    if (!this.src.includes('placehold')) {
      this.src = 'https://placehold.co/600x400/e2e8f0/1e293b?text=Foxwide';
    }
  });
});