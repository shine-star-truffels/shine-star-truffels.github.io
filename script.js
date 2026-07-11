// ========================================
// FORM HANDLING
// ========================================

const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form values
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    
    // Basic validation
    if (!name || !email || !message) {
        showFormMessage('Please fill in all fields', 'error');
        return;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showFormMessage('Please enter a valid email address', 'error');
        return;
    }
    
    // Store form data (you can integrate with backend/email service)
    console.log('Form Data:', { name, email, message });
    
    // Show success message
    showFormMessage('Thank you for your message! We will get back to you within 24 hours.', 'success');
    
    // Reset form
    contactForm.reset();
    
    // Clear message after 5 seconds
    setTimeout(() => {
        formMessage.style.display = 'none';
    }, 5000);
});

function showFormMessage(text, type) {
    formMessage.textContent = text;
    formMessage.className = 'form-message ' + type;
    formMessage.style.display = 'block';
}

// ========================================
// COPY TO CLIPBOARD FUNCTIONS
// ========================================

function copyToClipboard(elementId) {
    const element = document.getElementById(elementId);
    const text = element.textContent;
    
    navigator.clipboard.writeText(text).then(() => {
        showNotification('Copied to clipboard!');
    }).catch(() => {
        // Fallback for older browsers
        const textArea = document.createElement('textarea');
        textArea.value = text;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
        showNotification('Copied to clipboard!');
    });
}

function copyIBANInfo() {
    const accountHolder = document.getElementById('accountHolder').textContent;
    const iban = document.getElementById('ibanAddress').textContent;
    const text = `Account Holder: ${accountHolder}\nIBAN: ${iban}`;
    
    navigator.clipboard.writeText(text).then(() => {
        showNotification('IBAN info copied to clipboard!');
    }).catch(() => {
        // Fallback
        const textArea = document.createElement('textarea');
        textArea.value = text;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
        showNotification('IBAN info copied to clipboard!');
    });
}

function showNotification(message) {
    // Create a temporary notification
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background-color: #4CAF50;
        color: white;
        padding: 15px 20px;
        border-radius: 5px;
        z-index: 9999;
        font-weight: 600;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ========================================
// SMOOTH SCROLL HELPER
// ========================================

function scrollToContact() {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
    }
}

// ========================================
// FAQ ACCORDION (OPTIONAL)
// ========================================

const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
    item.addEventListener('click', function() {
        // Toggle active state
        this.classList.toggle('active');
    });
});

// ========================================
// LAZY LOADING FOR IMAGES (PERFORMANCE)
// ========================================

if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.classList.add('loaded');
                    observer.unobserve(img);
                }
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => imageObserver.observe(img));
}

// ========================================
// PRINT EDITING GUIDE
// ========================================

console.log(`
╔════════════════════════════════════════════════════════════════╗
║  WEBSITE EDITING GUIDE                                          ║
╠════════════════════════════════════════════════════════════════╣
║  Edit the following in index.html:                              ║
║  1. Product Name: Look for 'id="productName"'                 ║
║  2. Product Description: Look for 'id="productDescription"'   ║
║  3. Product Price: Look for 'id="productPrice"'               ║
║  4. Hero Image: Look for 'id="mainProductImage"'              ║
║  5. Gallery Photos: Add more <div class="gallery-item">       ║
║  6. Bitcoin Address: Look for 'id="bitcoinAddress"'           ║
║  7. IBAN: Look for 'id="ibanAddress"'                         ║
║  8. Account Holder: Look for 'id="accountHolder"'             ║
║  9. FAQ: Modify .faq-item sections                             ║
║  10. About Us: Edit .about-section                             ║
╚════════════════════════════════════════════════════════════════╝
`);
