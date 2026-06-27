document.addEventListener('DOMContentLoaded', () => {

    // 1. Intersection Observer Setup for On-Scroll Entry Animations
    const animationOptions = {
        root: null, // evaluates within the global viewport
        threshold: 0.15, // triggers when 15% of the element is visible
        rootMargin: "0px 0px -50px 0px"
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add the class that forces element into layout view
                entry.target.classList.add('active-reveal');
                // Cease observation of individual node once loaded
                observer.unobserve(entry.target);
            }
        });
    }, animationOptions);

    // Target elements to animate
    const elementsToAnimate = document.querySelectorAll('.scroll-reveal, .scroll-reveal-left, .scroll-reveal-right');
    elementsToAnimate.forEach(element => {
        revealObserver.observe(element);
    });


    // 2. Simple Smooth Title Effect for Interactive Focus Cards
    const cards = document.querySelectorAll('.focus-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            const icon = card.querySelector('.icon-box i');
            if(icon) {
                icon.style.transform = 'scale(1.15) rotate(-5deg)';
                icon.style.transition = 'transform 0.3s ease';
            }
        });
        
        card.addEventListener('mouseleave', () => {
            const icon = card.querySelector('.icon-box i');
            if(icon) {
                icon.style.transform = 'scale(1) rotate(0deg)';
            }
        });
    });
});