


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
            fetchPaymentStatus();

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
        async function authenticatedFetch(url, options = {}) {
            const token = localStorage.getItem('jwtToken');
            const headers = {
                'Content-Type': 'application/json',
                ...options.headers,
            };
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

        // --- Main function to fetch payment status ---
        async function fetchPaymentStatus() {
            const statusContainer = document.getElementById('status-container');
            
            try {
                // 1. Get order_id from URL
                const orderId = sessionStorage.getItem("order_id");
                //console.log("Order ID from sessionStorage =", orderId);

                console.log('Order ID from URL:', orderId);
                if (!orderId) {
                    throw new Error('No Order ID found. Please contact support.');
                }

                // 2. Make POST request to backend
                // As requested: POST request with order_id as a parameter
                const response = await authenticatedFetch(
                    `https://qgin-backend-141088511442.asia-south1.run.app/api/payments/orderstatus?order_id=${orderId}`, 
                    { method: 'POST' }
                );

                if (!response.ok) {
                    const errorText = await response.text();
                    throw new Error(errorText || 'Failed to verify payment status.');
                }

                // 3. Get details (as a List<String> / JSON array)
                const detailsList = await response.json();
                
                // 4. Render the success state
                renderSuccess(statusContainer, detailsList);

            } catch (error) {
                // 5. Render the error state
                if (error.message !== 'User is not authenticated') {
                    renderError(statusContainer, error.message);
                }
            }
        }

        // --- Render Functions ---
        function renderSuccess(container, detailsList) {
            let detailsHtml = '';
            
            // As requested, process the response as a List<String>
            if (Array.isArray(detailsList) && detailsList.length > 0) {
                detailsHtml = detailsList.map(detail => {
                    // Split "Key: Value" into "Key" and "Value"
                    const parts = detail.split(':');
                    const key = parts[0] ? parts[0].trim() : '';
                    const value = parts[1] ? parts[1].trim() : 'N/A';
                    return `<div class="flex justify-between text-left py-2 border-b border-gray-200">
                                <dt class="font-medium text-gray-600">${key}</dt>
                                <dd class="text-gray-800">${value}</dd>
                            </div>`;
                }).join('');
            }

            container.innerHTML = `
                <div class="flex justify-center mb-4">
                    <svg class="h-16 w-16 text-green-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                </div>
                <h1 class="text-3xl font-bold text-gray-900">Payment Successful!</h1>
                <p class="text-gray-600 mt-2 mb-6">Your order has been confirmed. Here are the details:</p>
                
                <dl class="max-w-md mx-auto bg-gray-50 p-4 rounded-lg">
                    ${detailsHtml || '<p class="text-gray-600">Could not load order details.</p>'}
                </dl>

                <a href="/dashboard" class="mt-8 inline-block w-full max-w-xs bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-blue-700 transition-colors">
                    Go to Dashboard
                </a>
            `;
        }

        function renderError(container, errorMessage) {
            container.innerHTML = `
                <div class="flex justify-center mb-4">
                    <svg class="h-16 w-16 text-red-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                         <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                </div>
                <h1 class="text-3xl font-bold text-gray-900">Payment Verification Failed</h1>
                <p class="text-gray-600 mt-2 mb-6 bg-red-50 text-red-700 p-3 rounded-lg">${errorMessage}</p>
                
                <a href="/pricing" class="mt-8 inline-block w-full max-w-xs bg-gray-800 text-white font-semibold py-3 rounded-lg hover:bg-gray-900 transition-colors">
                    Back to Pricing
                </a>
            `;
        }
    