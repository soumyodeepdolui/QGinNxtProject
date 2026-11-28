
    // --- Element References ---
    const hamburgerBtn = document.getElementById("hamburger-btn");
    const mobileMenu = document.getElementById("mobile-menu");
    const closeMenuBtn = document.getElementById("close-menu-btn");
    const mobileMenuLinks = mobileMenu.querySelectorAll("a");
    const animatedElements = document.querySelectorAll('.animated-element');
    const contactForm = document.getElementById('contactForm');

    // --- Core Functions ---
    function toggleMobileMenu() {
        mobileMenu.classList.toggle("hidden");
    }

    function revealElements() {
        animatedElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            if (elementTop < window.innerHeight - 100) {
                element.classList.add('show');
            }
        });
    }

    // --- Single DOMContentLoaded Listener ---
    document.addEventListener('DOMContentLoaded', () => {
        // --- Setup Basic Event Listeners ---
        hamburgerBtn.addEventListener("click", toggleMobileMenu);
        closeMenuBtn.addEventListener("click", toggleMobileMenu);
        mobileMenuLinks.forEach(link => {
            // Close menu when any link except login/get started is clicked
            if (!link.classList.contains('login-link') && link.id !== 'mobile-get-started') {
                 link.addEventListener("click", toggleMobileMenu);
            }
        });
        
        document.addEventListener('click', (event) => {
             // Close menu if clicked outside
            if (!mobileMenu.classList.contains('hidden') && !mobileMenu.contains(event.target) && event.target !== hamburgerBtn && !hamburgerBtn.contains(event.target)) {
                toggleMobileMenu();
            }
        });

        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const targetId = this.getAttribute('href');
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    targetElement.scrollIntoView({ behavior: 'smooth' });
                }
            });
        });

        if (contactForm) {
            contactForm.addEventListener('submit', async function(event) {
                event.preventDefault();
                const formData = new FormData(contactForm);
                const params = new URLSearchParams(formData);
                const submitButton = contactForm.querySelector('button[type="submit"]');
                const originalButtonText = submitButton.textContent;
                submitButton.textContent = 'Sending...';
                submitButton.disabled = true;
    
                try {
                    const targetUrl = `${contactForm.action}?${params.toString()}`;
                    const response = await fetch(targetUrl, {
                        method: contactForm.method,
                    });
    
                    let responseMessage;
                    if (response.ok) {
                        responseMessage = await response.text();
                        // Replace alert with a more user-friendly notification if possible
                        alert('Success: ' + responseMessage); 
                        contactForm.reset();
                    } else {
                        responseMessage = await response.text();
                         // Replace alert
                        alert('Error: ' + (responseMessage || response.statusText || 'An unexpected error occurred.'));
                    }
                } catch (error) {
                    console.error('Network or fetch error:', error);
                    // Replace alert
                    alert('A network error occurred. Please try again later.');
                } finally {
                    submitButton.textContent = originalButtonText;
                    submitButton.disabled = false;
                }
            });
        }
        
        // --- DYNAMIC UI based on Login Status ---
        const token = localStorage.getItem('jwtToken');
        const getStartedLi = document.getElementById('get-started-li');
        const dashboardLinkContainer = document.getElementById('dashboard-link-container');
        const mobileDashboardLinkContainer = document.getElementById('mobile-dashboard-link-container'); // Mobile dashboard link
        const userMenuContainer = document.getElementById('userMenuContainer');
        const tryQginFreeBtn = document.getElementById('try-qgin-free');
        const mobileGetStartedLink = document.getElementById('mobile-get-started');

        if (token) {
            
            // This function fetches user details and populates the dropdown
            const fetchUserDetails = async () => {
                try {
                    const response = await fetch('https://qgin-backend-141088511442.asia-south1.run.app/userdetails', { // API call to your endpoint
                        method: 'GET',
                        headers: {
                            'Content-Type': 'application/json',
                            'Authorization': `Bearer ${token}` // Send the token for auth
                        }
                    });

                    if (response.ok) {
                        const userData = await response.json(); 
                        const nameEl = document.getElementById('profile-name');
                        const emailEl = document.getElementById('profile-email');
                        const contactEl = document.getElementById('profile-contact');
                        const dobEl = document.getElementById('profile-dob');
                        const creditsEl = document.getElementById('profile-credits');

                        if (nameEl) nameEl.textContent = userData.name || 'N/A';
                        if (emailEl) emailEl.textContent = userData.email || 'N/A';
                        if (contactEl) contactEl.textContent = userData.contact || 'N/A';
                        if (dobEl) dobEl.textContent = userData.dob || 'N/A';
                        if (creditsEl) creditsEl.textContent = userData.credits !== undefined ? userData.credits : 'N/A';
                    
                    } else {
                        console.error('Failed to fetch user details:', response.status);
                        if (response.status === 401 || response.status === 403) {
                            localStorage.removeItem('jwtToken');
                            window.location.reload();
                        } else {
                            document.getElementById('profile-name').textContent = 'Error loading profile';
                        }
                    }
                } catch (error) {
                    console.error('Error fetching user details:', error);
                    document.getElementById('profile-name').textContent = 'Network error';
                }
            };

            // --- User is Logged In ---
            if (getStartedLi) getStartedLi.classList.add('hidden'); // Hide desktop Get Started
            if (dashboardLinkContainer) dashboardLinkContainer.classList.remove('hidden'); // Show desktop Dashboard
            if (mobileDashboardLinkContainer) mobileDashboardLinkContainer.classList.remove('hidden'); // Show mobile Dashboard
            if (userMenuContainer) userMenuContainer.classList.remove('hidden'); // Show User Menu Icon

            fetchUserDetails(); // Load user details

            if (tryQginFreeBtn) {
                tryQginFreeBtn.textContent = 'Create a Paper';
                tryQginFreeBtn.href = '/prompt';
            }
            
            if (mobileGetStartedLink) {
                mobileGetStartedLink.textContent = 'Create a Paper'; // Change mobile button text
                mobileGetStartedLink.href = '/prompt'; // Change mobile button link
                mobileGetStartedLink.classList.remove('login-link'); // Remove class if it affects click behavior
            }

            // Setup User Menu Dropdown Interactions
            const userMenuButton = document.getElementById('userMenuButton');
            const userDropdown = document.getElementById('userDropdown');
            const logoutButton = document.getElementById('logoutButton');
            let hideDropdownTimeout;

            if (userMenuContainer && userDropdown && userMenuButton) {
                const showDropdown = () => { clearTimeout(hideDropdownTimeout); userDropdown.classList.remove('hidden'); };
                const startHideDropdownTimer = () => { hideDropdownTimeout = setTimeout(() => userDropdown.classList.add('hidden'), 200); };
                userMenuContainer.addEventListener('mouseenter', showDropdown);
                userMenuContainer.addEventListener('mouseleave', startHideDropdownTimer);
                userMenuButton.addEventListener('click', (event) => { event.stopPropagation(); userDropdown.classList.toggle('hidden'); });
                document.addEventListener('click', (event) => { if (!userMenuContainer.contains(event.target)) { userDropdown.classList.add('hidden'); }});
            }

            if(logoutButton) {
                logoutButton.addEventListener('click', (e) => {
                    e.preventDefault();
                    localStorage.removeItem('jwtToken');
                    window.location.reload();
                });
            }
        } else {
             // --- User is Logged Out ---
             if (getStartedLi) getStartedLi.classList.remove('hidden'); // Show desktop Get Started
             if (dashboardLinkContainer) dashboardLinkContainer.classList.add('hidden'); // Hide desktop Dashboard
             if (mobileDashboardLinkContainer) mobileDashboardLinkContainer.classList.add('hidden'); // Hide mobile Dashboard
             if (userMenuContainer) userMenuContainer.classList.add('hidden'); // Hide User Menu Icon
             
             if (mobileGetStartedLink) {
                 mobileGetStartedLink.textContent = 'Get Started'; // Ensure mobile button says Get Started
                 mobileGetStartedLink.href = '/login'; // Ensure mobile button links to Login
                 mobileGetStartedLink.classList.add('login-link');
             }
             if (tryQginFreeBtn) {
                 tryQginFreeBtn.textContent = 'Try QGin Free';
                 tryQginFreeBtn.href = '/login';
             }
        }

        // --- Initial Animations ---
        revealElements();
        window.addEventListener('scroll', revealElements);
    });

