# Ashutosh Deshmukh - Portfolio Website

A modern, professional portfolio website for Ashutosh Deshmukh, a Senior Node.js Developer and Backend Architect.

## 🎨 Design Features

- **Modern Dark Theme**: Sleek dark color scheme with vibrant gradient accents
- **Glassmorphism Effects**: Beautiful frosted glass card designs with backdrop blur
- **Smooth Animations**: Fade-in, slide-up, and floating animations throughout
- **Responsive Design**: Fully responsive across all devices (mobile, tablet, desktop)
- **Interactive Elements**: Hover effects, micro-animations, and smooth transitions
- **Premium Aesthetics**: Curated color palette, modern typography (Inter & JetBrains Mono)

## 📋 Sections

1. **Navigation** - Sticky header with smooth scroll navigation
2. **Hero** - Eye-catching introduction with stats and floating cards
3. **About** - Personal introduction with code snippet visualization
4. **Experience** - Timeline-based work history with achievements
5. **Projects** - Grid of featured projects with technologies and highlights
6. **Skills** - Categorized skills with animated progress bars
7. **Contact** - Contact form with social media links

## 🛠️ Technologies Used

- **React** - UI library
- **TypeScript** - Type-safe JavaScript
- **Vite** - Fast build tool and dev server
- **CSS3** - Modern styling with custom properties
- **Google Fonts** - Inter and JetBrains Mono fonts

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd ashutosh-portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to:
```
http://localhost:5173
```

### Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## 📁 Project Structure

```
ashutosh-portfolio/
├── src/
│   ├── components/
│   │   ├── Navigation.tsx/css
│   │   ├── Hero.tsx/css
│   │   ├── About.tsx/css
│   │   ├── Experience.tsx/css
│   │   ├── Projects.tsx/css
│   │   ├── Skills.tsx/css
│   │   └── Contact.tsx/css
│   ├── App.tsx
│   ├── App.css
│   ├── index.css (Design System)
│   └── main.tsx
├── public/
├── index.html
└── package.json
```

## 🎨 Design System

The portfolio uses a comprehensive design system defined in `src/index.css`:

- **Color Palette**: Dark theme with gradient accents
- **Typography**: Responsive font sizes with Inter and JetBrains Mono
- **Spacing**: Consistent spacing scale (xs to 3xl)
- **Border Radius**: Unified radius values
- **Shadows**: Multiple shadow levels for depth
- **Animations**: Reusable animation keyframes

## ✨ Key Features

### Hero Section
- Animated entrance
- Live availability badge
- Statistics display (Years, Projects, Technologies)
- Floating feature cards
- Call-to-action buttons

### Experience Timeline
- Vertical timeline design
- Animated markers
- Detailed achievements
- Technology tags
- Responsive layout

### Projects Grid
- Card-based layout
- Project highlights
- Technology badges
- GitHub and demo links
- Hover effects

### Skills Section
- Categorized skills
- Animated progress bars
- Proficiency percentages
- Shimmer effects
- Quick facts summary

### Contact Form
- Functional contact form
- Contact information cards
- Social media links
- Form validation
- Responsive design

## 🎯 Customization

To customize the portfolio for your own use:

1. **Personal Information**: Update content in each component file
2. **Colors**: Modify CSS variables in `src/index.css`
3. **Projects**: Edit the projects array in `src/components/Projects.tsx`
4. **Experience**: Update the experiences array in `src/components/Experience.tsx`
5. **Skills**: Modify the skillCategories in `src/components/Skills.tsx`
6. **Contact**: Update contact info in `src/components/Contact.tsx`

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📄 License

This project is open source and available under the MIT License.

## 👤 Author

**Ashutosh Deshmukh**
- Senior Node.js Developer
- Backend Architect
- 5+ Years Experience

---

Built with ❤️ using React, TypeScript, and Vite
