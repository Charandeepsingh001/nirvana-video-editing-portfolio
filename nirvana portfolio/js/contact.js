// Contact Form Handling with Formspree
const contactForm = document.getElementById('contact-form');
const formMessage = document.getElementById('form-message');

if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // Show loading state
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span class="loading"></span> Sending...';
        
        try {
            // Submit to Formspree
            const formData = new FormData(contactForm);
            
            const response = await fetch(contactForm.action, {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            });
            
            if (response.ok) {
                // Show success message
                formMessage.className = 'mt-4 text-center text-green-400 bg-green-900/20 p-4 rounded-lg';
                formMessage.textContent = '✓ Message sent successfully! I\'ll get back to you within 24 hours.';
                formMessage.classList.remove('hidden');
                
                // Reset form
                contactForm.reset();
                
                // Animate success
                gsap.from(formMessage, {
                    opacity: 0,
                    y: -10,
                    duration: 0.5
                });
            } else {
                throw new Error('Form submission failed');
            }
            
        } catch (error) {
            // Show error message
            formMessage.className = 'mt-4 text-center text-red-400 bg-red-900/20 p-4 rounded-lg';
            formMessage.textContent = '✗ Something went wrong. Please try again or contact me directly via email.';
            formMessage.classList.remove('hidden');
            
            gsap.from(formMessage, {
                opacity: 0,
                y: -10,
                duration: 0.5
            });
        } finally {
            // Reset button
            submitBtn.disabled = false;
            submitBtn.textContent = originalText;
            
            // Hide message after 5 seconds
            setTimeout(() => {
                gsap.to(formMessage, {
                    opacity: 0,
                    duration: 0.5,
                    onComplete: () => {
                        formMessage.classList.add('hidden');
                    }
                });
            }, 5000);
        }
    });
}

// Form field animations
const formFields = document.querySelectorAll('input, select, textarea');
formFields.forEach(field => {
    field.addEventListener('focus', function() {
        gsap.to(this, {
            scale: 1.02,
            duration: 0.3,
            ease: 'power2.out'
        });
    });
    
    field.addEventListener('blur', function() {
        gsap.to(this, {
            scale: 1,
            duration: 0.3,
            ease: 'power2.out'
        });
    });
});

// Animate contact cards on load
window.addEventListener('load', () => {
    const contactCards = document.querySelectorAll('.glass-effect');
    contactCards.forEach((card, index) => {
        gsap.from(card, {
            opacity: 0,
            y: 30,
            duration: 0.6,
            delay: index * 0.1
        });
    });
});
