# 🚀 Quick Customization Guide

## Essential Files to Edit

### 1. Update Your Name & Introduction
**File**: `src/components/Hero.jsx` (Lines 74-92)

```jsx
// Change this text:
<h1>Hi, I'm Ajay</h1>
<p>An aspiring IT Specialist and Full Stack Developer passionate about...</p>
```

### 2. Update Skills
**File**: `src/components/Skills.jsx` (Lines 12-26)

```jsx
const skillCategories = [
  {
    title: 'Languages',
    skills: ['C', 'C++', 'Java', 'Python', 'JavaScript']
  },
  // Add or modify categories...
]
```

### 3. Add Your Projects
**File**: `src/components/Projects.jsx` (Lines 14-42)

```jsx
const projects = [
  {
    year: '2026',
    title: 'Your Project Name',
    description: 'Project description here...',
    tech: ['React', 'Node.js'],
    github: 'https://github.com/yourusername/repo',
    live: 'https://project-url.com',
    featured: true
  },
  // Add more projects...
]
```

### 4. Update Experience
**File**: `src/components/Experience.jsx` (Lines 8-23)

```jsx
const experiences = [
  {
    period: '2024 - Present',
    title: 'Your Job Title',
    company: 'Company Name',
    description: 'Description...',
    achievements: ['Achievement 1', 'Achievement 2']
  },
  // Add more experiences...
]
```

### 5. Update Education
**File**: `src/components/Education.jsx` (Lines 8-29)

```jsx
const education = [
  {
    degree: 'Degree Name',
    institution: 'Institution Name',
    location: 'City, Country',
    year: '2023 - 2026',
    status: 'Currently Pursuing',
    highlights: ['Area 1', 'Area 2']
  },
  // Add more education...
]
```

### 6. Update Certifications
**File**: `src/components/Certifications.jsx` (Lines 9-34)

```jsx
const certifications = [
  {
    title: 'Certification Name',
    issuer: 'Issuer Name',
    date: 'Month Year',
    category: 'Category',
    credential: 'https://certification-url.com',
    icon: '🎓'
  },
  // Add more certifications...
]
```

### 7. Update Social Links
**File**: `src/components/Hero.jsx` (Line 100) and `src/components/Footer.jsx` (Line 70)

```jsx
{ icon: FiGithub, href: 'https://github.com/yourusername', label: 'GitHub' },
{ icon: FiLinkedin, href: 'https://linkedin.com/in/yourprofile', label: 'LinkedIn' },
{ icon: FiMail, href: 'mailto:your.email@example.com', label: 'Email' }
```

### 8. Update Contact Information
**File**: `src/components/Contact.jsx` (Lines 60-67)

```jsx
{ icon: FiMail, label: 'Email', value: 'your.email@example.com', href: 'mailto:your.email@example.com' },
{ icon: FiPhone, label: 'Phone', value: '+1 (000) 000-0000', href: 'tel:+1' },
{ icon: FiMapPin, label: 'Location', value: 'Your City, Country', href: null }
```

---

## CSS Customization

### Change Accent Color
**File**: `src/index.css` (Line 13)

```css
--color-accent: #c8ff00;  /* Change this to your preferred color */
```

### Change Fonts
**File**: `src/index.css` (Line 6-7)

```css
--font-display: 'Cabinet Grotesk', 'Helvetica Neue', sans-serif;
--font-body: 'Satoshi', 'Inter', sans-serif;
```

### Change Dark Background
**File**: `src/index.css` (Line 18)

```css
--color-bg: #0a0a0a;  /* Change to your preferred background */
```

---

## Adding Project Images

1. Create folder: `src/assets/projects/`
2. Add project images (use WebP format)
3. Update Projects component to import and display images

```jsx
import projectImage from '../assets/projects/project1.webp'

// In JSX:
<img src={projectImage} alt="Project name" />
```

---

## Setting Up Contact Form

Choose one of these services:

### Option 1: Formspree
```jsx
// In Contact.jsx, add to form:
<form onSubmit={handleSubmit} action="https://formspree.io/f/XXXXX" method="POST">
```

### Option 2: EmailJS
```javascript
import emailjs from '@emailjs/browser';

const sendEmail = (e) => {
  e.preventDefault();
  emailjs.send('service_id', 'template_id', formData);
}
```

### Option 3: Backend API
```javascript
const handleSubmit = async (e) => {
  e.preventDefault();
  const response = await fetch('/api/contact', {
    method: 'POST',
    body: JSON.stringify(formData)
  });
}
```

---

## Quick Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Check for lint errors
npm run lint
```

---

## SEO Meta Tags

**File**: `index.html`

```html
<title>Ajay Girish - Full Stack Developer & IT Specialist</title>
<meta name="description" content="BCA Student | Full Stack Developer | IT Specialist from Kerala">
<meta property="og:title" content="Ajay Girish - Portfolio">
<meta property="og:description" content="Explore my portfolio...">
```

---

## Mobile Testing

```bash
# Test on mobile using Vite network
npm run dev
# Then visit: http://[YOUR_IP_ADDRESS]:5173
```

Or use Chrome DevTools:
- Press F12
- Click device toggle button
- Select mobile device

---

## Performance Optimization Tips

1. **Compress Images**
   - Use WebP format
   - Keep images under 500KB
   - Use appropriate dimensions

2. **Code Splitting**
   - Vite handles this automatically
   - Already optimized

3. **Bundle Analysis**
   ```bash
   npm run build  # Check dist folder size
   ```

---

## Common Customizations Checklist

- [ ] Update name in Hero section
- [ ] Update introduction text
- [ ] Update skills list
- [ ] Add your 4 projects
- [ ] Update experience timeline
- [ ] Update education info
- [ ] Add certifications
- [ ] Update social media links
- [ ] Update contact information
- [ ] Change accent color if desired
- [ ] Add project images
- [ ] Test on mobile
- [ ] Configure contact form
- [ ] Deploy to Vercel/Netlify

---

## Deployment Checklist

Before deploying:

- [ ] All personal information updated
- [ ] Contact form configured
- [ ] Social links working
- [ ] Images optimized
- [ ] No console errors
- [ ] Tested on mobile
- [ ] Lighthouse score checked
- [ ] Meta tags updated
- [ ] Domain configured (if custom)

---

## 📞 Need Help?

Refer to:
- Official documentation of libraries used
- Component comments in source files
- PORTFOLIO_GUIDE.md for full documentation

---

**You're ready to customize and deploy! 🚀**
