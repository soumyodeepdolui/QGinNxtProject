
    document.addEventListener('DOMContentLoaded', () => {
        // --- Element References ---
        const hamburgerBtn = document.getElementById("hamburger-btn");
        const mobileMenu = document.getElementById("mobile-menu");
        const closeMenuBtn = document.getElementById("close-menu-btn");
        const updateForm = document.getElementById('updateForm');
        const submitButton = document.getElementById('submit-button');
        const loader = document.getElementById('loader'); // Loader for final save
        const messageArea = document.getElementById('message-area');
        const nameInput = document.getElementById('update-name');
        const dobInput = document.getElementById('update-dob');
        const contactInput = document.getElementById('update-contact');
        const sendOtpButton = document.getElementById('send-otp-button');
        const otpLoader = document.getElementById('otp-loader'); // Loader for sending OTP
        const otpSection = document.getElementById('otp-section');
        const otpInput = document.getElementById('otp-input');
        const validateOtpButton = document.getElementById('validate-otp-button');
        const validateLoader = document.getElementById('validate-loader'); // Loader for validating OTP

        // --- Mobile Menu ---
        function toggleMobileMenu() {
            if (mobileMenu) mobileMenu.classList.toggle("hidden");
        }
        if (hamburgerBtn) hamburgerBtn.addEventListener("click", toggleMobileMenu);
        if (closeMenuBtn) closeMenuBtn.addEventListener("click", toggleMobileMenu);
        if (mobileMenu) {
            const mobileMenuLinks = mobileMenu.querySelectorAll("a");
            mobileMenuLinks.forEach(link => link.addEventListener("click", toggleMobileMenu));
        }
        document.addEventListener('click', (event) => {
            if (mobileMenu && !mobileMenu.classList.contains('hidden') && !mobileMenu.contains(event.target) && event.target !== hamburgerBtn && !hamburgerBtn.contains(event.target)) {
                toggleMobileMenu();
            }
        });

        // --- Auth & User Details ---
        async function authenticatedFetch(url, options = {}) {
            const token = localStorage.getItem('jwtToken');
            // Default content type is JSON, but allow override for GET etc.
            const headers = { 'Content-Type': 'application/json', ...options.headers };
            if (token) { headers['Authorization'] = `Bearer ${token}`; }

             // Don't set Content-Type for GET requests or if body is not typical JSON
            if (options.method === 'GET' || !options.body || typeof options.body !== 'string') {
                 delete headers['Content-Type'];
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

        async function fetchUserDetails(prefillForm = false) {
             // ... (fetchUserDetails function remains the same)
            try {
                const response = await authenticatedFetch('https://qgin-backend-141088511442.asia-south1.run.app/userdetails', { method: 'GET' }); // Specify GET
                if (response.ok) {
                    const userData = await response.json();
                    // Populate dropdown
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

                    // Prefill form if requested
                    if (prefillForm) {
                        if (nameInput) nameInput.value = userData.name || '';
                        if (dobInput) dobInput.value = userData.dob || ''; // Assumes YYYY-MM-DD format from backend
                        if (contactInput) contactInput.value = userData.contact || '';
                    }
                    return userData; // Return data for potential use
                } else {
                    console.error('Failed to fetch user details:', response.status);
                    document.getElementById('profile-name').textContent = 'Error';
                    if(prefillForm) showMessage('Could not load profile data.', false);
                }
            } catch (error) {
                if (error.message !== 'User is not authenticated') {
                    console.error('Error fetching user details:', error);
                    document.getElementById('profile-name').textContent = 'Error';
                     if(prefillForm) showMessage('Network error loading profile data.', false);
                }
            }
            return null; // Return null on error
        }

        function checkLoginStatus() {
            // ... (checkLoginStatus function remains largely the same)
             const token = localStorage.getItem('jwtToken');
            const navButton = document.getElementById('nav-action-button');
            const userMenuContainer = document.getElementById('userMenuContainer');

            if (token) {
                if (navButton) navButton.classList.add('hidden');
                if (userMenuContainer) userMenuContainer.classList.remove('hidden');
                fetchUserDetails(true); // Fetch details and prefill form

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
                    document.addEventListener('click', (event) => { if (!userMenuContainer.contains(event.target)) { userDropdown.classList.add('hidden'); } });
                }
                if (logoutButton) {
                    logoutButton.addEventListener('click', (e) => {
                        e.preventDefault();
                        localStorage.removeItem('jwtToken');
                        window.location.href = '/'; // Redirect home after logout
                    });
                }
            } else {
                if (navButton) navButton.classList.remove('hidden');
                if (userMenuContainer) userMenuContainer.classList.add('hidden');
                // Redirect to login if not authenticated, as this page requires it
                window.location.href = '/login';
            }
        }

        // --- Message Display ---
        function showMessage(message, isSuccess = true) {
            messageArea.textContent = message;
            messageArea.className = `mb-4 text-center p-2 rounded ${isSuccess ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`;
        }
        function clearMessage() {
             messageArea.textContent = '';
             messageArea.className = 'mb-4 text-center';
        }

        // --- OTP Flow ---
        sendOtpButton.addEventListener('click', async () => {
            clearMessage();
            sendOtpButton.disabled = true;
            otpLoader.style.display = 'inline-block';

            try {
                // Send GET request, no body needed
                const response = await authenticatedFetch('https://qgin-backend-141088511442.asia-south1.run.app/update-otp-gen', {
                    method: 'GET'
                });

                if (response.ok) {
                    showMessage('OTP sent successfully to your registered email.', true);
                    otpSection.classList.remove('hidden'); // Show OTP input section
                    // Optionally hide send OTP button after success
                    // sendOtpButton.classList.add('hidden');
                } else {
                     // Try to get error message from response if possible
                     let errorMsg = 'Failed to send OTP. Please try again.';
                     try {
                         const errorData = await response.json();
                         errorMsg = errorData.error || errorData.message || errorMsg;
                     } catch(e) {
                         // Use default if response is not JSON
                     }
                    throw new Error(errorMsg);
                }
            } catch (error) {
                if (error.message !== 'User is not authenticated') {
                    console.error('Send OTP failed:', error);
                    showMessage(`Error: ${error.message}`, false);
                }
            } finally {
                sendOtpButton.disabled = false;
                otpLoader.style.display = 'none';
            }
        });

        validateOtpButton.addEventListener('click', async () => {
            const otpValue = otpInput.value.trim();
            if (!otpValue) {
                showMessage('Please enter the OTP.', false);
                return;
            }

            clearMessage();
            validateOtpButton.disabled = true;
            validateLoader.style.display = 'inline-block';

            try {
                 // Send POST request with OTP as form data
                 const formData = new URLSearchParams();
                 formData.append('otp', otpValue);

                const response = await authenticatedFetch('https://qgin-backend-141088511442.asia-south1.run.app/update-otp-validate', {
                    method: 'POST',
                     headers: { // Override Content-Type for form data
                         'Content-Type': 'application/x-www-form-urlencoded',
                     },
                     body: formData // Send as form data
                });

                if (response.ok) {
                    showMessage('OTP validated successfully.', true);
                    otpSection.classList.add('hidden'); // Hide OTP section
                    submitButton.classList.remove('hidden'); // Show final save button
                    sendOtpButton.classList.add('hidden'); // Hide Send OTP button
                } else {
                     // Try to get error message from response
                     let errorMsg = 'Invalid or expired OTP.';
                      try {
                         const errorData = await response.json();
                         errorMsg = errorData.error || errorData.message || errorMsg;
                     } catch(e) { /* Use default */ }
                     if(response.status === 401) { // Specific message for unauthorized
                         errorMsg = 'Invalid or expired OTP.';
                     }
                    throw new Error(errorMsg);
                }
            } catch (error) {
                 if (error.message !== 'User is not authenticated') {
                    console.error('Validate OTP failed:', error);
                    showMessage(`Error: ${error.message}`, false);
                }
            } finally {
                validateOtpButton.disabled = false;
                validateLoader.style.display = 'none';
            }
        });


        // --- Final Form Submission (now triggered by Save Changes button) ---
         submitButton.addEventListener('click', async (event) => { // Changed from form 'submit' to button 'click'
            event.preventDefault(); // Prevent default button behavior

            // Check pattern validity manually for contact if it has a value
            if (contactInput.value && !contactInput.checkValidity()) {
                 showMessage('Please enter a valid contact number (10-15 digits).', false);
                 contactInput.focus(); // Focus the invalid field
                 return;
            }

            submitButton.disabled = true;
            loader.style.display = 'inline-block';
            clearMessage();

            const dataToSend = {};
            const nameValue = nameInput.value.trim();
            const dobValue = dobInput.value;
            const contactValue = contactInput.value.trim();

            if (nameValue) { dataToSend.name = nameValue; }
            if (dobValue) { dataToSend.dob = dobValue; }
            if (contactValue) { dataToSend.contact = contactValue; }

            if (Object.keys(dataToSend).length === 0) {
                 showMessage('Please enter at least one field to update.', false);
                 submitButton.disabled = false;
                 loader.style.display = 'none';
                 return;
            }

            try {
                const response = await authenticatedFetch('https://qgin-backend-141088511442.asia-south1.run.app/update-personal-details', {
                    method: 'POST',
                    body: JSON.stringify(dataToSend)
                });

                const resultText = await response.text();

                if (response.ok) {
                    let message = 'Profile updated successfully!';
                    try {
                        const resultJson = JSON.parse(resultText);
                        message = resultJson.message || message;
                    } catch (e) { if(resultText) message = resultText; }
                    showMessage(message, true);
                    fetchUserDetails(); // Refresh dropdown
                } else {
                     let errorMessage = 'Failed to update profile.';
                     try {
                         const errorJson = JSON.parse(resultText);
                         errorMessage = errorJson.error || errorJson.message || errorMessage;
                     } catch(e){ if(resultText) errorMessage = resultText; }
                    throw new Error(errorMessage);
                }

            } catch (error) {
                if (error.message !== 'User is not authenticated') {
                    console.error('Update failed:', error);
                    showMessage(`Error: ${error.message}`, false);
                }
            } finally {
                submitButton.disabled = false;
                loader.style.display = 'none';
                 // Re-enable OTP flow after save attempt (success or fail)
                 sendOtpButton.classList.remove('hidden');
                 submitButton.classList.add('hidden');
            }
        });

        // --- Initial Load ---
        checkLoginStatus(); // Initial check and prefill
    });
