const API_URL = 'http://localhost:3000/api';

function checkAuth() {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    if (!user) {
        window.location.href = 'pages/login.html';
        return null;
    }
    return user;
}

document.addEventListener('DOMContentLoaded', () => {
    const user = checkAuth();
    if (user) {
        const userMenu = document.getElementById('user-menu');
        const userName = document.getElementById('user-name');
        const userInitial = document.getElementById('user-initial');
        
        if (userMenu) {
            userMenu.style.display = 'flex';
            if (userName) userName.textContent = user.name;
            if (userInitial) userInitial.textContent = user.name.charAt(0).toUpperCase();
        }
    }
    
    const badges = document.querySelectorAll('.badge');
    const emailForm = document.getElementById('email-form');
    const phoneForm = document.getElementById('phone-form');
    
    badges.forEach(badge => {
        badge.addEventListener('click', (e) => {
            const target = badge.getAttribute('data-for');
            badges.forEach(b => b.classList.remove('active'));
            badge.classList.add('active');
            
            if (target === 'email') {
                emailForm.style.display = 'block';
                phoneForm.style.display = 'none';
            } else {
                emailForm.style.display = 'none';
                phoneForm.style.display = 'block';
            }
        });
    });
    
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const activeBadge = document.querySelector('.badge.active');
            const contactType = activeBadge ? activeBadge.getAttribute('data-for') : 'email';
            
            if (contactType === 'email') {
                const email = document.getElementById('email').value;
                showNotification(`Thank you! We will contact you at ${email} soon.`, 'success');
            } else {
                const phone = document.getElementById('phone').value;
                showNotification(`Thank you! We will call you at ${phone} soon.`, 'success');
            }
            
            contactForm.reset();
        });
    }
});

function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 2rem;
        background: ${type === 'success' ? '#10b981' : '#ef4444'};
        color: white;
        border-radius: 5px;
        box-shadow: 0 4px 6px rgba(0,0,0,0.1);
        z-index: 10000;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transition = 'opacity 0.5s';
        setTimeout(() => notification.remove(), 500);
    }, 3000);
}

function logout() {
    localStorage.removeItem('currentUser');
    localStorage.removeItem('cart');
    window.location.href = 'pages/login.html';
}
