document.addEventListener('DOMContentLoaded', () => {

    /* -----------------------------------------------------------
     * 9. Date and Time Display
     * ----------------------------------------------------------- */
    const datetimeDisplay = document.getElementById('datetime-display');
    function updateDateTime() {
        const now = new Date();
        const options = { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit' };
        datetimeDisplay.textContent = now.toLocaleDateString('en-US', options);
    }
    setInterval(updateDateTime, 1000);
    updateDateTime(); // Initial call

    /* -----------------------------------------------------------
     * 10. Theme Switcher (Light / Dark Mode)
     * ----------------------------------------------------------- */
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.documentElement; // using root for data-theme
    const icon = themeToggle.querySelector('i');

    // Check localStorage for saved theme
    if (localStorage.getItem('theme') === 'dark') {
        body.setAttribute('data-theme', 'dark');
        icon.classList.replace('fa-moon', 'fa-sun');
    }

    themeToggle.addEventListener('click', () => {
        if (body.getAttribute('data-theme') === 'dark') {
            body.removeAttribute('data-theme');
            localStorage.setItem('theme', 'light');
            icon.classList.replace('fa-sun', 'fa-moon');
        } else {
            body.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
            icon.classList.replace('fa-moon', 'fa-sun');
        }
    });

    /* -----------------------------------------------------------
     * 11. Notification Panel Toggle
     * ----------------------------------------------------------- */
    const notifToggle = document.getElementById('notif-toggle');
    const notifPanel = document.getElementById('notif-panel');

    notifToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        notifPanel.classList.toggle('hidden');
    });

    // Close when clicking outside
    document.addEventListener('click', (e) => {
        if (!notifPanel.contains(e.target) && !notifToggle.contains(e.target)) {
            notifPanel.classList.add('hidden');
        }
    });

    /* -----------------------------------------------------------
     * 8. Image/Banner Slider
     * ----------------------------------------------------------- */
    const slides = document.querySelectorAll('.slide');
    const prevBtn = document.getElementById('prevSlide');
    const nextBtn = document.getElementById('nextSlide');
    let currentSlide = 0;

    function showSlide(index) {
        slides.forEach(slide => slide.classList.remove('active'));
        if (index >= slides.length) currentSlide = 0;
        else if (index < 0) currentSlide = slides.length - 1;
        else currentSlide = index;
        
        slides[currentSlide].classList.add('active');
    }

    nextBtn.addEventListener('click', () => showSlide(currentSlide + 1));
    prevBtn.addEventListener('click', () => showSlide(currentSlide - 1));

    // Auto Slide
    setInterval(() => showSlide(currentSlide + 1), 5000);

    /* -----------------------------------------------------------
     * 5. Dynamic Statistics (Number Counters)
     * ----------------------------------------------------------- */
    const counters = document.querySelectorAll('.counter');
    const speed = 100; // The lower the slower

    const animateCounters = () => {
        counters.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            const current = +counter.innerText;
            const increment = target / speed;

            if (current < target) {
                counter.innerText = Math.ceil(current + increment);
                setTimeout(animateCounters, 20);
            } else {
                counter.innerText = target.toLocaleString(); // Add commas
            }
        });
    };
    
    // Using Intersection Observer to trigger counter animation when scrolled into view
    const statsSection = document.getElementById('dashboard');
    const observer = new IntersectionObserver((entries) => {
        if(entries[0].isIntersecting) {
            animateCounters();
            observer.disconnect();
        }
    }, { threshold: 0.5 });
    
    if(statsSection) {
        observer.observe(statsSection);
    }

    /* -----------------------------------------------------------
     * 16. Scroll-to-Top Button
     * ----------------------------------------------------------- */
    const scrollTopBtn = document.getElementById('scrollTopBtn');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            scrollTopBtn.classList.add('show');
        } else {
            scrollTopBtn.classList.remove('show');
        }
    });

    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    /* -----------------------------------------------------------
     * 13. Registration Form Validation
     * ----------------------------------------------------------- */
    const regForm = document.getElementById('regForm');

    regForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Prevent submission until validated
        let isValid = true;

        // Reset errors
        document.querySelectorAll('.error-msg').forEach(msg => msg.textContent = '');

        // 1. Name validation
        const fname = document.getElementById('fname').value.trim();
        if (fname.length < 3) {
            document.getElementById('fnameError').textContent = 'Name must be at least 3 characters.';
            isValid = false;
        }

        // 2. Email validation
        const email = document.getElementById('email').value.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            document.getElementById('emailError').textContent = 'Enter a valid email address.';
            isValid = false;
        }

        // 3. Phone validation
        const phone = document.getElementById('phone').value.trim();
        const phoneRegex = /^\d{10}$/; // Basic 10 digit check
        if (!phoneRegex.test(phone)) {
            document.getElementById('phoneError').textContent = 'Enter a valid 10-digit phone number.';
            isValid = false;
        }

        // 4. Password validation
        const password = document.getElementById('password').value;
        if (password.length < 6) {
            document.getElementById('passwordError').textContent = 'Password must be at least 6 characters.';
            isValid = false;
        }

        // 5. Gender Validation
        const gender = document.querySelector('input[name="gender"]:checked');
        if (!gender) {
            document.getElementById('genderError').textContent = 'Please select your gender.';
            isValid = false;
        }

        // 6. DOB Validation
        const dob = document.getElementById('dob').value;
        if (!dob) {
            document.getElementById('dobError').textContent = 'Please select your date of birth.';
            isValid = false;
        }

        // 7. Address Validation
        const address = document.getElementById('address').value.trim();
        if (address.length < 10) {
            document.getElementById('addressError').textContent = 'Address must be at least 10 characters long.';
            isValid = false;
        }

        if (isValid) {
            alert('Registration Successful! (This is a frontend prototype)');
            regForm.reset();
        }
    });

    /* -----------------------------------------------------------
     * Navigation Active State
     * ----------------------------------------------------------- */
    const navLinks = document.querySelectorAll('.side-nav a, .sidebar-bottom a');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // If it has a hash, we navigate (default behavior is smooth scroll due to CSS)
            if(this.getAttribute('href').startsWith('#')) {
                navLinks.forEach(nav => nav.classList.remove('active'));
                this.classList.add('active');
                
                // For logout/help, we can optionally prevent default if no section exists
                if (this.getAttribute('href') === '#logout' || this.getAttribute('href') === '#help') {
                    e.preventDefault();
                    if(this.getAttribute('href') === '#logout') {
                        alert('Logout clicked');
                    }
                }
            }
        });
    });
});
