document.addEventListener('DOMContentLoaded', function () {
    // Mobile Menu Toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu');
    const nav = document.querySelector('nav');

    if (mobileMenuBtn && nav) {
        mobileMenuBtn.addEventListener('click', function () {
            nav.classList.toggle('active');
        });
    }

    // Modal Functionality  

   const loginBtn = document.getElementById('login-btn');
    const signupBtn = document.getElementById('signup-btn');
    const loginModal = document.getElementById('login-modal');
    const signupModal = document.getElementById('signup-modal');
    const closeButtons = document.querySelectorAll('.close');
    const showSignup = document.getElementById('show-signup');
    const showLogin = document.getElementById('show-login');

    if (loginBtn && loginModal) {
        loginBtn.addEventListener('click', function () {
            loginModal.style.display = 'block';
        });
    }

    if (signupBtn && signupModal) {
        signupBtn.addEventListener('click', function () {
            signupModal.style.display = 'block';
        });
    }

    closeButtons.forEach(function (button) {
        button.addEventListener('click', function () {
            if (loginModal) loginModal.style.display = 'none';
            if (signupModal) signupModal.style.display = 'none';
        });
    });

    if (showSignup && signupModal && loginModal) {
        showSignup.addEventListener('click', function (e) {
            e.preventDefault();
            loginModal.style.display = 'none';
            signupModal.style.display = 'block';
        });
    }

    if (showLogin && signupModal && loginModal) {
        showLogin.addEventListener('click', function (e) {
            e.preventDefault();
            signupModal.style.display = 'none';
            loginModal.style.display = 'block';
           
        });
    } 

    window.addEventListener('click', function (e) {
        if (e.target === loginModal) {
            loginModal.style.display = 'none';
        }
        if (e.target === signupModal) {
            signupModal.style.display = 'none';
        }
    });
    // Smooth scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });

                if (nav) {
                    nav.classList.remove('active');
                }
            }
        });
    });
    
});
