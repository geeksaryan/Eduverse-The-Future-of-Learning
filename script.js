gsap.registerPlugin(ScrollTrigger);

// Header and Mobile Menu
const navbar = document.getElementById('navbar');
const hamburgerBtn = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');
const closeMobileMenuBtn = document.getElementById('close-mobile-menu');
const mainContent = document.getElementById('main-content');
const curriculumPagesContainer = document.getElementById('curriculum-pages');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('shadow-md');
    } else {
        navbar.classList.remove('shadow-md');
    }
});

hamburgerBtn.addEventListener('click', () => {
    mobileMenu.classList.remove('hidden');
    gsap.fromTo(mobileMenu, { opacity: 0, y: -50 }, { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" });
    gsap.from('.mobile-nav-link', {
        opacity: 0,
        y: 20,
        stagger: 0.1,
        duration: 0.4,
        ease: "power2.out",
        delay: 0.2
    });
});

closeMobileMenuBtn.addEventListener('click', () => {
    gsap.to(mobileMenu, { opacity: 0, y: -50, duration: 0.5, ease: "power2.in", onComplete: () => {
        mobileMenu.classList.add('hidden');
    }});
});

// Smooth scroll to sections for nav links
const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        const targetId = link.getAttribute('href');
        if (targetId.startsWith('#')) {
            e.preventDefault();
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({ behavior: 'smooth' });
            }
            if (!mobileMenu.classList.contains('hidden')) {
                gsap.to(mobileMenu, { opacity: 0, y: -50, duration: 0.5, ease: "power2.in", onComplete: () => {
                    mobileMenu.classList.add('hidden');
                }});
            }
        }
    });
});


// Hero Section Animations
gsap.from('.hero-text', {
    y: 50,
    opacity: 0,
    stagger: 0.2,
    duration: 0.8,
    ease: "power3.out"
});

// Animate 3D-like SVG on scroll
gsap.to('#circle-1', {
    scrollTrigger: {
        trigger: '#hero',
        start: 'top top',
        end: 'bottom top',
        scrub: true,
    },
    x: '20%',
    y: '-50%',
    scale: 2,
    rotation: 360,
    ease: 'none'
});

gsap.to('#rect-1', {
    scrollTrigger: {
        trigger: '#hero',
        start: 'top top',
        end: 'bottom top',
        scrub: true,
    },
    x: '-30%',
    y: '50%',
    rotation: -360,
    ease: 'none'
});

gsap.to('#poly-1', {
    scrollTrigger: {
        trigger: '#hero',
        start: 'top top',
        end: 'bottom top',
        scrub: true,
    },
    x: '10%',
    y: '20%',
    scale: 1.8,
    rotation: 180,
    ease: 'none'
});

gsap.to('#path-1', {
    scrollTrigger: {
        trigger: '#hero',
        start: 'top top',
        end: 'bottom top',
        scrub: true,
    },
    y: '-50%',
    scale: 1.5,
    rotation: 20,
    strokeDasharray: '200 500',
    ease: 'none'
});

// Scroll-triggered section reveals
gsap.utils.toArray('.section-title, .feature-card, .course-card, .community-content, .community-image, .faq-item, .resource-card, .contact-form, #doubt-connect').forEach(element => {
    gsap.from(element, {
        opacity: 0,
        y: 50,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: {
            trigger: element,
            start: "top 80%",
            toggleActions: "play none none none"
        }
    });
});

// Community image parallax effect
gsap.to('.community-img', {
    yPercent: -10,
    ease: 'none',
    scrollTrigger: {
        trigger: '#community',
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
    }
});

// Testimonials Slider
const sliderContent = document.getElementById('slider-content');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const testimonials = document.querySelectorAll('#slider-content > div');

let currentIndex = 0;
const totalTestimonials = testimonials.length;

const updateSlider = () => {
    const offset = -currentIndex * 100;
    gsap.to(sliderContent, { x: `${offset}%`, duration: 0.5, ease: "power2.inOut" });
};

prevBtn.addEventListener('click', () => {
    currentIndex = (currentIndex > 0) ? currentIndex - 1 : totalTestimonials - 1;
    updateSlider();
});

nextBtn.addEventListener('click', () => {
    currentIndex = (currentIndex < totalTestimonials - 1) ? currentIndex + 1 : 0;
    updateSlider();
});

// FAQ Accordion
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');
    const icon = item.querySelector('i');

    question.addEventListener('click', () => {
        const isOpen = answer.style.maxHeight !== '0px' && answer.style.maxHeight !== '';

        if (isOpen) {
            gsap.to(answer, { maxHeight: 0, paddingBottom: 0, duration: 0.5, ease: "power2.inOut" });
            gsap.to(icon, { rotation: 0, duration: 0.3 });
        } else {
            document.querySelectorAll('.faq-answer').forEach(ans => {
                if (ans !== answer && ans.style.maxHeight !== '0px' && ans.style.maxHeight !== '') {
                    gsap.to(ans, { maxHeight: 0, paddingBottom: 0, duration: 0.5 });
                    gsap.to(ans.previousElementSibling.querySelector('i'), { rotation: 0, duration: 0.3 });
                }
            });
            gsap.set(answer, { paddingBottom: '1.5rem' });
            gsap.to(answer, { maxHeight: answer.scrollHeight + 'px', duration: 0.5, ease: "power2.inOut" });
            gsap.to(icon, { rotation: 180, duration: 0.3 });
        }
    });
});

// Login/Signup Modal
const loginBtn = document.getElementById('login-btn');
const authModal = document.getElementById('auth-modal');
const closeModalBtn = document.getElementById('close-modal');
const modalContent = document.querySelector('.auth-modal-content');

loginBtn.addEventListener('click', () => {
    authModal.classList.remove('hidden');
    gsap.fromTo(authModal, { opacity: 0 }, { opacity: 1, duration: 0.3 });
    gsap.fromTo(modalContent, { scale: 0.95 }, { scale: 1, duration: 0.3, ease: 'back.out(1.7)' });
});

closeModalBtn.addEventListener('click', () => {
    gsap.to(authModal, { opacity: 0, duration: 0.3, onComplete: () => {
        authModal.classList.add('hidden');
    }});
});

authModal.addEventListener('click', (e) => {
    if (e.target === authModal) {
        gsap.to(authModal, { opacity: 0, duration: 0.3, onComplete: () => {
            authModal.classList.add('hidden');
        }});
    }
});

// Course Curriculum Page Toggle
const viewCurriculumButtons = document.querySelectorAll('.view-curriculum-btn');
const curriculumPages = document.querySelectorAll('#curriculum-pages section');
const backButtons = document.querySelectorAll('.back-btn');

viewCurriculumButtons.forEach(button => {
    button.addEventListener('click', () => {
        const courseId = button.dataset.course;
        mainContent.classList.add('hidden');
        curriculumPagesContainer.classList.remove('hidden');
        
        curriculumPages.forEach(page => {
            if (page.id === `curriculum-${courseId}`) {
                page.style.display = 'block';
                window.scrollTo({ top: 0, behavior: 'smooth' });
                gsap.from(page, { opacity: 0, y: 50, duration: 0.8, ease: "power2.out" });
            } else {
                page.style.display = 'none';
            }
        });
    });
});

backButtons.forEach(button => {
    button.addEventListener('click', () => {
        curriculumPagesContainer.classList.add('hidden');
        mainContent.classList.remove('hidden');
        const coursesSection = document.getElementById('courses');
        if (coursesSection) {
            coursesSection.scrollIntoView({ behavior: 'smooth' });
        }
    });
});