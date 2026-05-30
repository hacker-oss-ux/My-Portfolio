# Ajay Girish - Premium Portfolio Website

A modern, premium personal portfolio website built with React, Vite, and Framer Motion. Inspired by high-end developer portfolios like arshadrafi.dev, featuring smooth animations, glassmorphism effects, and a professional design.

## Features

### Core Features
- ✨ **Premium Dark Theme** - Clean, minimalist design with a dark background and lime accent color
- 🎨 **Glassmorphism Effects** - Modern frosted glass aesthetic with backdrop blur
- ⚡ **Smooth Animations** - Framer Motion-powered entrance and scroll animations
- 📱 **Fully Responsive** - Mobile-first design that works on all screen sizes
- ♿ **Accessibility** - WCAG compliant with semantic HTML
- 🎯 **SEO Optimized** - Proper meta tags and semantic structure

### Sections
1. **Hero** - Large bold name, animated role text, professional introduction with CTA buttons and social links
2. **About** - Personal story, career objectives, current education, and interests
3. **Skills** - Categorized skills in Languages, Frontend, Backend, and Tools
4. **Featured Projects** - Professional project cards with descriptions, tech stacks, and links
5. **Experience** - Timeline of professional experience and work
6. **Education** - Educational background with timeline visualization
7. **Certifications** - Achievements and professional certifications
8. **Contact** - Professional contact form and contact information
9. **Navigation** - Sticky navbar with smooth scrolling and mobile menu
10. **Footer** - Social links, quick navigation, and credits

### Advanced Features
- 🎭 **Custom Cursor** - Animated cursor that interacts with elements
- 🔄 **Smooth Scrolling** - Lenis-powered smooth scroll experience
- 🎪 **Scroll Animations** - Intersection Observer for fade-up animations
- 🎬 **Staggered Animations** - Sequential animations on component mount
- 📊 **Typewriter Effects** - Coming soon
- 🎨 **Color Gradients** - Accent color used throughout for visual hierarchy
- 🔔 **Micro-interactions** - Hover effects, button feedback, and smooth transitions

## Tech Stack

### Frontend
- **React 19** - UI library
- **Vite** - Build tool and dev server
- **Framer Motion** - Animation library
- **React Icons** - Icon library
- **Tailwind CSS** - Utility-first CSS framework
- **Lenis** - Smooth scroll library
- **React Intersection Observer** - Scroll detection for animations

### 3D (Optional)
- **Three.js** - 3D graphics
- **@react-three/fiber** - React renderer for Three.js
- **@react-three/drei** - Utilities for React Three Fiber

### Development
- **Vite** - Next generation build tool
- **ESLint** - Code linting
- **Zustand** - State management (optional)

## Project Structure

```
src/
├── components/
│   ├── Navbar.jsx              # Fixed navigation bar
│   ├── Hero.jsx                # Hero section
│   ├── About.jsx               # About section
│   ├── Skills.jsx              # Skills section
│   ├── Projects.jsx            # Projects section
│   ├── Experience.jsx          # Experience section
│   ├── Education.jsx           # Education section
│   ├── Certifications.jsx      # Certifications section
│   ├── Contact.jsx             # Contact form section
│   ├── Footer.jsx              # Footer
│   ├── CustomCursor.jsx        # Custom cursor implementation
│   ├── NoiseOverlay.jsx        # Optional noise effect
│   ├── ParticleCanvas.jsx      # Optional particle effects
│   ├── Background.jsx          # Background effects
│   └── SectionReveal.jsx       # Section reveal animation
├── three/
│   ├── Scene.jsx               # Main Three.js scene
│   ├── Terrain.jsx             # Terrain generation
│   ├── CameraRig.jsx           # Camera controls
│   └── TerrainLayer.jsx        # Terrain layer
├── assets/                     # Images and assets
├── App.jsx                     # Main App component
├── App.css                     # App-wide styles
├── index.css                   # Global styles with CSS variables
├── main.jsx                    # Entry point
└── vite.config.js              # Vite configuration
```

## CSS Variables

The project uses a comprehensive CSS variable system for consistent design:

### Typography
- `--font-display`: Cabinet Grotesk (headings)
- `--font-body`: Satoshi (body text)
- `--text-xs` through `--text-hero`: Responsive font sizes

### Colors
- `--color-bg`: #0a0a0a (background)
- `--color-text`: #e8e8e8 (primary text)
- `--color-text-muted`: #888888 (secondary text)
- `--color-accent`: #c8ff00 (lime green accent)
- `--color-border`: rgba(255,255,255,0.08) (borders)

### Spacing
- `--space-1` through `--space-24`: Consistent spacing scale

## Installation

```bash
# Clone the repository
git clone <repository-url>
cd AjayGirish-Portfolio

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Development

```bash
# Start dev server
npm run dev

# Run linter
npm run lint

# Build for production
npm run build
```

The dev server will be available at `http://localhost:5173/`

## Customization

### Personal Information
Update the following in respective components:
- **Name & Title** - Hero section
- **About text** - About component
- **Skills** - Skills component
- **Projects** - Projects component
- **Experience** - Experience component
- **Education** - Education component
- **Certifications** - Certifications component
- **Social Links** - Update in Hero and Footer components

### Styling
All styles are defined using CSS variables in `index.css`. Modify these to change the overall look:
- Change accent color: `--color-accent`
- Change text colors: `--color-text`, `--color-text-muted`
- Adjust spacing: `--space-*` variables
- Modify animations: Update Framer Motion variants

### Colors
- Background: Dark theme (#0a0a0a)
- Accent: Lime green (#c8ff00)
- Border: Subtle white with opacity
- Text: Light gray with hierarchy

## Performance

- **Lighthouse Score Target**: 90+
- **Optimized images** - Use next-gen formats
- **Code splitting** - Automatic with Vite
- **Lazy loading** - Components load on scroll
- **Smooth animations** - Optimized with GPU acceleration

## Accessibility

- ✅ Semantic HTML
- ✅ ARIA labels where needed
- ✅ Keyboard navigation support
- ✅ Focus indicators
- ✅ Color contrast compliant
- ✅ Reduced motion support

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Deployment

### Vercel (Recommended)
```bash
npm run build
# Connect to Vercel for automatic deployments
```

### GitHub Pages
Configure in `vite.config.js`:
```javascript
export default {
  base: '/repository-name/',
}
```

### Netlify
Connect repository to Netlify for automatic deployments.

## Performance Tips

1. **Image Optimization**
   - Use WebP format
   - Compress before uploading
   - Use appropriate dimensions

2. **Animation Performance**
   - Framer Motion uses GPU acceleration
   - Use `will-change` CSS sparingly
   - Test on mobile devices

3. **Code Optimization**
   - Tree-shaking enabled by Vite
   - CSS purging with Tailwind
   - Regular bundle analysis

## SEO

- Meta descriptions
- Open Graph tags
- Structured data
- Semantic HTML
- Mobile-first indexing

## License

This portfolio is personal and custom-built. Modify as needed.

## Support

For issues or questions, refer to the respective library documentation:
- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)
- [Framer Motion Documentation](https://www.framer.com/motion)
- [Tailwind CSS Documentation](https://tailwindcss.com)

---

**Built with ❤️ using React, Vite, and Framer Motion**
