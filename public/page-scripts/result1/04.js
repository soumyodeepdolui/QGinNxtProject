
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
                 window.location.href = '/login'; // Redirect if not logged in
            }
        }
        // --- END: ADDED checkLoginStatus ---


        // --- Global Variables & Constants ---
        const API_BASE_URL = 'https://qgin-backend-141088511442.asia-south1.run.app';
        let quill;

        // --- DOM Elements ---
        const saveButton = document.getElementById("saveButton");
        const saveModal = document.getElementById("saveModal");
        const cancelModal = document.getElementById("cancelModal");
        const saveForm = document.getElementById("saveForm");
        const exportPdfButton = document.getElementById("exportPdfButton");

        // --- Initialization ---
        function initializeEditor() {
            quill = new Quill('#editor', {
                theme: 'snow',
                modules: { toolbar: '#toolbar' },
                placeholder: 'Start editing your question paper here...'
            });

            // Load metadata from previous page to pre-fill the save form
            const metadataString = localStorage.getItem("projectMetadata");
            if (metadataString) {
                try {
                    const metadata = JSON.parse(metadataString);
                    document.querySelector('#saveForm input[name="name"]').value = metadata.name || '';
                    document.querySelector('#saveForm input[name="author"]').value = metadata.author || '';
                    document.querySelector('#saveForm input[name="duration"]').value = metadata.duration || '';
                    document.querySelector('#projectId').value = metadata.id || '';
                } catch (e) {
                    console.error("Invalid metadata in localStorage:", e);
                }
            }

            // Load content from previous page into the editor
            const fetchedDeltaJson = localStorage.getItem('editorContentDelta');
            if (fetchedDeltaJson) {
                try {
                    quill.setContents(JSON.parse(fetchedDeltaJson));
                } catch (e) {
                     console.error("Error parsing stored Delta:", e);
                    quill.setText('Error loading content.');
                }
            } else {
                quill.setText('No content was provided. Start from the dashboard.');
                 // Disable save button if no content?
                 // saveButton.disabled = true; 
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
                saveModal.classList.remove("hidden");
            });

            cancelModal.addEventListener("click", () => {
                saveModal.classList.add("hidden");
            });

            exportPdfButton.addEventListener("click", () => {
                const element = document.getElementById('editor');
                // Use project name from metadata for default filename if available
                let defaultFilename = "document.pdf";
                const metadataString = localStorage.getItem("projectMetadata");
                 if (metadataString) {
                     try {
                         const metadata = JSON.parse(metadataString);
                         if(metadata.name) defaultFilename = `${metadata.name}.pdf`;
                     } catch(e){}
                 }
                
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

            saveForm.addEventListener("submit", async (e) => {
                e.preventDefault();

                const formData = new FormData(saveForm);
                const id = formData.get("id");
                const name = formData.get("name");
                const author = formData.get("author");
                const duration = formData.get("duration");
                const contentDelta = { body: quill.getContents().ops };
                
                const isUpdate = id && id.trim() !== "";
                const url = isUpdate
                    ? `${API_BASE_URL}/update?id=${encodeURIComponent(id)}&name=${encodeURIComponent(name)}&author=${encodeURIComponent(author)}&duration=${encodeURIComponent(duration)}`
                    : `${API_BASE_URL}/save?name=${encodeURIComponent(name)}&author=${encodeURIComponent(author)}&duration=${encodeURIComponent(duration)}`;

                try {
                    const response = await authenticatedFetch(url, {
                        method: "POST",
                        body: JSON.stringify(contentDelta)
                    });

                    if (!response.ok) {
                        const errorData = await response.json().catch(() => ({}));
                        throw new Error(errorData.error || `HTTP error! Status: ${response.status}`);
                    }

                    const result = await response.json();
                    alert(result.message || (isUpdate ? "Updated successfully!" : "Saved successfully!"));
                    saveModal.classList.add("hidden");
                    
                    // Update localStorage with the latest saved data
                    localStorage.setItem('editorContentDelta', JSON.stringify(quill.getContents()));
                    // Ensure ID is updated in metadata if it was a new save
                    const newMetadata = { id: result.id || id, name, author, duration }; 
                    localStorage.setItem('projectMetadata', JSON.stringify(newMetadata));
                    document.querySelector('#projectId').value = result.id || id; // Update hidden input too

                } catch (error) {
                    if (error.message !== 'User is not authenticated') {
                        console.error("Operation failed:", error);
                        alert(`Operation failed: ${error.message}`);
                    }
                }
            });
        }

        // --- Initial Load ---
        checkLoginStatus(); // Check login status first
        initializeEditor();
        attachEventListeners();
    });
