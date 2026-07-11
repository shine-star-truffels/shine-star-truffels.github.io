// ========== AUTHENTICATION ==========

const ADMIN_EMAIL = 'daod2142@gmail.com';
const DEFAULT_PASSWORD = 'SecurePassword123!'; // User should change this on first login

function handleLogin(event) {
    event.preventDefault();
    
    const email = document.getElementById('adminEmail').value.trim();
    const password = document.getElementById('adminPassword').value;
    const loginMessage = document.getElementById('loginMessage');
    
    // Validate email
    if (email !== ADMIN_EMAIL) {
        showMessage(loginMessage, 'Invalid email or password', 'error');
        return;
    }
    
    // Validate password
    const storedPassword = localStorage.getItem('adminPassword');
    const correctPassword = storedPassword || DEFAULT_PASSWORD;
    
    if (password !== correctPassword) {
        showMessage(loginMessage, 'Invalid email or password', 'error');
        return;
    }
    
    // Successful login
    sessionStorage.setItem('adminLoggedIn', 'true');
    sessionStorage.setItem('adminEmail', email);
    sessionStorage.setItem('loginTime', new Date().toLocaleString());
    
    showLoginScreen(false);
    loadDashboard();
}

function handleLogout() {
    if (confirm('Are you sure you want to logout?')) {
        sessionStorage.removeItem('adminLoggedIn');
        sessionStorage.removeItem('adminEmail');
        sessionStorage.removeItem('loginTime');
        showLoginScreen(true);
        document.getElementById('loginForm').reset();
    }
}

function isAuthenticated() {
    return sessionStorage.getItem('adminLoggedIn') === 'true';
}

function showLoginScreen(show) {
    document.getElementById('loginScreen').style.display = show ? 'flex' : 'none';
    document.getElementById('dashboardScreen').style.display = show ? 'none' : 'block';
}

// ========== PRODUCT MANAGEMENT ==========

function handleProductUpdate(event) {
    event.preventDefault();
    
    const productData = {
        title: document.getElementById('productTitle').value,
        description: document.getElementById('productDescription').value,
        price: document.getElementById('productPrice').value,
        heroImage: document.getElementById('heroImage').value
    };
    
    // Validate
    if (!productData.title || !productData.description || !productData.price || !productData.heroImage) {
        showMessage(document.getElementById('productMessage'), 'Please fill in all fields', 'error');
        return;
    }
    
    // Save to localStorage
    localStorage.setItem('productData', JSON.stringify(productData));
    showMessage(document.getElementById('productMessage'), 'Product information updated successfully!', 'success');
    
    // Update preview
    updatePreview();
}

function loadProductForm() {
    const data = JSON.parse(localStorage.getItem('productData') || JSON.stringify({
        title: 'Premium Handcrafted Truffles',
        description: 'Experience the ultimate luxury. Our handcrafted truffles are made with the finest ingredients, perfect for special occasions or as a gift for someone you love.',
        price: '35',
        heroImage: 'https://via.placeholder.com/500x500?text=Premium+Truffles'
    }));
    
    document.getElementById('productTitle').value = data.title;
    document.getElementById('productDescription').value = data.description;
    document.getElementById('productPrice').value = data.price;
    document.getElementById('heroImage').value = data.heroImage;
    
    updatePreview();
}

function updatePreview() {
    const data = JSON.parse(localStorage.getItem('productData') || '{}');
    document.getElementById('previewTitle').textContent = data.title || '-';
    document.getElementById('previewDesc').textContent = data.description || '-';
    document.getElementById('previewPrice').textContent = data.price || '-';
}

// ========== CONTACT MESSAGES ==========

function loadMessages() {
    const messages = JSON.parse(localStorage.getItem('contactMessages') || '[]');
    const messagesList = document.getElementById('messagesList');
    const clearBtn = document.getElementById('clearBtn');
    
    if (messages.length === 0) {
        messagesList.innerHTML = '<p style="color: #999;">No messages yet</p>';
        clearBtn.style.display = 'none';
        return;
    }
    
    clearBtn.style.display = 'block';
    messagesList.innerHTML = messages.map((msg, index) => `
        <div class="message-item">
            <strong>${msg.name}</strong>
            <p>${msg.message}</p>
            <p>${msg.email}</p>
            <small>${new Date(msg.timestamp).toLocaleString()}</small>
            <button onclick="deleteMessage(${index})" style="background: #e74c3c; color: white; border: none; padding: 0.25rem 0.75rem; border-radius: 3px; cursor: pointer; margin-top: 0.5rem; font-size: 0.85rem;">Delete</button>
        </div>
    `).join('');
}

function deleteMessage(index) {
    if (confirm('Delete this message?')) {
        const messages = JSON.parse(localStorage.getItem('contactMessages') || '[]');
        messages.splice(index, 1);
        localStorage.setItem('contactMessages', JSON.stringify(messages));
        loadMessages();
    }
}

function clearMessages() {
    if (confirm('Are you sure you want to delete all messages? This cannot be undone.')) {
        localStorage.setItem('contactMessages', JSON.stringify([]));
        loadMessages();
    }
}

// ========== PASSWORD MANAGEMENT ==========

function handlePasswordChange(event) {
    event.preventDefault();
    
    const newPassword = document.getElementById('newPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const passwordMessage = document.getElementById('passwordMessage');
    
    if (newPassword.length < 8) {
        showMessage(passwordMessage, 'Password must be at least 8 characters', 'error');
        return;
    }
    
    if (newPassword !== confirmPassword) {
        showMessage(passwordMessage, 'Passwords do not match', 'error');
        return;
    }
    
    localStorage.setItem('adminPassword', newPassword);
    showMessage(passwordMessage, 'Password changed successfully!', 'success');
    document.getElementById('passwordForm').reset();
}

// ========== SECURITY INFO ==========

function loadSecurityInfo() {
    document.getElementById('currentUser').textContent = sessionStorage.getItem('adminEmail') || '-';
    document.getElementById('loginTime').textContent = sessionStorage.getItem('loginTime') || '-';
}

// ========== UTILITIES ==========

function showMessage(element, text, type) {
    element.textContent = text;
    element.className = 'message ' + type;
    setTimeout(() => {
        element.className = 'message';
    }, 4000);
}

function loadDashboard() {
    loadProductForm();
    loadMessages();
    loadSecurityInfo();
}

// ========== INITIALIZATION ==========

document.addEventListener('DOMContentLoaded', function() {
    // Check if user is authenticated
    if (isAuthenticated()) {
        showLoginScreen(false);
        loadDashboard();
    } else {
        showLoginScreen(true);
    }
});
