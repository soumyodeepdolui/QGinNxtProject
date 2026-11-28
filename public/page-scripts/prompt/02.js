
    // --- Run on page load ---
    document.addEventListener('DOMContentLoaded', () => {
        // --- START: Added new element refs ---
        const hamburgerBtn = document.getElementById("hamburger-btn");
        const mobileMenu = document.getElementById("mobile-menu");
        const closeMenuBtn = document.getElementById("close-menu-btn");
        if (mobileMenu) { // Check if mobileMenu exists before querying links
            const mobileMenuLinks = mobileMenu.querySelectorAll("a");
            if (mobileMenuLinks) {
                mobileMenuLinks.forEach(link => {
                    link.addEventListener("click", toggleMobileMenu);
                });
            }
        }
        // --- END: Added new element refs ---

        checkLoginStatus(); // Check login state on load

        // --- START: Added mobile menu logic ---
        if (hamburgerBtn) hamburgerBtn.addEventListener("click", toggleMobileMenu);
        if (closeMenuBtn) closeMenuBtn.addEventListener("click", toggleMobileMenu);
        
        document.addEventListener('click', (event) => {
            if (mobileMenu && !mobileMenu.classList.contains('hidden') && !mobileMenu.contains(event.target) && event.target !== hamburgerBtn) {
                toggleMobileMenu();
            }
        });
        // --- END: Added mobile menu logic ---
    });

    // --- START: Added mobile menu function ---
    function toggleMobileMenu() {
        const mobileMenu = document.getElementById("mobile-menu");
        if (mobileMenu) mobileMenu.classList.toggle("hidden");
    }
    // --- END: Added mobile menu function ---

    // --- START: ADDED checkLoginStatus ---
    function checkLoginStatus() {
        const token = localStorage.getItem('jwtToken');
        const navButton = document.getElementById('nav-action-button');
        const userMenuContainer = document.getElementById('userMenuContainer');

        if (token) {
            // User is logged in
            if (navButton) navButton.classList.add('hidden');
            if (userMenuContainer) userMenuContainer.classList.remove('hidden');
            
            fetchUserDetails(); // Fetch details
            
            // Setup dropdown listeners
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
                    window.location.reload(); // Reload to reset state
                });
            }

        } else {
            // User is logged out
            if (navButton) navButton.classList.remove('hidden');
            if (userMenuContainer) userMenuContainer.classList.add('hidden');
        }
    }
    // --- END: ADDED checkLoginStatus ---

    // --- START: ADDED fetchUserDetails ---
    async function fetchUserDetails() {
        try {
            // Use the specified localhost endpoint and the existing authenticatedFetch utility
            const response = await authenticatedFetch('https://qgin-backend-141088511442.asia-south1.run.app/userdetails'); 
            
            if (response.ok) {
                const userData = await response.json(); 
                // userData = { name: "...", email: "...", dob: "...", contact: "...", credits: 100 }

                // Populate the dropdown fields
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
                // Error is handled by authenticatedFetch (401) or we show a generic message
                console.error('Failed to fetch user details:', response.status);
                const nameEl = document.getElementById('profile-name');
                if (nameEl) nameEl.textContent = 'Error loading profile';
            }
        } catch (error) {
            // This catch is for network errors or if authenticatedFetch throws (e.g., on 401)
            if (error.message !== 'User is not authenticated') {
                console.error('Error fetching user details:', error);
                const nameEl = document.getElementById('profile-name');
                if (nameEl) nameEl.textContent = 'Network error';
            }
        }
    }
    // --- END: ADDED fetchUserDetails ---

    // --- JWT Reusable Authenticated Fetch Function ---
    async function authenticatedFetch(url, options = {}) {
      const token = localStorage.getItem('jwtToken');
      
      // The body for this form is x-www-form-urlencoded, so Content-Type is not set to application/json
      const headers = { ...options.headers };

      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }

      const fetchOptions = { ...options, headers };
      const response = await fetch(url, fetchOptions);

      if (response.status === 401) {
        localStorage.removeItem('jwtToken');
        window.location.href = '/login';
        throw new Error('User is not authenticated');
      }

      return response;
    }

    document.getElementById('myForm').addEventListener('submit', async (event) => {
        event.preventDefault();

        const submitButton = document.getElementById('submit-button');
        const loader = document.getElementById('loader');
        const errorMessageEl = document.getElementById('error-message'); // Get error element

        // Reset UI state
        submitButton.disabled = true;
        submitButton.style.opacity = '0.7';
        loader.style.display = 'block';
        errorMessageEl.classList.add('hidden');
        errorMessageEl.textContent = '';


        const form = event.target;
        const formData = new FormData(form);
        const promptData = Object.fromEntries(formData.entries());

        try {
            const response = await authenticatedFetch('https://qgin-backend-141088511442.asia-south1.run.app/fetch', {
                method: 'POST',
                body: new URLSearchParams(formData), // FormData is sent as x-www-form-urlencoded
            });

            // --- NEW: Handle 402 Payment Required ---
            if (response.status === 402) {
                const errorBody = await response.json(); // Your server sends a Map, which is JSON
                const serverMessage = errorBody.error || "Insufficient credits. Please purchase a plan.";
                
                let countdown = 5;
                errorMessageEl.textContent = `${serverMessage} Redirecting to pricing in ${countdown}s...`;
                errorMessageEl.classList.remove('hidden');

                const countdownInterval = setInterval(() => {
                    countdown--;
                    if (countdown <= 0) {
                        clearInterval(countdownInterval);
                        window.location.href = '/pricing'; // Redirect to pricing
                    } else {
                        errorMessageEl.textContent = `${serverMessage} Redirecting to pricing in ${countdown}s...`;
                    }
                }, 1000);

                throw new Error("Handled 402"); // Stop execution, let finally block run
            }
            // --- END: 402 Handling ---

            if (!response.ok) {
                // --- MODIFIED: Handle other server errors (like 500) ---
                // We now expect a JSON error body for all errors
                const errorBody = await response.json();
                const serverMessage = errorBody.error || `HTTP error! Status: ${response.status}`;
                throw new Error(serverMessage);
            }

            // --- MODIFIED: Success Path (if not 402 or other error) ---
            // Your backend now sends a JSON object (the Map) directly.
            const responseDeltaMap = await response.json();
            
            // Re-stringify the Delta Map to save it as a string, as requested.
            const responseDeltaJsonString = JSON.stringify(responseDeltaMap);

            localStorage.setItem('promptData', JSON.stringify(promptData));
            localStorage.setItem('editorContentDelta', responseDeltaJsonString);

            window.location.href = '/result'; // Redirect to results

        } catch (error) {
            if (error.message === "Handled 402") {
                console.log("402 error, redirecting to pricing."); // Already handled, just log
            } else if (error.message !== 'User is not authenticated') {
                console.error('Error fetching data:', error);
                // Show other errors in the error element
                // The error.message will now contain the server's JSON error message
                errorMessageEl.textContent = 'Failed to generate the paper: ' + error.message;
                errorMessageEl.classList.remove('hidden');
            }
        } finally {
            // This runs regardless of success, 402, or other errors
            submitButton.disabled = false;
            submitButton.style.opacity = '1';
            loader.style.display = 'none';
        }
    });
