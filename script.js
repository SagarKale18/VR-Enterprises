

// --- CENTRAL HIGH REFRESH RATE BACKDROP CANVAS LOGIC ---
const globalHeroVideo = document.getElementById('heroVideoCanvas');

// Force-insulate continuous playback loops
if (globalHeroVideo) {
    globalHeroVideo.loop = true;
    globalHeroVideo.muted = true;
    globalHeroVideo.play().catch(error => {
        console.log("Autoplay interaction restriction bypassed dynamically:", error);
    });
}

// --- NAVIGATION DRAWER TRANSITION DRIVERS ---
// (Leave the mobile menu drawer triggers and gallery filter scripts underneath untouched)

// --- NAVIGATION DRAWER TRANSITION DRIVERS ---
const mobileBurgerTrigger = document.getElementById('hamburgerMenu');
const slidingNavTray = document.getElementById('navMenu');
const interactiveLinks = document.querySelectorAll('nav ul li a');

function handleTrayToggle() {
    const isTrayOpen = mobileBurgerTrigger.classList.toggle('active');
    slidingNavTray.classList.toggle('active');
    document.body.classList.toggle('no-scroll');
    mobileBurgerTrigger.setAttribute('aria-expanded', isTrayOpen);
}

if (mobileBurgerTrigger) {
    mobileBurgerTrigger.addEventListener('click', handleTrayToggle);
}

interactiveLinks.forEach(elementLink => {
    elementLink.addEventListener('click', () => {
        if (mobileBurgerTrigger && mobileBurgerTrigger.classList.contains('active')) {
            handleTrayToggle();
        }
    });
});

// --- ACCORDION INTERACTIVITY INTERACTION ROUTINES ---
const groupHeaders = document.querySelectorAll('.accordion-header');
groupHeaders.forEach(activeHeader => {
    activeHeader.addEventListener('click', function() {
        const activeBucket = this.parentElement;
        document.querySelectorAll('.accordion-item').forEach(targetRow => {
            if (targetRow !== activeBucket) {
                targetRow.classList.remove('active');
            }
        });
        activeBucket.classList.toggle('active');
    });
});

// --- INTEGRATED GALLERY FILTER LOGIC ---
const filterBtns = document.querySelectorAll('.filter-btn');
const galleryItems = document.querySelectorAll('.gallery-item');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.getAttribute('data-filter');

        galleryItems.forEach(item => {
            if (filter === 'all' || item.getAttribute('data-category') === filter) {
                item.classList.remove('hidden');
                item.style.animation = 'fadeIn 0.4s cubic-bezier(0.25, 0.8, 0.25, 1) forwards';
            } else {
                item.classList.add('hidden');
            }
        });
    });
});

// --- INTEGRATED LIGHTBOX OVERLAY LOGIC ---
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxClose = document.querySelector('.lightbox-close');

if (galleryItems.length > 0 && lightbox && lightboxImg) {
    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            const img = item.querySelector('img');
            if (img) {
                lightboxImg.src = img.src;
                lightbox.classList.add('active');
                document.body.classList.add('no-scroll');
            }
        });
    });

    if (lightboxClose) {
        lightboxClose.addEventListener('click', () => {
            lightbox.classList.remove('active');
            document.body.classList.remove('no-scroll');
        });
    }

    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            lightbox.classList.remove('active');
            document.body.classList.remove('no-scroll');
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && lightbox.classList.contains('active')) {
            lightbox.classList.remove('active');
            document.body.classList.remove('no-scroll');
        }
    });
}

// Redirect action for view all projects action button
const viewAllBtn = document.querySelector('.view-all-btn');
if (viewAllBtn) {
    viewAllBtn.addEventListener('click', () => {
        window.location.href = '/projects/all-projects.html';
    });
}