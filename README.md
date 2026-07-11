# My Premium Product Website

A clean, modern, mobile-friendly website for selling a single product online. Built with pure HTML, CSS, and JavaScript for easy hosting on GitHub Pages.

## Features

✅ **Product Showcase**
- Large product photo at the top
- Product name, description, and price
- "Order Now" button with smooth scroll to contact
- Professional hero section

✅ **Photo Gallery**
- Display multiple product photos
- Easy to add more photos
- Responsive grid layout
- Hover animations

✅ **Payment Methods**
- Bitcoin wallet address with QR code
- Bank transfer (IBAN) information
- Copy-to-clipboard functionality
- Professional payment section layout

✅ **Contact Form**
- Name, Email, and Message fields
- Form validation
- Success/error messages
- Fully responsive

✅ **Additional Sections**
- About Us - Tell your story
- FAQ - Answer common questions
- Responsive Navigation
- Professional Footer

✅ **Design Features**
- Modern gradient design
- Fully responsive (mobile, tablet, desktop)
- Fast loading
- Clean, professional appearance
- Smooth animations and transitions

## How to Edit Your Website

### 1. **Change Product Information**

Open `index.html` and find these sections:

```html
<!-- EDIT: Change product name below -->
<h1 id="productName">Premium Handmade Watch</h1>

<!-- EDIT: Change product description below -->
<p id="productDescription" class="product-description">...

<!-- EDIT: Change price below -->
<p class="price"><span id="productPrice">299.99</span> EUR</p>

<!-- EDIT: Change the product image URL below -->
<img id="mainProductImage" src="https://via.placeholder.com/500x500?text=Your+Product+Photo" alt="Premium Product">
```

### 2. **Add Product Photos to Gallery**

Find the gallery section and add more items:

```html
<div class="gallery-grid" id="galleryGrid">
    <div class="gallery-item">
        <img src="YOUR_IMAGE_URL" alt="Product photo">
    </div>
    <!-- Add more items like above -->
</div>
```

### 3. **Update Bitcoin Wallet Address**

Find this section:

```html
<!-- EDIT: Your Bitcoin wallet address is below -->
<p id="bitcoinAddress" class="wallet-address">bc1qzpkgwavs3h768rjtvkqza8mfwcvvtq8hs23ls0</p>

<!-- EDIT: Update QR code URL with your Bitcoin address -->
<img id="bitcoinQR" src="https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=bitcoin:bc1qzpkgwavs3h768rjtvkqza8mfwcvvtq8hs23ls0" alt="Bitcoin QR Code">
```

**To update the QR code:**
1. Replace `bc1qzpkgwavs3h768rjtvkqza8mfwcvvtq8hs23ls0` with your wallet address in the URL
2. The QR code will update automatically

### 4. **Update Bank Transfer Details**

Find this section:

```html
<!-- EDIT: Change account holder name here -->
<span id="accountHolder" class="info-value">Your Name</span>

<!-- EDIT: Your IBAN is here -->
<span id="ibanAddress" class="info-value">FR7617238000010026909849080</span>
```

### 5. **Update About Us Section**

Find and edit:

```html
<section id="about" class="about-section">
    <div class="container">
        <h2>About Us</h2>
        <!-- EDIT: Change your about us text below -->
        <p>Your text here...</p>
    </div>
</section>
```

### 6. **Update FAQ Section**

Find and add/edit FAQ items:

```html
<div class="faq-item">
    <h3 class="faq-question">Your Question?</h3>
    <p class="faq-answer">Your answer here</p>
</div>
```

## How to Host on GitHub Pages

1. **Upload the files to your repository**
   - Push the `index.html`, `styles.css`, and `script.js` files to your GitHub repository
   - Repository name must be: `yourusername.github.io`

2. **Your website will be live at:**
   ```
   https://yourusername.github.io
   ```

3. **Settings**
   - GitHub Pages is enabled by default for `username.github.io` repositories
   - Visit your repository settings to verify

## Image Hosting

You need to host your product images somewhere accessible via URL:

**Free Image Hosting Options:**
- **Imgur** - https://imgur.com (drag and drop upload)
- **Cloudinary** - https://cloudinary.com (free tier)
- **GitHub** - Upload images to your repo and use raw GitHub URLs
- **imgbb** - https://imgbb.com (free image hosting)
- **Photobucket** - https://photobucket.com

**To use images from your GitHub repository:**
1. Upload image files to your repo folder
2. Use this URL format: `https://raw.githubusercontent.com/yourusername/yourusername.github.io/main/images/yourimage.jpg`

## Customization Tips

### Change Colors
Edit `styles.css` and look for:
```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```
Replace the hex colors (#667eea, #764ba2) with your preferred colors.

### Change Font
Edit `styles.css`:
```css
font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
```

### Add More Payment Methods
Edit `index.html` and add new `<div class="payment-method">` blocks following the same structure.

## Form Handling

The contact form currently stores data in the browser console. To actually send emails:

**Option 1: Email Service (Recommended)**
- Use Formspree (https://formspree.io/) - Free
- Use Basin (https://basin.com/) - Free

**Option 2: Backend Service**
- Use Firebase, Netlify Functions, or similar

## Browser Support
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance
- Fully responsive
- Fast loading times
- Optimized for mobile
- No external dependencies (except image URLs)

## License
Free to use and modify for your business.

## Support

If you need help:
1. Check the comments in `index.html` - they show exactly where to edit
2. Look for the "EDIT:" comments in the code
3. Refer to this README for detailed instructions

---

**Happy selling! 🚀**
