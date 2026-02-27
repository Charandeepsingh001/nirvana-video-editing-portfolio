// Portfolio Filtering
const filterButtons = document.querySelectorAll('.filter-btn');
const portfolioItems = document.querySelectorAll('.portfolio-item');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons
        filterButtons.forEach(btn => btn.classList.remove('active'));
        // Add active class to clicked button
        button.classList.add('active');
        
        const filterValue = button.getAttribute('data-filter');
        
        portfolioItems.forEach(item => {
            const categoryAttr = item.getAttribute('data-category');
            const categories = categoryAttr ? categoryAttr.split(' ') : [];
            
            if (filterValue === 'all' || categories.includes(filterValue)) {
                // Show item - use setAttribute to override inline styles
                item.setAttribute('style', 'opacity: 1 !important; visibility: visible !important; display: block !important;');
            } else {
                // Hide item
                item.setAttribute('style', 'display: none !important;');
            }
        });
    });
});

// Video Modal
const videoModal = document.getElementById('video-modal');
const modalVideo = document.getElementById('modal-video');

// Video URLs mapping (replace with actual video URLs)
const videoUrls = {
    'video1': 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    'video2': 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    'video3': 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    'video4': 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    'video5': 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    'video6': 'https://www.youtube.com/embed/dQw4w9WgXcQ'
};

window.openModal = function(videoId) {
    const videoUrl = videoUrls[videoId];
    if (videoUrl) {
        modalVideo.src = videoUrl;
        videoModal.classList.remove('hidden');
        videoModal.classList.add('flex');
        document.body.style.overflow = 'hidden';
        
        // Animate modal
        gsap.from(videoModal, {
            opacity: 0,
            duration: 0.3
        });
        
        gsap.from(videoModal.querySelector('.max-w-5xl'), {
            scale: 0.9,
            duration: 0.3,
            delay: 0.1
        });
    }
};

window.closeModal = function() {
    gsap.to(videoModal, {
        opacity: 0,
        duration: 0.3,
        onComplete: () => {
            videoModal.classList.add('hidden');
            videoModal.classList.remove('flex');
            modalVideo.src = '';
            document.body.style.overflow = 'auto';
        }
    });
};

// Close modal on escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !videoModal.classList.contains('hidden')) {
        closeModal();
    }
});

// Close modal when clicking outside
videoModal?.addEventListener('click', (e) => {
    if (e.target === videoModal) {
        closeModal();
    }
});

// Animate portfolio items on load (disabled for embedded videos)
window.addEventListener('load', () => {
    portfolioItems.forEach((item, index) => {
        // Only animate items with thumbnails, not embedded videos
        if (!item.querySelector('iframe')) {
            gsap.from(item, {
                opacity: 0,
                y: 50,
                duration: 0.6,
                delay: index * 0.1
            });
        }
    });
});
