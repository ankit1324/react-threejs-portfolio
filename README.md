# 🚀 Ankit Chaudhary's Portfolio

A stunning, interactive 3D portfolio built with React, Three.js, and Framer Motion.

## ✨ Features

### 🎨 Visual Excellence
- **Custom Cursor System** - Unique animated cursor with trail effects and magnetic interactions
- **Interactive Particles** - Mouse-reactive particle system with pulsing glows
- **3D Elements** - Three.js powered 3D models and animations
- **Multiple Background Layers** - Aurora effects, beams, grid patterns, and noise texture
- **Spotlight Effect** - Mouse-tracking ambient lighting
- **Glass Morphism** - Modern frosted glass UI elements

### 🎯 Interaction Design
- **Magnetic Buttons** - Buttons that follow your mouse with smooth spring physics
- **Glow Cards** - Project cards with mouse-tracking glow effects
- **3D Tilt Cards** - Interactive cards with 3D perspective
- **Command Palette** - Press `Cmd/Ctrl + K` for quick navigation
- **Floating Action Menu** - Quick access to social links
- **Smooth Scrolling** - Buttery smooth anchor link navigation

### 🎬 Animation System
- **Staggered Reveals** - Elements animate in sequence
- **Parallax Scrolling** - Depth-based scroll effects
- **Typewriter Effects** - Auto-typing text animations
- **Animated Counters** - Smooth number counting animations
- **Orbital Animations** - Skills displayed in orbital motion
- **Timeline Animations** - Vertical timeline with scroll reveals
- **Carousel Transitions** - Smooth testimonial carousel

### 🧩 Components (32+)
- Command Palette
- Floating Action Button
- Magnetic Buttons
- Glow Cards
- 3D Tilt Cards
- Animated Borders
- Progressive Images
- Skills Orbit
- Skill Radar Chart
- Animated Counters
- Typewriter Effect
- Parallax Sections
- Code Blocks
- Timeline Vertical
- Testimonials Carousel
- Achievement Badges
- Social Proof Stats
- Interactive Globe
- And more...

### ⚡ Performance
- GPU-accelerated animations
- Lazy loading components
- Intersection observers for scroll animations
- Optimized re-renders
- Smooth 60fps animations
- Code splitting ready

## 🛠️ Tech Stack

- **React 18** - UI library
- **Three.js** - 3D graphics
- **React Three Fiber** - React renderer for Three.js
- **Framer Motion** - Animation library
- **Tailwind CSS** - Utility-first CSS
- **Vite** - Build tool
- **EmailJS** - Contact form
- **React Router** - Navigation

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ (the Ask AI function uses the built-in fetch)
- npm (the repository's lockfile is package-lock.json)

### Installation

```bash
# Clone the repository
git clone https://github.com/ankit1324/portfolio.git

# Navigate to project directory
cd portfolio

# Install dependencies
npm install

# Start development server
npm run dev
```

### Environment Variables

The Ask AI form calls `/api/ask`, a Vercel function (`api/ask.js`) that holds the Gemini key on the
server. Set these in the Vercel project's environment variables, and for local work in a `.env` file
in the root directory (git-ignored):

```env
GEMINI_API_KEY=your_gemini_api_key_here
# Optional, defaults to gemini-3.5-flash-lite
GEMINI_MODEL=gemini-3.5-flash-lite
```

Do not prefix them with `VITE_`: Vite copies `VITE_` variables into the browser bundle.
`npm run dev` and `npm run preview` serve `/api/ask` locally through a small plugin in `vite.config.js`.

## 📦 Build

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

## 🎨 Customization

### Colors
Edit `tailwind.config.js` to customize the color scheme.

### Content
Update `src/constants/index.js` to modify:
- Projects
- Experience
- Education
- Skills
- Certifications

### 3D Models
Replace models in `public/` directory with your own GLTF files.

## 📱 Responsive Design

Fully responsive across all devices:
- Desktop (1920px+)
- Laptop (1024px - 1919px)
- Tablet (768px - 1023px)
- Mobile (320px - 767px)

## ♿ Accessibility

- ARIA labels
- Keyboard navigation
- Focus states
- Screen reader support
- Semantic HTML

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 📧 Contact

- Email: ankitdx245@gmail.com
- LinkedIn: [Ankit Chaudhary](https://www.linkedin.com/in/ankitchaudhary1324/)
- GitHub: [@ankit1324](https://github.com/ankit1324)

## 🙏 Acknowledgments

- Three.js community
- Framer Motion team
- React Three Fiber contributors
- All open source contributors

---

Made with ❤️ by Ankit Chaudhary
