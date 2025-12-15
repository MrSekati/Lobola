// ---------------- Countdown ----------------
(function countdown(){
  const target = new Date('December 27, 2025 12:30:00').getTime();
  const daysEl = document.getElementById('days');
  const hoursEl = document.getElementById('hours');
  const minsEl = document.getElementById('minutes');
  const secsEl = document.getElementById('seconds');

  function update(){
    const now = Date.now();
    let diff = target - now;
    if(diff < 0) diff = 0;
    const days = Math.floor(diff / (1000*60*60*24));
    const hours = Math.floor((diff % (1000*60*60*24)) / (1000*60*60));
    const mins = Math.floor((diff % (1000*60*60)) / (1000*60));
    const secs = Math.floor((diff % (1000*60)) / 1000);

    if(daysEl) daysEl.innerText = String(days).padStart(2,'0');
    if(hoursEl) hoursEl.innerText = String(hours).padStart(2,'0');
    if(minsEl) minsEl.innerText = String(mins).padStart(2,'0');
    if(secsEl) secsEl.innerText = String(secs).padStart(2,'0');
  }
  update();
  setInterval(update,1000);
})();

// ---------------- Simple Lightbox ----------------
(function lightbox(){
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.querySelector('.lightbox img');
  if(!lightbox) return;

  const items = Array.from(document.querySelectorAll('.grid-item img'));
  let current = 0;

  function open(index){
    current = index;
    lightboxImg.src = items[current].src;
    lightbox.classList.add('show');
    lightbox.setAttribute('aria-hidden','false');
  }

  function close(){
    lightbox.classList.remove('show');
    lightbox.setAttribute('aria-hidden','true');
  }

  function next(){
    current = (current + 1) % items.length;
    lightboxImg.src = items[current].src;
  }

  function prev(){
    current = (current - 1 + items.length) % items.length;
    lightboxImg.src = items[current].src;
  }

  items.forEach((img, i) => img.addEventListener('click', ()=>open(i)));
  lightbox.querySelector('.close').addEventListener('click', close);
  const nextBtn = lightbox.querySelector('.next');
  const prevBtn = lightbox.querySelector('.prev');
  if(nextBtn) nextBtn.addEventListener('click', next);
  if(prevBtn) prevBtn.addEventListener('click', prev);

  document.addEventListener('keydown', (e)=>{
    if(!lightbox.classList.contains('show')) return;
    if(e.key==='Escape') close();
    if(e.key==='ArrowRight') next();
    if(e.key==='ArrowLeft') prev();
  });
})();

// ---------------- Smooth scroll ----------------
document.querySelectorAll('.site-nav a').forEach(a=>{
  a.addEventListener('click', (e)=>{
    const href = a.getAttribute('href');
    if(href && href.startsWith('#')){
      e.preventDefault();
      document.querySelector(href).scrollIntoView({behavior:'smooth'});
    }
  });
});

// ---------------- Slider / Carousel ----------------
(function slider(){
  const slides = document.querySelectorAll('.slider .slide');
  if(slides.length === 0) return;

  let current = 0;
  const delay = 4000;

  // Indicators
  const sliderEl = document.querySelector('.slider');
  const indicators = document.createElement('div');
  indicators.classList.add('indicators');
  slides.forEach((_, i)=>{
    const dot = document.createElement('span');
    dot.addEventListener('click', ()=>showSlide(i));
    indicators.appendChild(dot);
  });
  sliderEl.appendChild(indicators);
  const dots = indicators.querySelectorAll('span');

  function showSlide(index){
    slides.forEach((slide,i)=>{
      slide.classList.remove('active');
      dots[i].classList.remove('active');
    });
    slides[index].classList.add('active');
    dots[index].classList.add('active');
    current = index;
  }

  function nextSlide(){ showSlide((current + 1) % slides.length); }
  function prevSlide(){ showSlide((current - 1 + slides.length) % slides.length); }

  // Arrows
  const nextBtn = document.createElement('button');
  nextBtn.className = 'next'; nextBtn.innerHTML = '&#10095;'; nextBtn.addEventListener('click', nextSlide); sliderEl.appendChild(nextBtn);
  const prevBtn = document.createElement('button');
  prevBtn.className = 'prev'; prevBtn.innerHTML = '&#10094;'; prevBtn.addEventListener('click', prevSlide); sliderEl.appendChild(prevBtn);

  showSlide(current);
  setInterval(nextSlide, delay);
})();
const fadeCards = document.querySelectorAll('.card, .full-width');
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add('animate');
    }
  });
}, { threshold: 0.2 });
fadeCards.forEach(card => observer.observe(card));
// Music Consent and Control
document.addEventListener('DOMContentLoaded', function() {
    const backgroundMusic = document.getElementById('backgroundMusic');
    const musicToggle = document.getElementById('musicToggle');
    const musicConsent = document.getElementById('musicConsent');
    const acceptMusic = document.getElementById('acceptMusic');
    const declineMusic = document.getElementById('declineMusic');
    
    // Show consent modal after a short delay
    setTimeout(() => {
        if (musicConsent && !localStorage.getItem('musicPreference')) {
            musicConsent.style.display = 'flex';
        }
    }, 1000);
    
    // Handle music acceptance
    if (acceptMusic) {
        acceptMusic.addEventListener('click', function() {
            localStorage.setItem('musicPreference', 'accepted');
            musicConsent.style.display = 'none';
            playBackgroundMusic();
        });
    }
    
    // Handle music decline
    if (declineMusic) {
        declineMusic.addEventListener('click', function() {
            localStorage.setItem('musicPreference', 'declined');
            musicConsent.style.display = 'none';
        });
    }
    
    // Play background music
    function playBackgroundMusic() {
        if (backgroundMusic) {
            backgroundMusic.volume = 0.3;
            backgroundMusic.play().catch(error => {
                console.log('Music play failed:', error);
            });
        }
    }
    
    // Music toggle functionality
    if (musicToggle && backgroundMusic) {
        musicToggle.addEventListener('click', function() {
            const musicIcon = musicToggle.querySelector('i');
            if (backgroundMusic.paused) {
                backgroundMusic.play();
                musicIcon.className = 'fas fa-volume-up';
                musicToggle.classList.remove('muted');
            } else {
                backgroundMusic.pause();
                musicIcon.className = 'fas fa-volume-mute';
                musicToggle.classList.add('muted');
            }
        });
    }
    
    // Auto-play if previously accepted
    if (localStorage.getItem('musicPreference') === 'accepted') {
        playBackgroundMusic();
    }
    });