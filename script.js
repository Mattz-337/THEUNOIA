// ===== NAVBAR SCROLL EFFECT =====
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

// Add scroll effect to navbar
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile menu toggle
navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navToggle.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
        navToggle.classList.remove('active');
        navMenu.classList.remove('active');
    }
});

// ===== SMOOTH SCROLL & INTERSECTION OBSERVER =====
document.addEventListener('DOMContentLoaded', function() {
    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add visible class to the section
                entry.target.classList.add('visible');
                
                // Find all animated elements within the section
                const animatedElements = entry.target.querySelectorAll('.fade-in-up, .fade-in-left, .fade-in-right');
                
                animatedElements.forEach((element, index) => {
                    // Add a small delay for staggered animations
                    setTimeout(() => {
                        element.classList.add('visible');
                    }, index * 100);
                });
            }
        });
    }, observerOptions);

    // Observe all sections
    document.querySelectorAll('.section').forEach(section => {
        observer.observe(section);
    });

    // Trigger animations for the first section immediately
    const firstSection = document.querySelector('.section-1');
    if (firstSection) {
        setTimeout(() => {
            firstSection.classList.add('visible');
            const animatedElements = firstSection.querySelectorAll('.fade-in-up, .fade-in-left, .fade-in-right');
            animatedElements.forEach((element, index) => {
                setTimeout(() => {
                    element.classList.add('visible');
                }, index * 150);
            });
        }, 300);
    }

    // Update current section on scroll
    let currentSection = 0;
    const sections = document.querySelectorAll('.section');
    
    window.addEventListener('scroll', () => {
        const scrollPosition = window.scrollY + window.innerHeight / 2;
        sections.forEach((section, index) => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                currentSection = index;
            }
        });
    });
});

// ===== SECTION 3: STRENGTH IN NUMBERS SLIDER (FORMERLY SECTION 1) =====
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const totalSlides = slides.length;

function changeSlide(direction) {
    // Remove active class from current slide
    slides[currentSlide].classList.remove('active-slide');
    
    // Calculate new slide index
    currentSlide += direction;
    
    // Loop around if at beginning or end
    if (currentSlide < 0) {
        currentSlide = totalSlides - 1;
    } else if (currentSlide >= totalSlides) {
        currentSlide = 0;
    }
    
    // Add active class to new slide
    slides[currentSlide].classList.add('active-slide');
    
    // Re-trigger animations for the new slide
    const animatedElements = slides[currentSlide].querySelectorAll('.fade-in-up, .fade-in-left, .fade-in-right');
    animatedElements.forEach(element => {
        element.classList.remove('visible');
    });
    
    setTimeout(() => {
        animatedElements.forEach((element, index) => {
            setTimeout(() => {
                element.classList.add('visible');
            }, index * 100);
        });
    }, 100);
    
    // Add animation effect
    slides[currentSlide].style.transform = direction > 0 ? 'translateX(100px)' : 'translateX(-100px)';
    setTimeout(() => {
        slides[currentSlide].style.transform = 'translateX(0)';
    }, 50);
}

// Auto-advance slides
let slideInterval = setInterval(() => {
    changeSlide(1);
}, 6000);

// Reset interval on manual slide change
function resetSlideInterval() {
    clearInterval(slideInterval);
    slideInterval = setInterval(() => {
        changeSlide(1);
    }, 6000);
}

document.querySelector('.prev-arrow')?.addEventListener('click', resetSlideInterval);
document.querySelector('.next-arrow')?.addEventListener('click', resetSlideInterval);

// ===== SECTION 4: KEYNOTE SPEAKERS SLIDER =====
let currentSpeakerSlide = 0;
const speakerSlides = document.querySelectorAll('.speaker-slide');
const totalSpeakerSlides = speakerSlides.length;

