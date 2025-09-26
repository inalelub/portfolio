# Astro Portfolio & Blog Template
![Portfolio's landing page](./src/assets/portfolio.png)

## Features

- **Lightning Fast**: Built with Astro for optimal performance
- **Responsive Design**: Mobile-first approach with TailwindCSS
- **Blog Ready**: MDX support with frontmatter CMS
- **Customizable**: Easy to modify and extend
- **SEO Optimized**: Built-in sitemap 
- **Reading Time**: Automatic reading time calculation
- **Tag System**: Organize posts with categories and tags

## Quick Start

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Text Editor / IDE

### Installation

1. Clone the repository:
```bash
git clone https://github.com/inalelub/portfolio.git
cd portfolio
```

1. Alternatve:
```bash
npm create astro@latest -- --template https://github.com/inalelub/portfolio.git
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

## Project Structure

```
/
├── public/
│   └── favicon.svg
├── src/
│   ├── assets/          # Images and static assets
│   ├── blog/            # Blog posts (MDX / Markdown files)
│   ├── components/      # Astro components
│   ├── icons/           # SVG icons
│   ├── layouts/         # Page layouts
│   ├── pages/           # Route pages
│   └── styles/          # Global styles
├── astro.config.mjs     # Astro configuration
└── package.json
```

##  Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally

## Creating Blog Posts

Create new blog posts in the `src/blog/` directory using MDX / Markdown format:

```markdown
---
title: "Your Post Title"
slug: your-post-slug
author: Your Name
date: 2024-01-01
description: Brief description of your post
draft: false
category: development
tags:
  - astro
  - web-development
---

Your content here...
```

## Customization

### Personal Information
- Update `src/components/HomePage.astro` with your personal information
- Replace `src/assets/bruce.png` with your photo
- Update social media links in the HomePage component

### Styling
- Modify `src/styles/global.css` for global styles
- TailwindCSS classes can be customized throughout components
- Update the color scheme by modifying Tailwind configuration

### Site Configuration
- Update `astro.config.mjs` with your site URL
- Modify `src/components/MainHead.astro` for SEO settings

## Built With

- **[Astro](https://astro.build)** - Static site generator
- **[TailwindCSS](https://tailwindcss.com)** - Utility-first CSS framework
- **[Astro Icon](https://github.com/natemoo-re/astro-icon)** - Icon system
- **[Day.js](https://day.js.org)** - Date manipulation

## Learn More

Please check out [Astro's documentation](https://astro.build) for more information about how to use Astro.