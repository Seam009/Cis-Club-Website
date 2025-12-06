// CIS CLUB WEBSITE - LIGHTWEIGHT JAVASCRIPT (35 lines)
// Minimalist approach with essential features

let currentSlide = 0, currentGalleryIndex = 0;

// Hero Slider
setInterval(() => {
    const slides = document.querySelectorAll('.hero-slide');
    slides.forEach(s => s.classList.remove('active'));
    slides[currentSlide = (currentSlide + 1) % slides.length].classList.add('active');
}, 5000);

document.querySelectorAll('.slider-next, .slider-prev').forEach(btn => {
    btn.onclick = () => {
        const slides = document.querySelectorAll('.hero-slide');
        slides.forEach(s => s.classList.remove('active'));
        currentSlide = btn.className.includes('next') ? (currentSlide + 1) % slides.length : (currentSlide - 1 + slides.length) % slides.length;
        slides[currentSlide].classList.add('active');
    };
});

// Mobile Menu & Scroll-to-Top
document.querySelector('.menu-toggle')?.addEventListener('click', function() { this.nextElementSibling?.classList.toggle('active'); });
document.querySelectorAll('.nav-menu a').forEach(a => a.onclick = () => document.querySelector('.nav-menu')?.classList.remove('active'));
window.onscroll = () => document.getElementById('scrollTop').classList.toggle('show', window.scrollY > 300);
document.getElementById('scrollTop')?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// Events Filtering
document.getElementById('eventSearch')?.addEventListener('keyup', function() {
    const grid = document.getElementById('eventsGrid');
    if (!grid) return;
    const val = this.value.toLowerCase();
    grid.querySelectorAll('.event-item').forEach(item => {
        item.style.display = item.textContent.toLowerCase().includes(val) ? '' : 'none';
    });
});

// Events Data and Display
const eventsData = [
    { title: 'AI Fest', image: 'image/Ai fest.jpg', date: 'Dec 20, 2025', time: '10:00 AM', location: 'Main Hall', category: 'competition', desc: 'Annual AI Innovation Festival featuring AI projects, competitions, and industry talks.' },
    { title: 'Meet the Alumni', image: 'image/meet the alumni.jpg', date: 'Dec 22, 2025', time: '2:00 PM', location: 'Auditorium', category: 'networking', desc: 'Connect with successful alumni and learn about career opportunities in tech.' },
    { title: 'Futsal Tournament', image: 'image/fustal turnament.jpg', date: 'Jan 5, 2026', time: '3:00 PM', location: 'Sports Arena', category: 'competition', desc: 'Team-based futsal tournament to promote team spirit and community bonding.' }
];

if (document.getElementById('eventsGrid')) {
    const grid = document.getElementById('eventsGrid');
    eventsData.forEach(e => {
        const card = document.createElement('div');
        card.className = 'event-item';
        card.innerHTML = `<img src="${e.image}" alt="${e.title}"><div class="event-item-content"><h3>${e.title}</h3><p><i class="fas fa-calendar"></i> ${e.date}</p><p><i class="fas fa-map-marker"></i> ${e.location}</p></div>`;
        grid.appendChild(card);
    });
}

// Gallery Lightbox
document.getElementById('lightbox')?.addEventListener('click', e => e.target.id === 'lightbox' && e.target.classList.remove('active'));

// Form Validation
function validateForm(form) {
    return Array.from(form.querySelectorAll('[required]')).every(f => {
        if (f.type === 'email') return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.value);
        if (f.type === 'checkbox') return f.checked || form.querySelectorAll(`[name="${f.name}"]:checked`).length > 0;
        return f.value.trim().length > 0;
    });
}

document.getElementById('joinForm')?.addEventListener('submit', e => {
    e.preventDefault();
    if (validateForm(e.target)) {
        alert('Thank you! Your application has been submitted.');
        e.target.reset();
    } else alert('Please fill all required fields correctly.');
});

document.getElementById('contactForm')?.addEventListener('submit', e => {
    e.preventDefault();
    if (validateForm(e.target)) {
        alert('Message sent successfully!');
        e.target.reset();
    } else alert('Please fill all required fields.');
});

// FAQ Toggle
document.querySelectorAll('.faq-question').forEach(q => {
    q.onclick = () => {
        const a = q.nextElementSibling;
        document.querySelectorAll('.faq-answer').forEach(x => x !== a && x.classList.remove('active'));
        a.classList.toggle('active');
    };
});

// Newsletter
document.querySelectorAll('.newsletter-form').forEach(f => {
    f.onsubmit = e => {
        e.preventDefault();
        alert('Subscribed! Check your email.');
        f.reset();
    };
});

// Gallery Modal Functions
function openGalleryModal(elem) {
    const img = elem.querySelector('img');
    document.getElementById('lightboxImage').src = img.src;
    document.getElementById('lightboxImage').alt = img.alt;
    document.getElementById('lightboxCaption').textContent = img.alt;
    document.getElementById('lightbox').classList.add('active');
}

function closeLightbox() {
    document.getElementById('lightbox').classList.remove('active');
}

function nextImage() {
    const current = document.getElementById('lightboxImage').src;
    const items = Array.from(document.querySelectorAll('.gallery-item img'));
    const idx = items.findIndex(i => i.src === current);
    const next = items[(idx + 1) % items.length];
    document.getElementById('lightboxImage').src = next.src;
    document.getElementById('lightboxCaption').textContent = next.alt;
}

function prevImage() {
    const current = document.getElementById('lightboxImage').src;
    const items = Array.from(document.querySelectorAll('.gallery-item img'));
    const idx = items.findIndex(i => i.src === current);
    const prev = items[(idx - 1 + items.length) % items.length];
    document.getElementById('lightboxImage').src = prev.src;
    document.getElementById('lightboxCaption').textContent = prev.alt;
}
