# 🎵 Sound Engineer Portfolio Website

A modern, responsive, and fully functional portfolio website for sound engineers built with **pure HTML, CSS, and JavaScript** (no frameworks required).

## 📋 Table of Contents

- [Features](#features)
- [Project Structure](#project-structure)
- [Setup Instructions](#setup-instructions)
- [File Descriptions](#file-descriptions)
- [Customization Guide](#customization-guide)
- [Browser Compatibility](#browser-compatibility)
- [Optional Improvements](#optional-improvements)
- [Troubleshooting](#troubleshooting)

---

## ✨ Features

### Core Functionality

✅ **Fully Responsive Design** - Works seamlessly on desktop, tablet, and mobile  
✅ **Dark Modern Theme** - Professional neon blue and purple color scheme  
✅ **Smooth Animations** - Scroll-triggered fade-ins with staggered animations  
✅ **Mobile Navigation** - Hamburger menu for smaller screens  
✅ **Contact Form** - Email validation and user feedback  
✅ **SEO Optimized** - Semantic HTML structure with meta tags  
✅ **Performance Optimized** - Lazy loading, debounce, and throttle functions  
✅ **Accessibility Features** - Keyboard navigation, focus states, ARIA labels

### Sections Included

1. **Hero Section** - Welcome banner with CTA buttons and social links
2. **About** - Bio, education, background, and statistics
3. **Services** - 6 core audio services with descriptions
4. **Projects** - 6 portfolio projects with images and tags
5. **Testimonials** - 3 client reviews with 5-star ratings
6. **Contact** - Contact form with validation
7. **Footer** - Social links and copyright

---

## 📁 Project Structure

```
deego/
├── index.html        # Main HTML file (all semantic markup)
├── style.css         # All styling and animations
├── script.js         # Interactive features and animations
└── README.md         # This file
```

### File Sizes

- **index.html**: ~12 KB (fully structured with dummy content)
- **style.css**: ~15 KB (responsive, animations, dark theme)
- **script.js**: ~12 KB (interactions, form handling, scroll effects)
- **Total**: ~39 KB (minimal, fast-loading)

---

## 🚀 Setup Instructions

### Option 1: Local Development (Recommended)

#### Step 1: Open Files Locally

1. Navigate to your project folder:

   ```
   c:\Users\ASUS\OneDrive\Desktop\deego
   ```

2. Right-click on `index.html` and select **"Open with"** → Your preferred browser
   - **Chrome**: Best performance
   - **Firefox**: Great for development
   - **Safari**: If on macOS
   - **Edge**: Windows default

Note about the hero image:

- The site now uses a right-aligned hero image in the hero graphic area. To use your own image, place it in the project under `assets/hero-right.jpg` (create the `assets` folder if it doesn't exist) or update the path in `style.css` (`.hero-graphic { background-image: url('./assets/hero-right.jpg') }`).

#### Step 2: View Live Changes (Optional - Use Live Server)

If you have **VS Code** installed:

1. Open the folder in VS Code
2. Install the **"Live Server"** extension:

   - Click Extensions (Ctrl+Shift+X)
   - Search for "Live Server" by Ritwick Dey
   - Click Install

3. Right-click on `index.html` → **"Open with Live Server"**
   - Browser will auto-open at `http://localhost:5500`
   - Page auto-refreshes when you save files

### Option 2: Using Python Simple HTTP Server

If Python is installed on your system:

```powershell
# Navigate to your project folder
cd "c:\Users\ASUS\OneDrive\Desktop\deego"

# Python 3.x
python -m http.server 8000

# Then open: http://localhost:8000
```

### Option 3: Using Node.js HTTP Server

If Node.js is installed:

```powershell
# Install http-server globally (one-time)
npm install -g http-server

# Navigate to project folder
cd "c:\Users\ASUS\OneDrive\Desktop\deego"

# Start server
http-server

# Open: http://localhost:8080
```

### Option 4: Deploy Online (Free Options)

#### **Netlify (Recommended)**

1. Go to https://netlify.com
2. Click "Deploy" → Drag and drop your folder
3. Site is live instantly with auto-HTTPS

#### **GitHub Pages**

1. Create GitHub account and repository
2. Push these three files
3. Enable Pages in repo settings
4. Free hosting with custom domain option

#### **Vercel**

1. Go to https://vercel.com
2. Import your project
3. Deploy with one click

---

## 📄 File Descriptions

### `index.html` - Structure

**Purpose**: Semantic HTML5 markup for the entire portfolio

**Key Sections**:

```html
<!-- Navigation -->
<header class="navbar">...</header>

<!-- Hero Section -->
<section id="home" class="hero">...</section>

<!-- About Section -->
<section id="about" class="about">...</section>

<!-- Services Section -->
<section id="services" class="services">...</section>

<!-- Projects Section -->
<section id="projects" class="projects">...</section>

<!-- Testimonials Section -->
<section id="testimonials" class="testimonials">...</section>

<!-- Contact Section -->
<section id="contact" class="contact">...</section>

<!-- Footer -->
<footer class="footer">...</footer>
```

**External Resources Used**:

- Google Fonts (Poppins, Roboto)
- Font Awesome Icons (social icons, service icons)

### `style.css` - Styling & Animations

**Purpose**: Complete styling with dark theme, animations, and responsive design

**Key Features**:

- CSS Variables for easy color customization
- Flexbox and CSS Grid layouts
- Smooth transitions and animations
- Media queries for responsive design (1024px, 768px, 480px breakpoints)
- Gradient backgrounds and glow effects
- Hover states and interactive feedback

**Color Scheme**:

```css
--primary-dark: #0a0e27; /* Dark navy background */
--secondary-blue: #00d4ff; /* Neon cyan accent */
--accent-purple: #a78bfa; /* Purple gradient */
--text-white: #ffffff; /* Primary text */
--text-light: #c9c9c9; /* Secondary text */
```

**Animations**:

- `fadeIn` - Elements fade in on scroll
- `slideInUp` - Hero title slides up
- `wave` - Waveform animation in hero
- `float` - Floating gradient background

### `script.js` - Interactivity

**Purpose**: All JavaScript functionality without any external libraries

**Core Features**:

1. **Intersection Observer API** - Lazy animation trigger on scroll
2. **Mobile Menu** - Hamburger menu with toggle animation
3. **Active Link Detection** - Updates nav link styling on scroll
4. **Smooth Scroll** - Click nav links for smooth page scroll
5. **Form Validation** - Email validation and user feedback
6. **Project Interactions** - Play button feedback
7. **Parallax Effect** - Subtle movement on hero graphic
8. **Accessibility** - Keyboard support, focus states
9. **Performance** - Debounce, throttle, lazy loading
10. **Analytics Tracking** - Basic event tracking

---

## 🎨 Customization Guide

### Change Your Name & Content

**In `index.html`**, find and replace:

```html
<!-- Line ~50: Hero Title -->
<h1 class="hero-title">Amal Johnson</h1>
<!-- Change to: -->
<h1 class="hero-title">Your Name</h1>

<!-- Line ~52: Subtitle -->
<p class="hero-subtitle">Sound Engineer & Audio Producer</p>
<!-- Change to your professional title -->

<!-- Line ~86: Logo/Studio Name -->
<span>Amal Sound Lab</span>
<!-- Change to your studio name -->
```

### Update Colors

**In `style.css`**, modify CSS variables:

```css
:root {
  --primary-dark: #0a0e27; /* Change background */
  --secondary-blue: #00d4ff; /* Change accent color */
  --accent-purple: #a78bfa; /* Change gradient color */
}
```

#### Color Palette Ideas:

**Cool Professional**:

```css
--secondary-blue: #00a8e8; /* Ocean blue */
--accent-purple: #00d4ff; /* Cyan */
```

**Warm Energetic**:

```css
--secondary-blue: #ff6b35; /* Orange */
--accent-purple: #f7931e; /* Gold */
```

**Minimal Modern**:

```css
--secondary-blue: #0066ff; /* Bright blue */
--accent-purple: #ff0066; /* Neon pink */
```

### Add Your Social Media Links

**In `index.html`**, update social media URLs:

```html
<!-- Line ~75: Hero Social Links -->
<a href="https://youtube.com/yourchannelname" title="YouTube">
  <i class="fab fa-youtube"></i>
</a>
<a href="https://instagram.com/yourprofile" title="Instagram">
  <i class="fab fa-instagram"></i>
</a>
<!-- Update all social links similarly -->
```

### Replace Project Images

**Option 1: Use Different Unsplash URLs**

In `index.html`, find project images and modify URLs:

```html
<img
  src="https://images.unsplash.com/photo-NEW-ID?w=500&h=300&fit=crop"
  alt="Project"
/>
```

Visit https://unsplash.com to find images and use photo IDs.

**Option 2: Use Local Images**

1. Place images in your folder
2. Change src path:

```html
<!-- Instead of: -->
<img src="https://images.unsplash.com/..." />

<!-- Use local: -->
<img src="./images/my-project.jpg" />
```

### Change Font Styles

**In `style.css`**, update font-family:

```css
/* Current: Poppins for headings, Roboto for body */

/* Alternative Combinations: */

/* Geometric: */
body {
  font-family: "Montserrat", sans-serif;
}
h1,
h2,
h3 {
  font-family: "Raleway", sans-serif;
}

/* Elegant: */
body {
  font-family: "Lato", sans-serif;
}
h1,
h2,
h3 {
  font-family: "Playfair Display", sans-serif;
}

/* Minimal: */
body {
  font-family: "Inter", sans-serif;
}
h1,
h2,
h3 {
  font-family: "Space Grotesk", sans-serif;
}
```

Then add to `index.html` head:

```html
<link
  href="https://fonts.googleapis.com/css2?family=NewFont:wght@400;600;700&display=swap"
  rel="stylesheet"
/>
```

### Update Contact Information

**In `index.html`**, search and update:

```html
<!-- Email -->
<a href="mailto:amal@soundlab.com">amal@soundlab.com</a>
<!-- Change to your email -->

<!-- Phone -->
<a href="tel:+1-555-0123">+1 (555) 0123</a>
<!-- Change to your phone -->

<!-- Location -->
<p>San Francisco, CA</p>
<!-- Change to your location -->
```

### Enable Real Email Form Submission

**Option 1: FormSubmit.co (Free, No Backend)**

1. In `script.js`, uncomment lines ~210-225:

```javascript
const formData = new FormData(contactForm);
fetch('https://formsubmit.co/YOUR-EMAIL@example.com', {
    method: 'POST',
    body: formData
})
.then(...)
```

2. Replace `YOUR-EMAIL@example.com` with your email

3. Test by submitting the form

**Option 2: Formspree (Free, More Features)**

```javascript
fetch("https://formspree.io/f/YOUR-FORM-ID", {
  method: "POST",
  body: formData,
  headers: { Accept: "application/json" },
});
```

Get form ID from https://formspree.io

---

## 🌐 Browser Compatibility

| Browser | Version | Status           |
| ------- | ------- | ---------------- |
| Chrome  | Latest  | ✅ Full Support  |
| Firefox | Latest  | ✅ Full Support  |
| Safari  | 12+     | ✅ Full Support  |
| Edge    | Latest  | ✅ Full Support  |
| Opera   | Latest  | ✅ Full Support  |
| IE 11   | -       | ❌ Not Supported |

**Supported Features**:

- CSS Grid and Flexbox
- CSS Variables
- Intersection Observer API
- ES6 JavaScript
- Backdrop Filter

---

## 📱 Responsive Breakpoints

```
Desktop:     1200px+
Tablet:      768px - 1024px
Mobile:      480px - 767px
Small Mobile: Below 480px
```

Test on different devices:

1. Chrome DevTools: `F12` → Device Toolbar (Ctrl+Shift+M)
2. Resize browser window
3. Test on actual devices

---

## 🚀 Optional Improvements & Next Steps

### 1. **Audio Waveform Visualization**

Use **Web Audio API** to display real-time waveforms:

```javascript
// Play audio and visualize with Canvas
const audioContext = new (window.AudioContext || window.webkitAudioContext)();
const analyser = audioContext.createAnalyser();
```

### 2. **Dark/Light Mode Toggle**

Add theme switcher in navbar:

```javascript
// Toggle between dark and light theme
localStorage.setItem("theme", "light");
document.documentElement.setAttribute("data-theme", "light");
```

### 3. **Blog Section**

Add a blog page with articles about sound engineering tips

### 4. **Portfolio Filtering**

Filter projects by genre, service type, or year

### 5. **Email Newsletter**

Integrate Mailchimp or ConvertKit for email subscriptions

### 6. **Analytics Integration**

Add Google Analytics, Mixpanel, or Hotjar:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
```

### 7. **Progressive Web App (PWA)**

Add service worker for offline access:

```javascript
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js");
}
```

### 8. **Audio Player Widget**

Integrate Spotify Web Playback SDK or custom player

### 9. **Admin Dashboard**

Create backend to manage projects and testimonials dynamically

### 10. **Client Booking System**

Integrate Calendly or Stripe for session booking and payments

---

## 🔧 Troubleshooting

### Images Not Loading

**Problem**: Unsplash images show broken image icon

**Solution**:

1. Check internet connection
2. Update image URLs
3. Use local images instead

### Mobile Menu Not Working

**Problem**: Hamburger menu doesn't toggle

**Solution**:

1. Clear browser cache (Ctrl+Shift+Delete)
2. Check `script.js` is loaded (F12 → Console)
3. Verify `hamburger` ID exists in HTML

### Form Not Submitting

**Problem**: Contact form shows error

**Solution**:

1. Check all fields are filled
2. Verify email format is correct
3. Check browser console for errors (F12)
4. Enable FormSubmit.co in script.js

### Styles Not Applying

**Problem**: Page looks unstyled

**Solution**:

1. Clear cache (Ctrl+Shift+Delete)
2. Verify `style.css` is in same folder
3. Check file paths are correct
4. Hard refresh page (Ctrl+Shift+R)

### Animations Not Playing

**Problem**: No fade-in animations on scroll

**Solution**:

1. Check JavaScript is enabled
2. Open console (F12) for errors
3. Verify Intersection Observer support (modern browsers only)
4. Scroll past elements to trigger animations

### Page Looks Different on Mobile

**Problem**: Layout breaks on small screens

**Solution**:

1. Test with Chrome DevTools device toolbar
2. Ensure viewport meta tag is in HTML head
3. Check CSS media queries are working
4. Test on actual mobile device

---

## 📚 Learning Resources

### HTML & Semantic Structure

- https://developer.mozilla.org/en-US/docs/Web/HTML
- https://html.spec.whatwg.org/

### CSS Modern Features

- https://developer.mozilla.org/en-US/docs/Web/CSS
- https://css-tricks.com/guides/

### JavaScript Vanilla

- https://developer.mozilla.org/en-US/docs/Web/JavaScript
- https://javascript.info/

### Web Performance

- https://web.dev/performance/
- https://developers.google.com/speed

### Accessibility

- https://www.w3.org/WAI/fundamentals/
- https://www.a11y-101.com/

---

## 📞 Support & Questions

If you encounter issues:

1. **Check the console** (F12 → Console tab)
2. **Search online** for error message
3. **Read file comments** for implementation notes
4. **Try troubleshooting section** above
5. **Validate HTML** at https://validator.w3.org/
6. **Test CSS** at https://jigsaw.w3.org/css-validator/

---

## 📄 License

This portfolio template is free to use and modify for personal or commercial projects.

---

## 🎉 Next Steps

1. ✅ Open `index.html` in your browser
2. ✅ Customize your name, colors, and content
3. ✅ Test all features and animations
4. ✅ Deploy to Netlify or GitHub Pages
5. ✅ Share with clients and employers!

---

**Happy building! 🚀 If you need any modifications or have questions, feel free to ask.**

---

_Created: November 2025_  
_Portfolio Template Version: 1.0_
