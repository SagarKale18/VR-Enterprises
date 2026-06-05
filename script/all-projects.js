document.addEventListener('DOMContentLoaded', () => {
    // --- PORTFOLIO FILTER UTILITY ---
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Adjust active CSS status flags
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const selectedFilter = button.getAttribute('data-filter');

            projectCards.forEach(card => {
                if (selectedFilter === 'all' || card.getAttribute('data-category') === selectedFilter) {
                    card.classList.remove('hidden');
                    card.style.animation = 'fadeIn 0.4s cubic-bezier(0.25, 0.8, 0.25, 1) forwards';
                } else {
                    card.classList.add('hidden');
                }
            });
        });
    });

    // --- MODAL BACKDROP LIGHTBOX CONTROLS ---
    const lightboxModal = document.getElementById('lightbox');
    const lightboxImageTarget = document.getElementById('lightbox-img');
    const lightboxCloseTrigger = document.querySelector('.lightbox-close');

    if (projectCards.length > 0 && lightboxModal && lightboxImageTarget) {
        projectCards.forEach(card => {
            card.addEventListener('click', () => {
                const embeddedImage = card.querySelector('img');
                if (embeddedImage) {
                    lightboxImageTarget.src = embeddedImage.src;
                    lightboxModal.classList.add('active');
                    document.body.classList.add('no-scroll');
                }
            });
        });

        // Close on dynamic trigger target actions
        if (lightboxCloseTrigger) {
            lightboxCloseTrigger.addEventListener('click', () => {
                lightboxModal.classList.remove('active');
                document.body.classList.remove('no-scroll');
            });
        }

        lightboxModal.addEventListener('click', (event) => {
            if (event.target === lightboxModal) {
                lightboxModal.classList.remove('active');
                document.body.classList.remove('no-scroll');
            }
        });

        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape' && lightboxModal.classList.contains('active')) {
                lightboxModal.classList.remove('active');
                document.body.classList.remove('no-scroll');
            }
        });
    }
});