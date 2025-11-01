# Pause Landing Page

> Defeat capitalism one cancelled purchase at a time.

A brutalist, anti-consumerist landing page for **Pause** — an app that helps users track impulse purchases and develop mindful spending habits.

![Pause Landing Page](https://pause-landing-fl1ye4qp5-xiaoli-chens-projects-b047d6ee.vercel.app)

## 🎯 About

Pause is a tool for recognizing and resisting consumer manipulation. This landing page introduces the app's philosophy and features through high-contrast monochrome photography and bold, direct copy.

**Philosophy**: Users aren't broken—they're up against billion-dollar behavior modification systems. Pause is the tool to fight back.

## 🎨 Design

- **Aesthetic**: Brutalist/modern with sharp edges and bold typography
- **Color Palette**: Black (#000000), White (#FFFFFF), Red (#DC143C)
- **Photography**: Monochrome urban street photography
- **Typography**: Anton (headings), Space Grotesk (body)

## 🚀 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Fonts**: Google Fonts (Anton, Space Grotesk)
- **Deployment**: Vercel
- **Performance**: Static site generation (SSG)

## 📁 Project Structure

```
pause-landing/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Main page integrating all sections
│   └── globals.css         # Global styles and fonts
├── components/
│   ├── Hero.tsx            # Full-screen hero with background photo
│   ├── Problem.tsx         # Problem statement
│   ├── Solution.tsx        # Solution overview
│   ├── Features.tsx        # 3 feature cards with photos
│   ├── HowItWorks.tsx      # 3-step process
│   ├── About.tsx           # Creator's story
│   ├── FAQ.tsx             # 4 common questions
│   ├── CTA.tsx             # Coming soon section
│   └── Footer.tsx          # Footer with copyright
├── public/
│   ├── hero-bg.jpg         # Hero background image
│   ├── feature-*.jpg       # Feature card backgrounds
│   └── *-badge.*           # App store badges
└── [config files]
```

## 🏃 Development

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/xchen101/impulse-app-site.git
cd impulse-app-site

# Install dependencies
npm install

# Run development server
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to see the site.

### Build

```bash
# Create production build
npm run build

# Preview production build
npm run start
```

## 🌐 Deployment

The site is deployed on Vercel:
- **Production**: https://pause-landing-fl1ye4qp5-xiaoli-chens-projects-b047d6ee.vercel.app

### Deploy Your Own

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/xchen101/impulse-app-site)

## 📄 Sections

1. **Hero** - Full-screen introduction with background photo
2. **Problem** - "Can't shake a purchase urge? They are designed to stick."
3. **Solution** - "I would prefer not to" — hit pause on impulses
4. **Features** - Track Every Urge, Expose Your Triggers, Data Over Marketing
5. **How It Works** - 3-step process
6. **About** - Creator's personal story
7. **FAQ** - Common questions about the app
8. **CTA** - Coming Soon on iOS & Android
9. **Footer** - Copyright and disclaimer

## 🎯 Performance

- **First Load JS**: 102 kB
- **Page Load**: < 2 seconds
- **Lighthouse Score**: 90+ (Performance, Accessibility, SEO)
- **Static Generation**: All pages pre-rendered

## 📝 License

This project was created as a personal project. All photography is original work.

## 🙏 Credits

Built with [Claude Code](https://claude.com/claude-code) by Anthropic.

---

**"A tool for mindful spending, not financial advice."**
