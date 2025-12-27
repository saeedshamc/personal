# Personal Portfolio Website - 3D Experience

A stunning **fully 3D interactive portfolio** built with Next.js, TypeScript, and Three.js. Navigate through 3D rooms as you scroll, each representing a different section of the portfolio.

## Features

- 🏠 **3D Room Navigation** - Each section is a unique 3D room you navigate through by scrolling
- 🎨 Modern dark theme with cyber/futuristic aesthetic
- ✨ **Interactive 3D Skills** - Hover over skill cards to see detailed information
- 🎯 **Smooth Camera Transitions** - Seamless movement between rooms as you scroll
- 📱 Fully responsive design
- ⚡ Optimized for performance and SEO
- ♿ Accessible with proper ARIA labels
- 🎭 Smooth animations with Framer Motion
- 💫 **Floating 3D Elements** - Animated particles and code symbols in each room

## Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Three.js** with React Three Fiber
- **Framer Motion**
- **next-seo**

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm, yarn, or pnpm

### Installation

1. Install dependencies:

```bash
npm install
# or
yarn install
# or
pnpm install
```

2. Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Customization

### Update Personal Information

1. **SEO & Metadata**: Edit `lib/seo.ts`
2. **Skills**: Update `data/skills.ts`
3. **Experience**: Update `data/experience.ts`
4. **Projects**: Update `data/projects.ts`
5. **Social Links**: Update links in `app/sections/Hero.tsx`, `app/sections/Contact.tsx`, and `app/components/Footer.tsx`
6. **Email**: Replace `your.email@example.com` throughout the codebase

### Styling

- Global styles: `app/globals.css`
- Tailwind config: `tailwind.config.ts`
- Component styles: Inline Tailwind classes

## Build for Production

```bash
npm run build
npm start
```

## 3D Experience Guide

### Navigation
- **Scroll** to move between 3D rooms
- Each room represents a different section (Hero, About, Skills, Experience, Projects, Contact)
- Camera smoothly transitions between rooms as you scroll

### Interactive Features
- **Skills Room**: Hover over 3D skill cards to see detailed information including:
  - Description
  - Proficiency level
  - Number of projects
  - Years of experience
- All rooms feature floating 3D elements and particles
- Smooth animations and transitions throughout

## Project Structure

```
/app
  /components
    /three
      Scene3D.tsx          # Main 3D scene with scroll controls
      /rooms
        HeroRoom.tsx       # 3D Hero room
        AboutRoom.tsx      # 3D About room
        SkillsRoom.tsx     # 3D Skills room with interactive cards
        ExperienceRoom.tsx # 3D Experience room
        ProjectsRoom.tsx   # 3D Projects room
        ContactRoom.tsx    # 3D Contact room
    /ui
      Button.tsx
      Card.tsx
    Navigation.tsx
    Footer.tsx
  /sections
    Hero.tsx              # Overlay section
    About.tsx             # Overlay section
    Skills.tsx            # Overlay section
    Experience.tsx        # Overlay section
    Projects.tsx          # Overlay section
    Contact.tsx           # Overlay section
  layout.tsx
  page.tsx
  globals.css
/data
  skills.ts
  experience.ts
  projects.ts
/lib
  seo.ts
```

## License

MIT

