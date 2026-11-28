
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

            checkLoginStatus(); // This function will be modified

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


        // --- START: MODIFIED checkLoginStatus ---
        function checkLoginStatus() {
            const token = localStorage.getItem('jwtToken');
            const navButton = document.getElementById('nav-action-button');
            const userMenuContainer = document.getElementById('userMenuContainer');

            if (token) {
                // User is logged in
                if (navButton) navButton.classList.add('hidden');
                if (userMenuContainer) userMenuContainer.classList.remove('hidden');
                
                fetchUserDetails(); // Fetch details
                
                // Setup dropdown listeners (must be inside `if(token)` logic)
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
        // --- END: MODIFIED checkLoginStatus ---


        // --- JWT Reusable Authenticated Fetch Function ---
        // (Copied from your /dashboard)
        async function authenticatedFetch(url, options = {}) {
            const token = localStorage.getItem('jwtToken');
            
            const headers = {
                'Content-Type': 'application/json',
                ...options.headers,
            };

            // Add the Authorization header if the token exists
            if (token) {
                headers['Authorization'] = `Bearer ${token}`;
            }

            const fetchOptions = { ...options, headers };
            const response = await fetch(url, fetchOptions);

            // If unauthorized, redirect to login
            if (response.status === 401) {
                localStorage.removeItem('jwtToken');
                window.location.href = '/login';
                throw new Error('User is not authenticated');
            }

            return response;
        }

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

        // --- Modal Control Functions ---
        function showModal(title, message, isSuccess = true, showLoginButton = false) {
            document.getElementById('modalTitle').textContent = title;
            document.getElementById('modalMessage').textContent = message;
            document.getElementById('modalTitle').className = isSuccess ? 'text-2xl font-bold text-green-600' : 'text-2xl font-bold text-red-600';
            
            const closeButton = document.getElementById('modalCloseButton');
            const loginButton = document.getElementById('modalLoginButton');

            if (showLoginButton) {
                closeButton.classList.add('hidden');
                loginButton.classList.remove('hidden');
            } else {
                closeButton.classList.remove('hidden');
                loginButton.classList.add('hidden');
            }

            document.getElementById('messageModal').classList.remove('hidden');
        }

        function closeModal() {
            document.getElementById('messageModal').classList.add('hidden');
        }

        // --- Razorpay Integration Script ---
        async function buyPlan(planName, amount) {
            
            // --- NEW: 1. CHECK FOR JWT TOKEN ---
            const token = localStorage.getItem('jwtToken');
            if (!token) {
                // If no token, show modal with login button
                showModal('Authentication Required', 'You must be logged in to purchase a plan.', false, true);
                return; // Stop the purchase
            }

            // This is your PUBLIC key.
            const key_id = 'rzp_live_RSCDJrEMyDV3ZC'; // Example: 'rzp_live_RSCDJrEMyDV3ZC'
            
            if (key_id === 'YOUR_KEY_ID') {
                showModal('Configuration Needed', 'Please replace "YOUR_KEY_ID" in the script with your actual Razorpay key.', false);
                return;
            }

            // 2. CREATE ORDER on YOUR SERVER
            let order;
            try {
                // Use authenticatedFetch to send the JWT token
                const response = await authenticatedFetch('https://qgin-backend-141088511442.asia-south1.run.app/api/payments/create_order', {
                    method: 'POST',
                    body: JSON.stringify({
                        planName: planName, 
                        amount: amount      
                    })
                });

                if (!response.ok) {
                    const errorBody = await response.text();
                    throw new Error(`${errorBody}`);
                }
                
                const orderString = await response.text();
                order = JSON.parse(orderString);

            } catch (error) {
                if (error.message !== 'User is not authenticated') {
                    console.error('Order creation failed:', error);
                    showModal('Error', `Could not initiate payment. ${error.message}`, false);
                }
                return;
            }

            // 3. CONFIGURE RAZORPAY OPTIONS
            var options = {
                "key": key_id,
                "amount": order.amount, 
                "currency": order.currency,
                "name": "QGin",
                "description": `Purchase of ${planName} Plan`,
                "image": "https://placehold.co/150x150/000000/FFFFFF?text=QG",
                "order_id": order.id, 
                
                "handler": function (response){
                    console.log('Payment Successful:', response);

                    // 4. VERIFY PAYMENT
                    // Use authenticatedFetch to send JWT token for verification
                    authenticatedFetch('https://qgin-backend-141088511442.asia-south1.run.app/api/payments/verify_payment', {
                        method: 'POST',
                        body: JSON.stringify({
                            razorpay_payment_id: response.razorpay_payment_id,
                            razorpay_order_id: response.razorpay_order_id,
                            razorpay_signature: response.razorpay_signature
                        })
                    }).then(verificationResponse => {
                        if (verificationResponse.ok) {
                            
                            // --- START: Modified Countdown and Redirect ---
                            let countdown = 5;
                            const baseMessage = `Thank you for purchasing the ${planName} plan!`;
                            const countdownMessage = ` Redirecting in ${countdown} seconds...`;
                            
                            showModal('Payment Successful!', baseMessage + countdownMessage);
                            
                            const modalMessageEl = document.getElementById('modalMessage');

                            // Update the message every second
                            const countdownInterval = setInterval(() => {
                                countdown--;
                                if (modalMessageEl) { // Check if modal is still open
                                    modalMessageEl.textContent = baseMessage + ` Redirecting in ${countdown} seconds...`;
                                }

                                if (countdown <= 0) {
                                    clearInterval(countdownInterval);
                                    // MODIFIED: Send order_id to the status page
                                    sessionStorage.setItem("order_id", response.razorpay_order_id);
                                    window.location.href = "/payment-status";

                                }
                            }, 1000);
                            // --- END: Modified Countdown and Redirect ---

                        } else {
                            showModal('Payment Failed', 'Payment verification failed. Please contact support.', false);
                        }
                    }).catch(err => {
                         if (err.message !== 'User is not authenticated') {
                            console.error('Verification request failed:', err);
                            showModal('Payment Error', 'Your payment was received but verification failed. Please contact support.', false);
                         }
                    });
                },
                "notes": {
                    "plan_name": planName,
                    "purchase_date": new Date().toISOString()
                },
                "theme": {
                    "color": "#3399cc"
                }
            };
            
            var rzp1 = new Razorpay(options);

            rzp1.on('payment.failed', function (response){
                console.error('Payment Failed:', response.error);
                showModal(
                    'Payment Failed',
                    `Reason: ${response.error.description} (Code: ${response.error.code})`,
                    false
                );
            });

            rzp1.open();
        }
    