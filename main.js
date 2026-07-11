// ========== LOCAL STORAGE FUNCTIONS ==========

function getProductData() {
    const defaultData = {
        title: 'Premium Handcrafted Truffles',
        description: 'Experience the ultimate luxury. Our handcrafted truffles are made with the finest ingredients, perfect for special occasions or as a gift for someone you love.',
        price: '35',
        heroImage: 'https://via.placeholder.com/500x500?text=Premium+Truffles'
    };
    const stored = localStorage.getItem('productData');
    return stored ? JSON.parse(stored) : defaultData;
}

function updatePageContent() {
    const data = getProductData();
    document.getElementById('productTitle').textContent = data.title;
    document.getElementById('productDescription').textContent = data.description;
    document.getElementById('productPrice').textContent = data.price;
    document.getElementById('heroImage').src = data.heroImage;
}

// ========== SCROLL FUNCTION ==========

function scrollToOrder() {
    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
}

// ========== COPY TO CLIPBOARD ==========

function copyToClipboard(elementId, message) {
    const element = document.getElementById(elementId);
    const text = element.textContent;
    
    navigator.clipboard.writeText(text).then(() => {
        showNotification(message || 'Copied to clipboard!');
    }).catch(() => {
        const textArea = document.createElement('textarea');
        textArea.value = text;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
        showNotification(message || 'Copied to clipboard!');
    });
}

function showNotification(message) {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background-color: var(--success-color, #27ae60);
        color: white;
        padding: 15px 20px;
        border-radius: 5px;
        z-index: 9999;
        font-weight: 600;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// ========== CONTACT FORM ==========

function handleContactForm(event) {
    event.preventDefault();
    
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    const formMessage = document.getElementById('formMessage');
    
    if (!name || !email || !message) {
        showFormMessage('Please fill in all fields', 'error');
        return;
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showFormMessage('Please enter a valid email address', 'error');
        return;
    }
    
    // Store message in localStorage
    const messages = JSON.parse(localStorage.getItem('contactMessages') || '[]');
    messages.push({
        name,
        email,
        message,
        timestamp: new Date().toISOString()
    });
    localStorage.setItem('contactMessages', JSON.stringify(messages));
    
    // Show success message
    showFormMessage('Thank you! Your message has been saved. We will contact you at ' + email, 'success');
    document.getElementById('contactForm').reset();
    
    setTimeout(() => {
        formMessage.style.display = 'none';
    }, 5000);
}

function showFormMessage(text, type) {
    const formMessage = document.getElementById('formMessage');
    formMessage.textContent = text;
    formMessage.className = 'form-message ' + type;
    formMessage.style.display = 'block';
}

// ========== INITIALIZE ==========

document.addEventListener('DOMContentLoaded', function() {
    updatePageContent();
});
