
    const loginForm = document.getElementById('loginForm');
    const loginButton = loginForm.querySelector('button[type="submit"]');
    const loginText = document.getElementById('loginText');
    const loginSpinner = document.getElementById('loginSpinner');
    const errorMessageDiv = document.getElementById('errorMessage');
    const errorMessageText = document.getElementById('errorMessageText');

    loginForm.addEventListener('submit', async (event) => {
        event.preventDefault();

        errorMessageDiv.classList.add('hidden');
        loginText.classList.add('hidden');
        loginSpinner.classList.remove('hidden');
        loginButton.disabled = true;

        const formData = new FormData(loginForm);
        const loginData = Object.fromEntries(formData.entries());
        
        try {
            // Updated to call the JWT authentication endpoint
            const response = await fetch('https://qgin-backend-141088511442.asia-south1.run.app/api/auth/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(loginData),
            });

            const data = await response.json();

            if (response.ok && data.token) {
                // JWT IMPLEMENTATION: Store the token in localStorage
                localStorage.setItem('jwtToken', data.token);
                
                // Redirect to the dashboard
                window.location.href = '/dashboard';
            } else {
                throw new Error(data.message || 'Login failed. Please check your credentials.');
            }
        } catch (error) {
            errorMessageText.textContent = error.message;
            errorMessageDiv.classList.remove('hidden');

            loginText.classList.remove('hidden');
            loginSpinner.classList.add('hidden');
            loginButton.disabled = false;
        }
    });
