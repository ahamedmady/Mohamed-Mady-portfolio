# Mohamed Mady - Portfolio Website

A modern, dark-themed personal portfolio website that merges chemical engineering with backend development through sophisticated animations and clean design.

## 🚀 Features

- **Smooth Animations**: Powered by Framer Motion with molecular nodes, process flow lines, and reaction effects
- **Responsive Design**: Mobile-first approach that works beautifully on all devices
- **Dark Theme**: Cyan (tech) + Orange (energy) color scheme with HSL-based design system
- **Interactive Elements**: Floating molecules, animated hexagons, circuit patterns
- **SEO Optimized**: Proper meta tags, semantic HTML, and accessibility features
- **Performance Focused**: Lightweight animations with reduced-motion support

## 🛠️ Tech Stack

- **Framework**: React 18 with TypeScript
- **Routing**: React Router v6
- **Styling**: Tailwind CSS with custom design system
- **Animations**: Framer Motion
- **UI Components**: Shadcn/ui
- **Build Tool**: Vite
- **State Management**: React Query

## 📦 Installation & Setup

### Prerequisites
- Node.js 18+ and npm installed ([install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating))

### Steps

```bash
# Clone the repository
git clone <YOUR_GIT_URL>

# Navigate to project directory
cd <YOUR_PROJECT_NAME>

# Install dependencies
npm install

# Start development server
npm run dev
```

The site will be available at `http://localhost:8080`

## 🔧 Customization Guide

### 1. Update Personal Information

Edit `/src/data/projects.ts` and `/src/data/experience.ts` with your actual project details and work experience.

### 2. Replace Placeholder Links

In `/src/components/Contact.tsx` and `/src/components/Footer.tsx`:
- Replace `[Your LinkedIn]` with your actual LinkedIn URL
- Replace `[Your GitHub]` with your actual GitHub username
- Update email address from `contact@mohamedmady.com` to your real email

### 3. Add Your CV

1. Add your CV PDF to the `/public` folder (e.g., `Mohamed_Mady_CV.pdf`)
2. Update the Download CV button in `/src/components/Hero.tsx`:
   ```tsx
   <Button asChild>
     <a href="/Mohamed_Mady_CV.pdf" download>
       <Download className="w-5 h-5" />
       Download CV
     </a>
   </Button>
   ```

### 4. Customize Colors

All colors are defined in `/src/index.css` using HSL values:
- `--primary`: Cyan/tech color (default: 187, 85%, 55%)
- `--secondary`: Orange/energy color (default: 28, 90%, 60%)
- `--accent`: Purple/code color (default: 270, 70%, 60%)

### 5. Adjust Animations

To disable or reduce animations, users with `prefers-reduced-motion` will automatically see reduced animations. To manually adjust:
- Edit animation durations in `/tailwind.config.ts`
- Modify Framer Motion transitions in component files

## 📱 Sections Overview

1. **Header/Nav**: Sticky navigation with scroll-based active section highlighting
2. **Hero**: Animated introduction with floating molecules and code/chemistry fusion
3. **About**: Personal story with animated background process lines
4. **Skills**: Four categories with hover effects and reaction glow
5. **Experience**: Timeline with animated nodes and connections
6. **Projects**: Card grid with molecule expansion effects
7. **Contact**: Form with animated network background
8. **Footer**: Social links and copyright

## 🚀 Deployment

### Deploy to Lovable (Easiest)
1. Click the "Publish" button in the top right of the Lovable editor
2. Your site will be live at `yoursite.lovable.app`
3. Optional: Connect a custom domain in Project > Settings > Domains

### Deploy to Vercel/Netlify
```bash
# Build the project
npm run build

# The `dist` folder contains your production build
```

Upload the `dist` folder to your hosting provider or connect your Git repository for automatic deployments.

## ♿ Accessibility

- Semantic HTML5 elements throughout
- ARIA labels on interactive elements
- Keyboard navigation support
- Focus states on all interactive elements
- Respects `prefers-reduced-motion` user preference
- Alt text on all decorative SVG elements

## 🎨 Design System

The design system is entirely defined in `/src/index.css` and `/tailwind.config.ts`:
- All colors use HSL format for easy adjustment
- Semantic tokens (primary, secondary, accent) used throughout
- No hard-coded colors in components
- Custom animation utilities and keyframes
- Responsive breakpoints following Tailwind defaults

## 📝 Adding New Projects

Edit `/src/data/projects.ts`:

```typescript
{
  id: "unique-id",
  title: "Project Title",
  period: "Start – End Date",
  description: "Brief description of the project",
  technologies: ["Tech1", "Tech2", "Tech3"],
  link: "https://optional-link.com" // Optional
}
```

## 🤝 Support

For questions or issues:
- Check the [Lovable documentation](https://docs.lovable.dev/)
- Join the [Lovable Discord community](https://discord.com/channels/1119885301872070706/1280461670979993613)

## 📄 License

This project is open source and available for personal use.

---

Built with ❤️ using [Lovable](https://lovable.dev)
