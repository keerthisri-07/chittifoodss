function initLogin() {
  // If already logged in, redirect to profile
  const currentUser = JSON.parse(localStorage.getItem('chittiCurrentUser') || 'null');
  if (currentUser) {
    window.location.href = 'profile.html';
    return;
  }

  const form = document.getElementById('login-form');
  const signupLink = document.getElementById('signup-link');

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value.trim();

    if (!email || !password) {
      showNotification('Please provide both email and password.', 'error');
      return;
    }

    const users = JSON.parse(localStorage.getItem('chittiUsers') || '[]');
    const existing = users.find((u) => u.email === email);

    if (existing) {
      if (existing.password !== password) {
        showNotification('Invalid password. Try again.', 'error');
        return;
      }
      // Login success
      localStorage.setItem('chittiCurrentUser', JSON.stringify(existing));
      showNotification('Welcome back! 👋', 'success');
    } else {
      // Create new account
      const newUser = {
        email,
        password,
        name: email.split('@')[0],
        phone: '',
        address: '',
        joinedAt: new Date().toISOString(),
      };
      users.push(newUser);
      localStorage.setItem('chittiUsers', JSON.stringify(users));
      localStorage.setItem('chittiCurrentUser', JSON.stringify(newUser));
      showNotification('Account created! Welcome! 🎉', 'success');
    }

    setTimeout(() => {
      window.location.href = 'index.html';
    }, 1000);
  });

  signupLink.addEventListener('click', (event) => {
    event.preventDefault();
    showNotification('Fill the form above and click Login to create an account.', 'info');
  });
}

window.addEventListener('DOMContentLoaded', initLogin);
