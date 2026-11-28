
  // DOM Elements
  const passwordResetPage = document.getElementById('passwordResetPage');
  const otpPage = document.getElementById('otpPage');
  const setNewPasswordPage = document.getElementById('setNewPasswordPage');

  const emailInput = document.getElementById('email');
  const emailError = document.getElementById('emailError');
  const sendCodeBtn = document.getElementById('sendCodeBtn');
  const sendCodeText = document.getElementById('sendCodeText');
  const sendCodeSpinner = document.getElementById('sendCodeSpinner');

  const otpEmailDisplay = document.getElementById('otpEmailDisplay');
  const otpInputs = Array.from({ length: 6 }, (_, i) => document.getElementById(`otp${i + 1}`));
  const verifyOtpBtn = document.getElementById('verifyOtpBtn');
  const verifyOtpText = document.getElementById('verifyOtpText');
  const verifyOtpSpinner = document.getElementById('verifyOtpSpinner');
  const resendOtpBtn = document.getElementById('resendOtpBtn');
  const countdownSpan = document.getElementById('countdown');
  const otpBackBtn = document.getElementById('otpBackBtn');

  const newPasswordInput = document.getElementById('newPassword');
  const confirmPasswordInput = document.getElementById('confirmPassword');
  const confirmPasswordError = document.getElementById('confirmPasswordError');
  const resetPasswordBtn = document.getElementById('resetPasswordBtn');
  const resetPasswordText = document.getElementById('resetPasswordText');
  const resetPasswordSpinner = document.getElementById('resetPasswordSpinner');
  const setPasswordBackBtn = document.getElementById('setPasswordBackBtn');

  const messageBox = document.getElementById('messageBox');

  // Password validation rules
  const minLengthRule = document.getElementById('minLengthRule');
  const uppercaseRule = document.getElementById('uppercaseRule');
  const lowercaseRule = document.getElementById('lowercaseRule');
  const digitRule = document.getElementById('digitRule');
  const specialCharRule = document.getElementById('specialCharRule');

  // State variables
  let currentEmail = '';
  let secondsRemaining = 30;
  let countdownTimer;

  // --- Utility Functions ---

  function showMessageBox(message, type) {
    messageBox.textContent = message;
    messageBox.className = `message-box ${type}`;
    messageBox.style.display = 'block';
    messageBox.style.opacity = '1';
    messageBox.style.animation = 'fadeIn 0.3s ease-out forwards';

    setTimeout(() => {
      messageBox.style.animation = 'fadeOut 0.3s ease-out forwards';
      setTimeout(() => {
        messageBox.style.display = 'none';
      }, 300);
    }, 3000);
  }

  function setLoadingState(button, textSpan, spinnerDiv, isLoading) {
    if (isLoading) {
      button.disabled = true;
      textSpan.classList.add('hidden');
      if (spinnerDiv) spinnerDiv.classList.remove('hidden');
    } else {
      button.disabled = false;
      textSpan.classList.remove('hidden');
      if (spinnerDiv) spinnerDiv.classList.add('hidden');
    }
  }

  function showPage(pageToShow) {
    [passwordResetPage, otpPage, setNewPasswordPage].forEach(page => {
      page.classList.add('hidden');
    });
    pageToShow.classList.remove('hidden');
  }

  // --- Password Reset Page Logic ---

  function isValidEmail(email) {
    const emailRegex = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/;
    return emailRegex.test(email);
  }

  async function handleSendCode() {
    const email = emailInput.value.trim();
    if (!isValidEmail(email)) {
      emailError.classList.remove('hidden');
      emailInput.classList.add('error');
      return;
    } else {
      emailError.classList.add('hidden');
      emailInput.classList.remove('error');
    }

    setLoadingState(sendCodeBtn, sendCodeText, sendCodeSpinner, true);

    try {
      const url = `https://qgin-backend-141088511442.asia-south1.run.app/auth/otpgen`;
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({ email: email }).toString()
      });

      if (response.ok) {
        currentEmail = email;
        otpEmailDisplay.textContent = currentEmail;
        showPage(otpPage);
        startCountdown();
        showMessageBox('OTP sent successfully!', 'success');
      } else {
        const errorText = await response.text();
        showMessageBox(`Error: ${errorText}`, 'error');
      }
    } catch (error) {
      console.error('Failed to connect to server:', error);
      showMessageBox('Failed to connect to the server.', 'error');
    } finally {
      setLoadingState(sendCodeBtn, sendCodeText, sendCodeSpinner, false);
    }
  }

  sendCodeBtn.addEventListener('click', handleSendCode);
  emailInput.addEventListener('input', () => {
    emailError.classList.add('hidden');
    emailInput.classList.remove('error');
  });

  // --- OTP Page Logic ---

  function startCountdown() {
    clearInterval(countdownTimer);
    secondsRemaining = 30;
    resendOtpBtn.disabled = true;
    countdownSpan.textContent = secondsRemaining;
    resendOtpBtn.innerHTML = `Resend in <span id="countdown">${secondsRemaining}</span> s`;

    countdownTimer = setInterval(() => {
      secondsRemaining--;
      countdownSpan.textContent = secondsRemaining;
      if (secondsRemaining <= 0) {
        clearInterval(countdownTimer);
        resendOtpBtn.disabled = false;
        resendOtpBtn.textContent = 'Resend OTP';
      }
    }, 1000);
  }

  async function handleResendOtp() {
    resendOtpBtn.disabled = true;
    try {
      const url = `https://qgin-backend-141088511442.asia-south1.run.app/auth/otpgen`;
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({ email: currentEmail }).toString()
      });

      if (response.ok) {
        showMessageBox('A new OTP has been sent.', 'success');
        startCountdown();
      } else {
        const errorText = await response.text();
        showMessageBox(`Error: ${errorText}`, 'error');
        resendOtpBtn.disabled = false;
      }
    } catch (error) {
      console.error('Failed to connect to server:', error);
      showMessageBox('Failed to connect to the server.', 'error');
      resendOtpBtn.disabled = false;
    }
  }

  function handleOtpInput(e) {
    const currentInput = e.target;
    let nextInput = currentInput.nextElementSibling;
    let prevInput = currentInput.previousElementSibling;

    if (e.key >= '0' && e.key <= '9' && currentInput.value.length === 1) {
      if (nextInput && nextInput.tagName === 'INPUT') nextInput.focus();
    } else if (e.key === 'Backspace' && currentInput.value.length === 0) {
      if (prevInput && prevInput.tagName === 'INPUT') prevInput.focus();
    }
  }

  async function handleVerifyOtp() {
    const otpCode = otpInputs.map(input => input.value).join('');
    if (otpCode.length !== 6 || !/^\d+$/.test(otpCode)) {
      showMessageBox('Please enter a valid 6-digit OTP.', 'error');
      return;
    }
    setLoadingState(verifyOtpBtn, verifyOtpText, verifyOtpSpinner, true);
    try {
      const url = `https://qgin-backend-141088511442.asia-south1.run.app/auth/validateotp`;
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({ email: currentEmail, inputOtp: otpCode }).toString()
      });
      if (response.ok) {
        showPage(setNewPasswordPage);
        showMessageBox('OTP verified successfully!', 'success');
        otpInputs.forEach(input => input.value = '');
      } else {
        showMessageBox('Invalid OTP. Please try again.', 'error');
      }
    } catch (error) {
      console.error('Failed to connect to server:', error);
      showMessageBox('Failed to connect to the server.', 'error');
    } finally {
      setLoadingState(verifyOtpBtn, verifyOtpText, verifyOtpSpinner, false);
    }
  }

  otpInputs.forEach(input => {
    input.addEventListener('keyup', handleOtpInput);
    input.addEventListener('keypress', (e) => { if (!/\d/.test(e.key)) e.preventDefault(); });
    input.addEventListener('paste', (e) => {
      e.preventDefault();
      const paste = (e.clipboardData || window.clipboardData).getData('text');
      if (paste.length === 6 && /^\d+$/.test(paste)) {
        otpInputs.forEach((otpInput, index) => { otpInput.value = paste[index] || ''; });
        verifyOtpBtn.focus();
      }
    });
  });
  verifyOtpBtn.addEventListener('click', handleVerifyOtp);
  resendOtpBtn.addEventListener('click', handleResendOtp);
  otpBackBtn.addEventListener('click', () => {
    showPage(passwordResetPage);
    clearInterval(countdownTimer);
  });

  // --- Set New Password Page Logic ---

  function updateRuleStatus(ruleElement, isValid) {
    const iconSpan = ruleElement.querySelector('.icon');
    ruleElement.classList.toggle('rule-text-valid', isValid);
    ruleElement.classList.toggle('rule-text-invalid', !isValid);
    iconSpan.innerHTML = isValid
            ? '<svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>'
            : '<svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>';
  }

  function validatePassword() {
    const password = newPasswordInput.value;
    const confirmPassword = confirmPasswordInput.value;
    const hasMinLength = password.length >= 8;
    const hasUppercase = /[A-Z]/.test(password);
    const hasLowercase = /[a-z]/.test(password);
    const hasDigit = /[0-9]/.test(password);
    const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);
    const passwordsMatch = password && password === confirmPassword;

    updateRuleStatus(minLengthRule, hasMinLength);
    updateRuleStatus(uppercaseRule, hasUppercase);
    updateRuleStatus(lowercaseRule, hasLowercase);
    updateRuleStatus(digitRule, hasDigit);
    updateRuleStatus(specialCharRule, hasSpecialChar);

    if (confirmPassword.length > 0 && !passwordsMatch) {
      confirmPasswordError.classList.remove('hidden');
      confirmPasswordInput.classList.add('error');
    } else {
      confirmPasswordError.classList.add('hidden');
      confirmPasswordInput.classList.remove('error');
    }
    resetPasswordBtn.disabled = !(hasMinLength && hasUppercase && hasLowercase && hasDigit && hasSpecialChar && passwordsMatch);
  }

  async function handleResetPassword() {
    const newPassword = newPasswordInput.value;
    setLoadingState(resetPasswordBtn, resetPasswordText, resetPasswordSpinner, true);
    try {
      const url = `https://qgin-backend-141088511442.asia-south1.run.app/auth/resetpassword`;
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({ email: currentEmail, password: newPassword }).toString()
      });
      if (response.ok) {
        showMessageBox('Password has been reset successfully! Redirecting to login...', 'success');
        setTimeout(() => {
            // CORRECTED: Redirect to the correct login page
            window.location.href = '/login';
        }, 2000);
      } else {
        const errorText = await response.text();
        showMessageBox(`Error: ${errorText}`, 'error');
      }
    } catch (error) {
      console.error('Failed to connect to server:', error);
      showMessageBox('Failed to connect to the server.', 'error');
    } finally {
      setLoadingState(resetPasswordBtn, resetPasswordText, resetPasswordSpinner, false);
    }
  }

  newPasswordInput.addEventListener('input', validatePassword);
  confirmPasswordInput.addEventListener('input', validatePassword);
  resetPasswordBtn.addEventListener('click', handleResetPassword);
  setPasswordBackBtn.addEventListener('click', () => {
    showPage(otpPage);
    newPasswordInput.value = '';
    confirmPasswordInput.value = '';
    validatePassword();
  });

  document.addEventListener('DOMContentLoaded', () => {
    validatePassword();
    emailInput.focus();
  });
