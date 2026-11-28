
    document.addEventListener("DOMContentLoaded", function () {
        // --- START: Added Mobile Menu Refs & Function ---
        const hamburgerBtn = document.getElementById("hamburger-btn");
        const mobileMenu = document.getElementById("mobile-menu");
        const closeMenuBtn = document.getElementById("close-menu-btn");
        if (mobileMenu) {
            const mobileMenuLinks = mobileMenu.querySelectorAll("a");
            if (mobileMenuLinks) {
                mobileMenuLinks.forEach(link => {
                    link.addEventListener("click", toggleMobileMenu);
                });
            }
        }
        function toggleMobileMenu() {
            if (mobileMenu) mobileMenu.classList.toggle("hidden");
        }
        // --- END: Added Mobile Menu Refs & Function ---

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
                const response = await authenticatedFetch('https://qgin-backend-141088511442.asia-south1.run.app/userdetails'); 
                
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
                    const nameEl = document.getElementById('profile-name');
                    if (nameEl) nameEl.textContent = 'Error loading profile';
                }
            } catch (error) {
                if (error.message !== 'User is not authenticated') {
                    console.error('Error fetching user details:', error);
                    const nameEl = document.getElementById('profile-name');
                    if (nameEl) nameEl.textContent = 'Network error';
                }
            }
        }
        // --- END: ADDED fetchUserDetails ---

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
                        window.location.reload(); // Reload or redirect
                    });
                }

            } else {
                // User is logged out
                if (navButton) navButton.classList.remove('hidden');
                if (userMenuContainer) userMenuContainer.classList.add('hidden');
                 // If not logged in, redirect to login as editor requires auth
                 // window.location.href = '/login'; 
            }
        }
        // --- END: ADDED checkLoginStatus ---


        // --- Global Variables & Constants ---
        const API_BASE_URL = 'https://qgin-backend-141088511442.asia-south1.run.app';
        let quill;
        let saveCounter = 0;
        let internalProjectId = '';

        // --- DOM Elements ---
        const saveButton = document.getElementById("saveButton");
        const saveModal = document.getElementById("saveModal");
        const cancelModal = document.getElementById("cancelModal");
        const saveForm = document.getElementById("saveForm");
        const regenerateButton = document.getElementById("regenerate");
        const exportPdfButton = document.getElementById("exportPdfButton");

        // --- Initialization ---
        function initializeEditor() {
            quill = new Quill('#editor', {
                theme: 'snow',
                modules: { toolbar: '#toolbar' },
                placeholder: 'Start editing your question paper here...'
            });

            const storedPromptData = localStorage.getItem('promptData');
            const fetchedDeltaJson = localStorage.getItem('editorContentDelta');

            if (storedPromptData) {
                window.promptData = JSON.parse(storedPromptData);
            } else {
                regenerateButton.disabled = true; // Disable if no prompt data
            }

            if (fetchedDeltaJson) {
                try {
                    const loadedDelta = JSON.parse(fetchedDeltaJson);
                    quill.setContents(loadedDelta);
                } catch (e) {
                    console.error("Error parsing stored Delta:", e);
                    quill.setText('Error loading content.');
                }
            } else {
                quill.setText('No content was provided. Start from the prompt page.');
            }
             // Add Print check here
            const requestPrint = localStorage.getItem('requestPrint');
            if (requestPrint === 'true') {
                localStorage.removeItem('requestPrint'); // Clear the flag
                setTimeout(() => { window.print(); }, 1000); // Wait then print
            }
        }
        
        // --- Event Listeners ---
        function attachEventListeners() {
            // --- START: Added Mobile Menu Listeners ---
            if (hamburgerBtn) hamburgerBtn.addEventListener("click", toggleMobileMenu);
            if (closeMenuBtn) closeMenuBtn.addEventListener("click", toggleMobileMenu);
            document.addEventListener('click', (event) => {
                if (mobileMenu && !mobileMenu.classList.contains('hidden') && !mobileMenu.contains(event.target) && event.target !== hamburgerBtn) {
                    toggleMobileMenu();
                }
            });
            // --- END: Added Mobile Menu Listeners ---

            saveButton.addEventListener("click", () => {
                saveForm.reset();
                document.querySelector('#projectId').value = ''; // Ensure ID is clear
                saveModal.classList.remove("hidden");
            });

            cancelModal.addEventListener("click", () => {
                saveModal.classList.add("hidden");
            });

            saveForm.addEventListener("submit", async (e) => {
                e.preventDefault();

                const formData = new FormData(saveForm);
                const name = formData.get("name");
                const author = formData.get("author");
                const duration = formData.get("duration");
                const contentDelta = quill.getContents();

                const serverPayload = { body: contentDelta.ops };
                const isUpdate = saveCounter >= 1 && internalProjectId; // Use internal ID
                
                const url = isUpdate
                    ? `${API_BASE_URL}/update?id=${encodeURIComponent(internalProjectId)}&name=${encodeURIComponent(name)}&author=${encodeURIComponent(author)}&duration=${encodeURIComponent(duration)}`
                    : `${API_BASE_URL}/save?name=${encodeURIComponent(name)}&author=${encodeURIComponent(author)}&duration=${encodeURIComponent(duration)}`;

                try {
                    const response = await authenticatedFetch(url, {
                        method: "POST",
                        body: JSON.stringify(serverPayload)
                    });

                    if (!response.ok) {
                        const errorData = await response.json().catch(() => ({}));
                        throw new Error(errorData.error || `HTTP error! Status: ${response.status}`);
                    }

                    const result = await response.json();
                    alert(result.message || (isUpdate ? "Updated successfully!" : "Saved successfully!"));
                    saveModal.classList.add("hidden");
                    
                    // Update local storage only on successful save/update
                    localStorage.setItem('editorContentDelta', JSON.stringify(contentDelta));
                    
                    if (!isUpdate && result.id) { // Store the ID returned on initial save
                        internalProjectId = result.id; 
                    }
                    saveCounter++; // Increment counter after successful save/update
                } catch (error) {
                     if (error.message !== 'User is not authenticated') {
                        console.error("Operation failed:", error);
                        alert(`Operation failed: ${error.message}`);
                     }
                }
            });

            regenerateButton.addEventListener("click", async () => {
                if (!window.promptData) return alert("No prompt data found.");

                regenerateButton.disabled = true;
                regenerateButton.textContent = 'Regenerating...';
                quill.enable(false);

                try {
                    const response = await authenticatedFetch(`${API_BASE_URL}/fetch`, {
                        method: 'POST',
                        headers: {
                           'Content-Type': 'application/x-www-form-urlencoded',
                        },
                        body: new URLSearchParams(window.promptData),
                    });

                    if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);

                    const newDeltaJson = await response.text();
                    const newDelta = JSON.parse(newDeltaJson);

                    quill.setContents(newDelta);
                    localStorage.setItem('editorContentDelta', newDeltaJson);
                } catch (error) {
                    if (error.message !== 'User is not authenticated') {
                        alert('Error regenerating content. Ensure the backend returns a valid Delta JSON.');
                        console.error(error);
                    }
                } finally {
                    regenerateButton.disabled = false;
                    regenerateButton.textContent = 'Regenerate Response';
                    quill.enable(true);
                }
            });

            exportPdfButton.addEventListener("click", () => {
                const element = document.getElementById('editor');
                // Use project name from prompt data for default filename if available
                const defaultFilename = window.promptData?.topic ? `${window.promptData.topic}.pdf` : "document.pdf";
                const filename = prompt("Enter filename for PDF:", defaultFilename);
                if (!filename) return;
                // Use high quality settings for PDF export
                 const opt = {
                    margin:       1,
                    filename:     filename,
                    image:        { type: 'jpeg', quality: 0.98 },
                    html2canvas:  { scale: 2, useCORS: true }, // Higher scale for better quality
                    jsPDF:        { unit: 'in', format: 'letter', orientation: 'portrait' }
                };
                html2pdf().set(opt).from(element).save();
            });
        }

        // --- Initial Load ---
        checkLoginStatus(); // Check login status first
        initializeEditor();
        attachEventListeners();
    });