function changeSpeakerSlide(direction) {
    // Remove active class from current slide
    speakerSlides[currentSpeakerSlide].classList.remove('active-speaker-slide');
    
    // Calculate new slide index
    currentSpeakerSlide += direction;
    
    // Loop around if at beginning or end
    if (currentSpeakerSlide < 0) {
        currentSpeakerSlide = totalSpeakerSlides - 1;
    } else if (currentSpeakerSlide >= totalSpeakerSlides) {
        currentSpeakerSlide = 0;
    }
    
    // Add active class to new slide
    speakerSlides[currentSpeakerSlide].classList.add('active-speaker-slide');
    
    // Re-trigger animations for the new speaker
    const animatedElements = speakerSlides[currentSpeakerSlide].querySelectorAll('.fade-in-up');
    animatedElements.forEach(element => {
        element.classList.remove('visible');
    });
    
    setTimeout(() => {
        animatedElements.forEach((element, index) => {
            setTimeout(() => {
                element.classList.add('visible');
            }, index * 150);
        });
    }, 100);
    
    // Add animation effect
    speakerSlides[currentSpeakerSlide].style.transform = direction > 0 ? 'translateX(100px)' : 'translateX(-100px)';
    setTimeout(() => {
        speakerSlides[currentSpeakerSlide].style.transform = 'translateX(0)';
    }, 50);
}

// Auto-advance speaker slides
let speakerSlideInterval = setInterval(() => {
    changeSpeakerSlide(1);
}, 7000);

// Reset interval on manual slide change
function resetSpeakerSlideInterval() {
    clearInterval(speakerSlideInterval);
    speakerSlideInterval = setInterval(() => {
        changeSpeakerSlide(1);
    }, 7000);
}

document.querySelector('.prev-arrow-speakers')?.addEventListener('click', resetSpeakerSlideInterval);
document.querySelector('.next-arrow-speakers')?.addEventListener('click', resetSpeakerSlideInterval);

// ===== BUTTON INTERACTIONS =====
document.querySelectorAll('.cta-button, .cta-button-large, .nav-button').forEach(button => {
    button.addEventListener('click', (e) => {
        // Add ripple effect
        const ripple = document.createElement('span');
        ripple.style.position = 'absolute';
        ripple.style.borderRadius = '50%';
        ripple.style.background = 'rgba(255,255,255,0.5)';
        ripple.style.width = ripple.style.height = '100px';
        ripple.style.left = e.clientX - e.target.offsetLeft - 50 + 'px';
        ripple.style.top = e.clientY - e.target.offsetTop - 50 + 'px';
        ripple.style.animation = 'ripple 0.6s ease-out';
        
        button.style.position = 'relative';
        button.style.overflow = 'hidden';
        button.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});

// Add ripple animation to CSS dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        from {
            transform: scale(0);
            opacity: 1;
        }
        to {
            transform: scale(2);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ===== KEYBOARD NAVIGATION =====
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
        const section3 = document.querySelector('.section-3');
        const section4 = document.querySelector('.section-4');
        const rect3 = section3?.getBoundingClientRect();
        const rect4 = section4?.getBoundingClientRect();
        
        if (rect3 && rect3.top < window.innerHeight && rect3.bottom > 0) {
            changeSlide(-1);
            resetSlideInterval();
        } else if (rect4 && rect4.top < window.innerHeight && rect4.bottom > 0) {
            changeSpeakerSlide(-1);
            resetSpeakerSlideInterval();
        }
    } else if (e.key === 'ArrowRight') {
        const section3 = document.querySelector('.section-3');
        const section4 = document.querySelector('.section-4');
        const rect3 = section3?.getBoundingClientRect();
        const rect4 = section4?.getBoundingClientRect();
        
        if (rect3 && rect3.top < window.innerHeight && rect3.bottom > 0) {
            changeSlide(1);
            resetSlideInterval();
        } else if (rect4 && rect4.top < window.innerHeight && rect4.bottom > 0) {
            changeSpeakerSlide(1);
            resetSpeakerSlideInterval();
        }
    }
});

// ===== TOUCH SWIPE SUPPORT FOR MOBILE =====
let touchStartX = 0;
let touchEndX = 0;

document.querySelectorAll('.slider-content, .speakers-slider').forEach(element => {
    element.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    element.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe(element);
    }, { passive: true });
});

function handleSwipe(element) {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;
    
    if (Math.abs(diff) > swipeThreshold) {
        if (element.classList.contains('slider-content')) {
            changeSlide(diff > 0 ? 1 : -1);
            resetSlideInterval();
        } else if (element.classList.contains('speakers-slider')) {
            changeSpeakerSlide(diff > 0 ? 1 : -1);
            resetSpeakerSlideInterval();
        }
    }
}

// ===== LOADING ANIMATION =====
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

console.log('🎨 Creativ Connect 2025 - Website Loaded Successfully!');
console.log('✨ Transparent navbar added with smooth scroll effect!');
