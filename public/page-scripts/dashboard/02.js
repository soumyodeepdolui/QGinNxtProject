
  document.addEventListener('DOMContentLoaded', () => {
    // --- Dashboard DOM Element References ---
    const qpListContainer = document.getElementById('qp-list-container');
    const searchInput = document.getElementById('searchInput');
    const sortByEl = document.getElementById('sortBy');
    const sortDirBtn = document.getElementById('sortDirBtn');
    const sortDescIcon = document.getElementById('sort-desc-icon');
    const sortAscIcon = document.getElementById('sort-asc-icon');

    // --- Mobile Menu DOM Element References ---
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

    // --- State Variables ---
    let allQuestionPapers = [];
    let sortKey = 'last_edited';
    let sortDirection = 'desc';

    // --- START: ADDED mobile menu function ---
    function toggleMobileMenu() {
        if (mobileMenu) mobileMenu.classList.toggle("hidden");
    }
    // --- END: ADDED mobile menu function ---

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


    // --- Core Application Logic ---
    async function loadQuestionPapers() {
      try {
        const response = await authenticatedFetch('https://qgin-backend-141088511442.asia-south1.run.app/projectDetails');

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        allQuestionPapers = await response.json();
        updateDisplay();
      } catch (error) {
        if (error.message !== 'User is not authenticated') {
          console.error('Failed to load question papers:', error);
          qpListContainer.innerHTML = `<div class="text-center text-red-600 py-10">Failed to load question papers. Please try again later.</div>`;
        }
      }
    }

    // --- Event Handlers for each row's buttons ---
    function addRowEventListeners(rowElement, qp) {
        rowElement.addEventListener('click', (event) => {
          if (event.target.closest('button') || event.target.type === 'checkbox') {
            if (event.target.type === 'checkbox') rowElement.classList.toggle('bg-blue-100', event.target.checked);
            return;
          }
          const detailsPanel = document.getElementById(`details-${qp.id}`);
          if (!detailsPanel) return;

          const isExpanded = detailsPanel.classList.contains('expanded');
          document.querySelectorAll('.qp-details-panel.expanded').forEach(panel => { panel.classList.add('hidden'); panel.classList.remove('expanded'); });
          document.querySelectorAll('.qp-row.bg-blue-100').forEach(r => r.classList.remove('bg-blue-100'));
          if (!isExpanded) { detailsPanel.classList.remove('hidden'); detailsPanel.classList.add('expanded'); rowElement.classList.add('bg-blue-100'); }
        });

        rowElement.querySelector('.open-editor-btn').addEventListener('click', async (event) => {
          event.stopPropagation();
          const projectId = event.currentTarget.dataset.qpId;
          try {
            const selectedProject = allQuestionPapers.find(p => p.id == projectId);
            if (!selectedProject) throw new Error('Project metadata not found');
            localStorage.setItem('projectMetadata', JSON.stringify(selectedProject));

            const response = await authenticatedFetch(`https://qgin-backend-141088511442.asia-south1.run.app/load?id=${projectId}`);
            if (!response.ok) throw new Error(`Server request failed: ${response.status}`);

            const responseDataAsString = await response.text();
            localStorage.setItem('editorContentDelta', responseDataAsString);
            window.location.href = '/result1';
          } catch (error) {
            if (error.message !== 'User is not authenticated') {
              console.error('Error loading project for editor:', error);
              alert('An error occurred while trying to load the project.');
            }
          }
        });

        rowElement.querySelector('.delete-btn').addEventListener('click', async (event) => {
          event.stopPropagation();
          const projectId = qp.id;
          const projectName = qp.name || 'this project';

          if (!projectId) {
            alert("Cannot delete: Project ID is missing.");
            return;
          }

          if (confirm(`Are you sure you want to delete "${projectName}"? This action cannot be undone.`)) {
            try {
              const response = await authenticatedFetch(`https://qgin-backend-141088511442.asia-south1.run.app/delete?id=${projectId}`, {
                method: 'POST',
              });

              if (response.ok) {
                allQuestionPapers = allQuestionPapers.filter(p => p.id !== projectId);
                updateDisplay();
              } else {
                alert(`Failed to delete project. Server responded with status: ${response.status}`);
              }
            } catch (error) {
              if (error.message !== 'User is not authenticated') {
                console.error('Error sending delete request:', error);
                alert('An error occurred while trying to delete the project.');
              }
            }
          }
        });

        rowElement.querySelector('.download-btn').addEventListener('click', async (event) => {
          event.stopPropagation();
          const projectId = qp.id;
          const projectName = qp.name || 'project';

          // Add a loading indicator to the button
          const button = event.currentTarget;
          const originalContent = button.innerHTML;
          button.innerHTML = `<svg class="animate-spin h-5 w-5 text-gray-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>`;
          button.disabled = true;

          try {
            // Assuming the download endpoint is /download and it returns a file blob
            // Using your production backend URL
            const response = await authenticatedFetch(`https://qgin-backend-141088511442.asia-south1.run.app/download?id=${projectId}`);

            if (!response.ok) {
              throw new Error(`Server responded with status: ${response.status}`);
            }

            const blob = await response.blob();

            // Try to get filename from content-disposition header
            const disposition = response.headers.get('content-disposition');
            let filename = `${projectName}.pdf`; // Default filename
            if (disposition && disposition.indexOf('attachment') !== -1) {
                const filenameRegex = /filename[^;=\n]*=((['"]).*?\2|[^;\n]*)/;
                const matches = filenameRegex.exec(disposition);
                if (matches != null && matches[1]) {
                    filename = matches[1].replace(/['"]/g, '');
                }
            }

            // Create a link to download the blob
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.style.display = 'none';
            a.href = url;
            a.download = filename;
            document.body.appendChild(a);
            a.click();
            window.URL.revokeObjectURL(url);
            document.body.removeChild(a);

          } catch (error) {
            if (error.message !== 'User is not authenticated') {
              console.error('Error downloading file:', error);
              alert('An error occurred while trying to download the file.');
            }
          } finally {
            // Restore button
            button.innerHTML = originalContent;
            button.disabled = false;
          }
        });

        rowElement.querySelector('.print-btn').addEventListener('click', async (event) => {
          event.stopPropagation();
          // Get project ID from the row's dataset
          const projectId = event.currentTarget.closest('.qp-row').dataset.qpId;

          try {
            // 1. Load the project data just like 'Open in Editor'
            const selectedProject = allQuestionPapers.find(p => p.id == projectId);
            if (!selectedProject) throw new Error('Project metadata not found');
            localStorage.setItem('projectMetadata', JSON.stringify(selectedProject));

            const response = await authenticatedFetch(`https://qgin-backend-141088511442.asia-south1.run.app/load?id=${projectId}`);
            if (!response.ok) throw new Error(`Server request failed: ${response.status}`);

            const responseDataAsString = await response.text();
            localStorage.setItem('editorContentDelta', responseDataAsString);

            // 2. Set the print flag for /result1 to read
            localStorage.setItem('requestPrint', 'true');

            // 3. Redirect to the editor page
            window.location.href = '/result1';

          } catch (error) {
            if (error.message !== 'User is not authenticated') {
              console.error('Error loading project for printing:', error);
              alert('An error occurred while trying to prepare the project for printing.');
            }
          }
        });
    }

    // --- Rendering Logic ---
    function formatDate(dateString) {
      if (!dateString) return 'N/A';
      const date = new Date(dateString);
      return isNaN(date.getTime()) ? 'N/A' : date.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
    }

    function updateDisplay() {
      const searchTerm = searchInput.value.toLowerCase();
      let papersToDisplay = allQuestionPapers.filter(qp =>
              (qp.name && qp.name.toLowerCase().includes(searchTerm)) ||
              (qp.author && qp.author.toLowerCase().includes(searchTerm)) ||
              (qp.description && qp.description.toLowerCase().includes(searchTerm))
      );

      papersToDisplay.sort((a, b) => {
        const valA = a[sortKey];
        const valB = b[sortKey];
        let comparison = 0;
        if (valA === null || valA === undefined) return 1;
        if (valB === null || valB === undefined) return -1;
        if (sortKey === 'name') {
          comparison = valA.toLowerCase().localeCompare(valB.toLowerCase());
        } else {
          comparison = new Date(valB).getTime() - new Date(valA).getTime();
        }
        return sortDirection === 'asc' ? comparison * -1 : comparison;
      });

      renderQuestionPapers(papersToDisplay);
    }

    function renderQuestionPapers(papersToRender) {
      qpListContainer.innerHTML = '';
      if (!papersToRender || papersToRender.length === 0) {
        qpListContainer.innerHTML = '<div class="no-results text-center text-gray-500 text-lg py-10">No question papers found.</div>';
        return;
      }

      papersToRender.forEach(qp => {
        const row = document.createElement('div');
        row.className = 'qp-row flex items-center py-3 px-6 border-b border-gray-200 cursor-pointer hover:bg-blue-50 hover:shadow-lg relative z-0 transition-all duration-150 ease-in-out';
        row.dataset.qpId = qp.id;

        // === START: MODIFIED row.innerHTML ===
        row.innerHTML = `
          <div class="qp-column qp-column-checkbox w-10 text-center flex-shrink-0">
            <input type="checkbox" class="form-checkbox h-4 w-4 text-blue-600 rounded focus:ring-blue-500" aria-label="Select project ${qp.name}">
          </div>
          <!-- Author column hidden on small screens (sm:) to give title more space -->
          <div class="qp-column qp-column-author hidden sm:block sm:w-40 text-gray-600 truncate flex-shrink-0">${qp.author || 'N/A'}</div>
          <!-- Title column truncates -->
          <div class="qp-column qp-column-title flex-grow font-medium text-gray-800 truncate">${qp.name}</div>

          <!-- Date column with responsive width -->
          <div class="qp-column qp-column-date w-24 sm:w-32 text-right text-gray-500 text-sm flex-shrink-0">${formatDate(qp.last_edited)}</div>

          <!-- Actions column with auto-width, margin-left, and responsive gap -->
          <div class="qp-column qp-column-actions w-auto flex justify-end items-center gap-1 sm:gap-2 flex-shrink-0 ml-2">
            <!-- Button text changes responsively -->
            <button class="open-editor-btn bg-blue-600 hover:bg-blue-700 text-white text-sm py-2 px-3 rounded-md transition-colors whitespace-nowrap" data-qp-id="${qp.id}">
              <span class="hidden sm:inline">Open in </span>Editor
            </button>
            <button class="action-icon-btn download-btn p-2 rounded-full hover:bg-gray-200 transition-colors" title="Download">
              <svg class="w-5 h-5 text-gray-500 hover:text-blue-600" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clip-rule="evenodd"/></svg>
            </button>
            <button class="action-icon-btn print-btn p-2 rounded-full hover:bg-gray-200 transition-colors" title="Print">
              <svg class="w-5 h-5 text-gray-500 hover:text-blue-600" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M5 4V2a2 2 0 012-2h6a2 2 0 012 2v2h2a2 2 0 012 2v3a2 2 0 01-2 2h-1v2a2 2 0 01-2 2H7a2 2 0 01-2-2v-2H3a2 2 0 01-2-2V6a2 2 0 012-2h2zm2 0h6V2H7v2zm-4 6V6a1 1 0 011-1h12a1 1 0 011 1v4a1 1 0 01-1 1H4a1 1 0 01-1-1zm10 4H7v-2h6v2z" clip-rule="evenodd"/></svg>
            </button>
            <button class="action-icon-btn delete-btn p-2 rounded-full hover:bg-red-100 transition-colors" title="Delete">
              <svg class="w-5 h-5 text-gray-500 hover:text-red-600" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm4 0a1 1 0 012 0v6a1 1 0 11-2 0V8z" clip-rule="evenodd"></path></svg>
            </button>
          </div>
        `;
        // === END: MODIFIED row.innerHTML ===

        const detailsPanel = document.createElement('div');
        detailsPanel.className = 'qp-details-panel hidden p-6 pl-16 bg-blue-50 border-b border-blue-200';
        detailsPanel.id = `details-${qp.id}`;
        detailsPanel.innerHTML = `
          <h4 class="text-lg font-semibold text-blue-700 mb-3">${qp.name} - Details</h4>
          <p class="mb-2 text-gray-700"><strong>Description:</strong> ${qp.description || 'N/A'}</p>
          <p class="mb-2 text-gray-700"><strong>Date Created:</strong> ${formatDate(qp.created_at)}</p>
          <p class="mb-2 text-gray-700"><strong>Last Edited:</strong> ${formatDate(qp.last_edited)}</p>
          <p class="mb-2 text-gray-700"><strong>Author:</strong> ${qp.author || 'N/A'}</p>
          <p class="mb-2 text-gray-700"><strong>Duration:</strong> ${qp.duration ? qp.duration + ' minutes' : 'N/A'}</p>
        `;

        qpListContainer.appendChild(row);
        qpListContainer.appendChild(detailsPanel);
        addRowEventListeners(row, qp);
      });
    }

    // --- Global Event Listeners ---
    if (hamburgerBtn) hamburgerBtn.addEventListener("click", toggleMobileMenu);
    if (closeMenuBtn) closeMenuBtn.addEventListener("click", toggleMobileMenu);
    
    document.addEventListener('click', (event) => {
        if (mobileMenu && !mobileMenu.classList.contains('hidden') && !mobileMenu.contains(event.target) && event.target !== hamburgerBtn) {
            toggleMobileMenu();
        }
    });
    
    searchInput.addEventListener('keyup', updateDisplay);
    sortByEl.addEventListener('change', (e) => { sortKey = e.target.value; updateDisplay(); });
    sortDirBtn.addEventListener('click', () => {
      sortDirection = sortDirection === 'desc' ? 'asc' : 'desc';
      sortDescIcon.classList.toggle('hidden');
      sortAscIcon.classList.toggle('hidden');
      updateDisplay();
    });

    // --- Initial Load ---
    checkLoginStatus(); // Handles auth logic
    loadQuestionPapers(); // Handles dashboard content
  });
