document.addEventListener('DOMContentLoaded', function() {
    // Get all elements
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');
    const scrollIndicator = document.getElementById('scrollIndicator');
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');
    const logo = document.querySelector('.logo');

    // Logo click - scroll to top
    logo.onclick = function() {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    // Navigation link clicks
    navLinks.forEach(function(link) {
        link.onclick = function(e) {
            e.preventDefault();
            
            // Get target section ID
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                // Calculate offset position
                const offsetTop = targetSection.offsetTop - 70;
                
                // Smooth scroll to section
                window.scrollTo({ 
                    top: offsetTop, 
                    behavior: 'smooth' 
                });
                
                // Update active states
                navLinks.forEach(l => l.classList.remove('active'));
                this.classList.add('active');
                
                // Close mobile menu
                navMenu.classList.remove('active');
            }
        };
    });

    // Scroll effects
    window.onscroll = function() {
        // Toggle scrolled class on navbar
        navbar.classList.toggle('scrolled', window.scrollY > 50);
        
        // Update progress bar
        const winScroll = document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        scrollIndicator.style.width = (winScroll / height * 100) + '%';
        
        // Update active section in navigation
        let current = 'home';
        sections.forEach(section => {
            if (window.scrollY >= section.offsetTop - 200) {
                current = section.id;
            }
        });
        
        navLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === '#' + current);
        });
    };

    // Mobile menu toggle
    if (menuToggle) {
        menuToggle.onclick = function() {
            navMenu.classList.toggle('active');
        };
    }

    // Close mobile menu when clicking outside
    document.onclick = function(e) {
        if (!navbar.contains(e.target)) {
            navMenu.classList.remove('active');
        }
    };

    // CTA button - scroll to courses
    const ctaButton = document.querySelector('.cta-button');
    if (ctaButton) {
        ctaButton.onclick = function(e) {
            e.preventDefault();
            const coursesSection = document.getElementById('courses');
            if (coursesSection) {
                window.scrollTo({
                    top: coursesSection.offsetTop - 70,
                    behavior: 'smooth'
                });
            }
        };
    }

    // Enroll buttons - scroll to enrollment section
    document.querySelectorAll('.enroll-btn').forEach(btn => {
        btn.onclick = function(e) {
            e.preventDefault();
            const enrollSection = document.getElementById('enroll');
            if (enrollSection) {
                window.scrollTo({
                    top: enrollSection.offsetTop - 70,
                    behavior: 'smooth'
                });
            }
        };
    });

    // Star rating system
    const stars = document.querySelectorAll('.star');
    const ratingInput = document.getElementById('rating');
    let selectedRating = 0;

    stars.forEach((star, index) => {
        // Click to select rating
        star.onclick = function() {
            selectedRating = index + 1;
            ratingInput.value = selectedRating;
            updateStars(selectedRating);
        };
        
        // Hover to preview rating
        star.onmouseenter = function() {
            updateStars(index + 1);
        };
    });

    // Reset stars on mouse leave
    document.getElementById('ratingStars').onmouseleave = function() {
        updateStars(selectedRating);
    };

    // Update star display
    function updateStars(rating) {
        stars.forEach((star, index) => {
            star.classList.toggle('active', index < rating);
        });
    }

    // Enrollment form submission
    document.getElementById('enrollmentForm').onsubmit = function(e) {
        e.preventDefault();
        
        // Show success message
        document.getElementById('enrollSuccess').classList.add('show');
        
        // Reset form
        this.reset();
        
        // Hide success message after 5 seconds
        setTimeout(() => {
            document.getElementById('enrollSuccess').classList.remove('show');
        }, 5000);
    };

    // Contact form submission
    document.getElementById('contactForm').onsubmit = function(e) {
        e.preventDefault();
        
        // Show success message
        document.getElementById('contactSuccess').classList.add('show');
        
        // Reset form
        this.reset();
        
        // Hide success message after 5 seconds
        setTimeout(() => {
            document.getElementById('contactSuccess').classList.remove('show');
        }, 5000);
    };

    // Feedback form submission
    document.getElementById('feedbackForm').onsubmit = function(e) {
        e.preventDefault();
        
        // Check if rating is selected
        if (selectedRating === 0) {
            alert('Please select a rating before submitting!');
            return;
        }
        
        // Show success message
        document.getElementById('feedbackSuccess').classList.add('show');
        
        // Reset form and rating
        this.reset();
        selectedRating = 0;
        updateStars(0);
        
        // Hide success message after 5 seconds
        setTimeout(() => {
            document.getElementById('feedbackSuccess').classList.remove('show');
        }, 5000);
    };

    // Set initial active link
    navLinks[0].classList.add('active');
    
    console.log('Webtron website loaded successfully!');
});
