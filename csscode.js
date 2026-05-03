// Authentication check
document.addEventListener('DOMContentLoaded', function() {
    // Check if user is authenticated
    if (typeof auth !== 'undefined') {
        if (!auth.requireAuth()) {
            return; // Will redirect to login
        }

        // User is authenticated, show welcome message
        const user = auth.getCurrentUser();
        if (user) {
            // Update welcome message with user's name
            const welcomeElement = document.querySelector('h1, .welcome-message, .user-greeting');
            if (welcomeElement) {
                welcomeElement.textContent = `Welcome back, ${user.firstName || user.email}!`;
            }

            // Add logout functionality
            addLogoutButton();
        }
    }
});

// Function to add logout button
function addLogoutButton() {
    // Check if current page is userprofile.html
    const isUserProfilePage = (
        document.title.includes('User Profile') ||
        document.querySelector('.sidebar') !== null ||
        window.location.pathname.includes('userprofile.html')
    );

    // Only add logout button if on user profile page
    if (!isUserProfilePage) {
        return;
    }

    const logoutBtn = document.createElement('button');
    logoutBtn.textContent = 'Logout';
    logoutBtn.className = 'logout-btn';
    logoutBtn.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 8px 16px;
        background: #dc3545;
        color: white;
        border: none;
        border-radius: 4px;
        cursor: pointer;
        z-index: 1000;
    `;

    logoutBtn.addEventListener('click', function() {
        if (typeof auth !== 'undefined') {
            auth.logout();
            alert('Logged out successfully!');
            window.location.href = 'login.html';
        }
    });

    document.body.appendChild(logoutBtn);
}

// Modal functionality
function openModal() {
    console.log('Opening modal...');
    const modal = document.getElementById('coursesModal');
    const body = document.body;

    if (!modal) {
        console.error('Modal element not found!');
        return;
    }

    modal.classList.add('show');
    body.classList.add('modal-open');
    console.log('Modal opened, initializing Swiper...');

    // Initialize Swiper with a simpler, more reliable approach
    initializeSwiper();
}

function initializeSwiper() {
    const modal = document.getElementById('coursesModal');
    if (!modal) {
        console.error('Modal not found!');
        return;
    }

    const swiperContainer = modal.querySelector('.swiper');
    if (!swiperContainer) {
        console.error('Swiper container not found!');
        return;
    }

    // Check if Swiper is loaded
    if (typeof Swiper === 'undefined') {
        console.log('Swiper not loaded yet, retrying in 100ms...');
        setTimeout(initializeSwiper, 100);
        return;
    }

    try {
        // Destroy existing swiper instance if it exists
        if (swiperContainer.swiper) {
            swiperContainer.swiper.destroy();
        }

        const swiper = new Swiper(swiperContainer, {
            loop: true,
            spaceBetween: 20,
            slidesPerView: 1,
            centeredSlides: false,
            speed: 600,
            pagination: {
                el: '.swiper-pagination',
                clickable: true,
                dynamicBullets: true,
                bulletClass: 'swiper-pagination-bullet',
                bulletActiveClass: 'swiper-pagination-bullet-active'
            },
            navigation: {
                nextEl: '.swiper-button-next',
                prevEl: '.swiper-button-prev',
            },
            on: {
                init: function() {
                    console.log('Swiper initialized successfully with', this.slides.length, 'slides');
                },
                slideChange: function() {
                    console.log('Slide changed to:', this.activeIndex);
                }
            }
        });

        console.log('Swiper instance created successfully');
    } catch (error) {
        console.error('Error initializing Swiper:', error);
    }
}

function closeModal() {
    const modal = document.getElementById('coursesModal');
    const body = document.body;

    modal.classList.remove('show');
    body.classList.remove('modal-open');
}

// Event listeners
document.addEventListener('DOMContentLoaded', function() {
    const closeBtn = document.getElementById('closeModal');
    const modal = document.getElementById('coursesModal');

    // Close modal when clicking close button
    if (closeBtn) {
        closeBtn.addEventListener('click', closeModal);
    }

    // Close modal when clicking outside modal content
    if (modal) {
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                closeModal();
            }
        });
    }

    // Close modal when pressing ESC key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.classList.contains('show')) {
            closeModal();
        }
    });
});

// Dark mode toggle functionality
window.addEventListener('darkModeToggle', () => {
    const heroImage = document.querySelector('.hero-image');
    const heroTitle = document.querySelector('.hero-details .title');
    const heroSubtitle = document.querySelector('.hero-details .subtitle');
    const heroDescription = document.querySelector('.hero-details .description');

    if (heroImage) {
        heroImage.classList.remove('animate-fadeInUp');
        void heroImage.offsetWidth; // trigger reflow
        heroImage.classList.add('animate-fadeInUp');
    }
    [heroTitle, heroSubtitle, heroDescription].forEach(el => {
        if (el) {
            el.classList.remove('animate-fadeIn');
            void el.offsetWidth; // trigger reflow
            el.classList.add('animate-fadeIn');
        }
    });

    // Animate course images on dark mode toggle
    const courseImages = document.querySelectorAll('.course-section .course-item .course-image');
    courseImages.forEach(img => {
        img.classList.remove('animate-fadeInUp');
        void img.offsetWidth; // trigger reflow
        img.classList.add('animate-fadeInUp');
    });
});

// Animate hero image and text on page load
document.addEventListener('DOMContentLoaded', () => {
    const heroImage = document.querySelector('.hero-image');
    const heroTitle = document.querySelector('.hero-details .title');
    const heroSubtitle = document.querySelector('.hero-details .subtitle');
    const heroDescription = document.querySelector('.hero-details .description');

    if (heroImage) {
        heroImage.classList.add('animate-fadeInUp');
    }
    [heroTitle, heroSubtitle, heroDescription].forEach(el => {
        if (el) {
            el.classList.add('animate-fadeIn');
        }
    });
});

// Animate target section image and text on navigation to id
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function(e) {
        if (this.getAttribute('href').startsWith('#')) {
            const targetId = this.getAttribute('href').substring(1);
            if (targetId) {
                const targetElement = document.getElementById(targetId);
                if (targetElement) {
                    const img = targetElement.querySelector('img');
                    const texts = targetElement.querySelectorAll('h2, h3, p, .text, .description');
                    if (img) {
                        img.classList.remove('animate-fadeInUp');
                        void img.offsetWidth;
                        img.classList.add('animate-fadeInUp');
                    }
                    texts.forEach(el => {
                        el.classList.remove('animate-fadeIn');
                        void el.offsetWidth;
                        el.classList.add('animate-fadeIn');
                    });
                }
            } else {
                // Handle case when href="#" (Home link)
                const heroImage = document.querySelector('.hero-image');
                const heroTitle = document.querySelector('.hero-details .title');
                const heroSubtitle = document.querySelector('.hero-details .subtitle');
                const heroDescription = document.querySelector('.hero-details .description');

                if (heroImage) {
                    heroImage.classList.remove('animate-fadeInUp');
                    void heroImage.offsetWidth;
                    heroImage.classList.add('animate-fadeInUp');
                }
                [heroTitle, heroSubtitle, heroDescription].forEach(el => {
                    if (el) {
                        el.classList.remove('animate-fadeIn');
                        void el.offsetWidth;
                        el.classList.add('animate-fadeIn');
                    }
                });
            }
        }
    });
});

// Menu toggle functionality
const menuOpenButton = document.getElementById('menu-open-button');
const menuCloseButton = document.getElementById('menu-close-button');

if (menuOpenButton) {
    menuOpenButton.addEventListener('click', () => {
        document.body.classList.add('show-mobile-menu');
    });
}

if (menuCloseButton) {
    menuCloseButton.addEventListener('click', () => {
        document.body.classList.remove('show-mobile-menu');
    });
}

// Animate sections on scroll into view using Intersection Observer
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observerCallback = (entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const targetElement = entry.target;
            const img = targetElement.querySelector('img');
            const texts = targetElement.querySelectorAll('h2, h3, p, .text, .description');
            if (img) {
                img.classList.add('animate-fadeInUp');
            }
            texts.forEach(el => {
                el.classList.add('animate-fadeIn');
            });
            observer.unobserve(targetElement);
        }
    });
};

const observer = new IntersectionObserver(observerCallback, observerOptions);

// Observe sections with ids that have images and text to animate
document.querySelectorAll('section[id]').forEach(section => {
    observer.observe(section);
});

// Additionally observe course items for animation of course images
document.querySelectorAll('.course-section .course-item').forEach(courseItem => {
    observer.observe(courseItem);
});

// Side Panel Functionality
document.addEventListener('DOMContentLoaded', function() {
    const sidePanelToggle = document.getElementById('sidePanelToggle');
    const sidePanel = document.getElementById('sidePanel');
    const closeSidePanel = document.getElementById('closeSidePanel');
    const codeEditorRedirect = document.getElementById('codeEditorRedirect');

    // Toggle side panel
    if (sidePanelToggle) {
        sidePanelToggle.addEventListener('click', function() {
            sidePanel.classList.toggle('open');
        });
    }

    // Close side panel
    if (closeSidePanel) {
        closeSidePanel.addEventListener('click', function() {
            sidePanel.classList.remove('open');
        });
    }

    // Redirect to code editor
    if (codeEditorRedirect) {
        codeEditorRedirect.addEventListener('click', function() {
            // Redirect to the code editor file in prototype G5 folder
            window.location.href = 'code editor.html';
        });
    }

    // Close side panel when clicking outside
    document.addEventListener('click', function(e) {
        if (sidePanel && sidePanel.classList.contains('open') &&
            !sidePanel.contains(e.target) &&
            e.target !== sidePanelToggle &&
            !sidePanelToggle.contains(e.target)) {
            sidePanel.classList.remove('open');
        }
    });

    // Close side panel on ESC key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && sidePanel && sidePanel.classList.contains('open')) {
            sidePanel.classList.remove('open');
        }
    });
});