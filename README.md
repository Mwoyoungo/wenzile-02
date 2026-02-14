# Wenzile Consulting - Premium Corporate Website

A cutting-edge corporate consulting website with 3D WebGL effects, advanced animations, and integrated admin dashboard with real-time analytics.

## 🎯 Features

### Main Website
- **3D WebGL Hero** - Interactive 3D background with particle effects
- **Advanced Animations** - GSAP-powered scroll animations and transitions
- **Distortion Effects** - Image reveal animations with WebGL shaders
- **Skew Slider** - Premium portfolio showcase with skew effects
- **Parallax Scrolling** - Multi-layer parallax backgrounds
- **3D Tilt Cards** - Atropos.js powered interactive cards
- **Custom Cursor** - Animated cursor following
- **Services Showcase** - Interactive service cards with hover effects
- **Team Section** - Leadership profiles with animations
- **Portfolio Gallery** - Project showcase with filtering
- **Testimonials** - Client success stories carousel
- **Contact Form** - Real-time lead capture with localStorage

### Admin Dashboard (`/admin.html`)
- **Real-time Analytics**
  - Total Leads tracking
  - Unique Visitors count
  - Active Users (last 5 minutes)
  - Average Time on Site
- **Interactive Charts** (Fixed scrolling issue!)
  - Hourly traffic graph (24 hours)
  - Daily visits graph (7 days)
  - Proper height constraints
  - Smooth rendering
- **Lead Management**
  - View all contact submissions
  - Export to CSV
  - Clear all leads
  - Auto-refresh every 10 seconds

### Analytics Tracking
- Automatic page view tracking
- Session management
- Active user monitoring
- Time on site measurement
- All data stored in localStorage

## 🚀 Deployment

### Vercel Deployment
1. Push to GitHub
2. Import repository in Vercel
3. Deploy with default settings
4. Your site will be live!

### Manual Deployment
Simply upload all files to any web hosting service. No build process required.

## 📁 Project Structure

```
wenzile-02/
├── index.html              # Main website
├── admin.html              # Admin dashboard (FIXED GRAPHS!)
├── assets/                 # All assets
│   ├── css/                # Stylesheets
│   ├── fonts/              # Custom fonts
│   ├── img/                # Images
│   ├── js/                 # JavaScript files
│   │   ├── analytics.js        # Traffic tracking
│   │   ├── leads.js            # Form submission handler
│   │   ├── webgl.js            # 3D WebGL effects
│   │   ├── distortion-img.js   # Image distortion effects
│   │   ├── skew-slider/        # Premium slider
│   │   ├── parallax-scroll.js  # Parallax effects
│   │   ├── atropos.js          # 3D tilt effects
│   │   └── main.js             # Core functionality
│   └── scss/               # Source SCSS files
├── CHANGES.md              # Changelog
└── README.md               # This file
```

## 🎨 Design

- **Tagline:** "Structure. Fund. Grow."
- **Focus:** Premium 100% Black-Owned Strategic Advisory Firm
- **Color Scheme:** Dark theme with vibrant accents
- **UI Style:** Modern, premium, with advanced 3D effects
- **Technology:** WebGL, GSAP, Three.js-inspired effects

## 📊 Admin Access

Access the admin dashboard at: `/admin.html`

No login required - all data is stored locally in the browser.

**✅ FIXED:** Graph scrolling issue resolved with proper height constraints!

## 🔧 Technologies

- HTML5
- CSS3 / SCSS
- JavaScript (ES6+)
- WebGL / GLSL Shaders
- GSAP (GreenSock Animation Platform)
- Chart.js (for analytics)
- Atropos.js (3D tilt effects)
- Splitting.js (text animations)
- LocalStorage API

## 🎭 Advanced Features

- **WebGL Shaders** - Custom fragment shaders for image distortion
- **3D Parallax** - Multi-layer depth effects
- **Smooth Scrolling** - Locomotive Scroll integration
- **Text Splitting** - Character-by-character animations
- **Custom Cursor** - Interactive cursor with magnetic effects
- **Performance Optimized** - Lazy loading and efficient rendering

## 📞 Contact

**Wenzile Consulting**
- Phone: 079 472 7178
- Email: info@wenzile.com
- Location: Midrand, Gauteng, South Africa

## 📄 License

© 2025 Wenzile Consulting. All Rights Reserved.

---

**Structure. Fund. Grow.** 🚀

## 🔄 Recent Updates

- ✅ Fixed chart scrolling issue in admin dashboard
- ✅ Added proper height constraints to canvas elements
- ✅ Improved chart rendering performance
- ✅ Enhanced admin dashboard UX
