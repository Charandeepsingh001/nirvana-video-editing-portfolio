// GSAP Animations
gsap.registerPlugin(ScrollTrigger);

// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });

    // Close mobile menu when clicking a link
    const mobileLinks = mobileMenu.querySelectorAll('a');
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('hidden');
        });
    });
}

// Scroll Animations for Section Titles
const observerOptions = {
    threshold: 0.2,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe section titles
document.querySelectorAll('.section-title').forEach(title => {
    observer.observe(title);
});

// Observe portfolio items - only animate on portfolio page, not home page
const portfolioPage = document.querySelector('.portfolio-page');
if (portfolioPage) {
    document.querySelectorAll('.portfolio-item').forEach((item, index) => {
        gsap.from(item, {
            scrollTrigger: {
                trigger: item,
                start: 'top 80%',
                toggleActions: 'play none none none'
            },
            opacity: 0,
            y: 50,
            duration: 0.6,
            delay: index * 0.1
        });
    });
}

// Observe service cards
document.querySelectorAll('.service-card').forEach((card, index) => {
    gsap.from(card, {
        scrollTrigger: {
            trigger: card,
            start: 'top 80%',
            toggleActions: 'play none none none'
        },
        opacity: 0,
        y: 50,
        duration: 0.6,
        delay: index * 0.15
    });
});

// Observe testimonial cards
document.querySelectorAll('.testimonial-card').forEach((card, index) => {
    gsap.from(card, {
        scrollTrigger: {
            trigger: card,
            start: 'top 80%',
            toggleActions: 'play none none none'
        },
        opacity: 0,
        y: 50,
        duration: 0.6,
        delay: index * 0.15
    });
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Navbar background on scroll
const nav = document.querySelector('nav');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        nav.style.background = 'rgba(17, 24, 39, 0.95)';
    } else {
        nav.style.background = 'rgba(17, 24, 39, 0.8)';
    }
    
    lastScroll = currentScroll;
});

// Lazy loading for images
if ('loading' in HTMLImageElement.prototype) {
    const images = document.querySelectorAll('img[loading="lazy"]');
    images.forEach(img => {
        img.src = img.src;
    });
} else {
    // Fallback for browsers that don't support lazy loading
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/lazysizes/5.3.2/lazysizes.min.js';
    document.body.appendChild(script);
}

// Add hover effect to buttons
document.querySelectorAll('.btn-primary, .btn-secondary').forEach(btn => {
    btn.addEventListener('mouseenter', function() {
        gsap.to(this, {
            scale: 1.05,
            duration: 0.3,
            ease: 'power2.out'
        });
    });
    
    btn.addEventListener('mouseleave', function() {
        gsap.to(this, {
            scale: 1,
            duration: 0.3,
            ease: 'power2.out'
        });
    });
});

// Parallax effect for hero section
const heroSection = document.querySelector('section');
if (heroSection) {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const parallax = heroSection.querySelector('.container');
        if (parallax && scrolled < window.innerHeight) {
            parallax.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
    });
}

// Console message
console.log('%c🎬 Premium Video Editing Portfolio', 'color: #f59e0b; font-size: 20px; font-weight: bold;');
console.log('%cBuilt with passion for nirvana storytelling', 'color: #ef4444; font-size: 14px;');

// Load Featured Video - Simple and Direct
document.addEventListener('DOMContentLoaded', function() {
    const videoThumb = document.getElementById('video-thumb');
    const iframe = document.getElementById('youtube-iframe');
    
    if (videoThumb && iframe) {
        videoThumb.addEventListener('click', function() {
            // Hide thumbnail
            videoThumb.style.opacity = '0';
            setTimeout(function() {
                videoThumb.style.display = 'none';
            }, 300);
            
            // Show and load iframe with your video
            iframe.style.display = 'block';
            iframe.src = 'https://www.youtube.com/embed/_Va3UO6DNE8?si=0i9e8RAsKja_6cVG&autoplay=1';
        });
    }
});


// Video URLs for Selected Work
const workVideos = {
    'video1': 'https://www.youtube.com/embed/QLjuDFHAvck?si=hYUOCmnl7yfucAFv',
    'video2': 'https://www.youtube.com/embed/_Va3UO6DNE8?si=0i9e8RAsKja_6cVG',
    'video3': 'https://www.youtube.com/embed/s8pH5GVEjtg?si=eVMIOETFSY5p-x6y'
};

// Open Selected Work Video Modal
function openWorkVideo(videoId) {
    const modal = document.getElementById('work-video-modal');
    const iframe = document.getElementById('work-modal-video');
    
    if (modal && iframe && workVideos[videoId]) {
        iframe.src = workVideos[videoId] + '&autoplay=1';
        modal.classList.remove('hidden');
        modal.classList.add('flex');
        document.body.style.overflow = 'hidden';
    }
}

// Close Selected Work Video Modal
function closeWorkVideo() {
    const modal = document.getElementById('work-video-modal');
    const iframe = document.getElementById('work-modal-video');
    
    if (modal && iframe) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
        iframe.src = '';
        document.body.style.overflow = 'auto';
    }
}

// Close modal on escape key for work videos
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeWorkVideo();
    }
});
