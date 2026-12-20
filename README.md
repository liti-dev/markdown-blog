# Markdown Blog

A fast, modern blog built with SvelteKit and deployed on Vercel. Features
markdown-based content with syntax highlighting, categorization, and optimized
performance.

## Features

- 📝 Markdown-based blog posts with frontmatter
- 🎨 Syntax highlighting with Shiki
- 🏷️ Category-based post organization
- 📱 Responsive design, light and dark, from a small set of design tokens
- ⚡ Edge Runtime for fast global performance
- 🔍 SEO-optimized with automatic sitemap generation
- 📊 Vercel Analytics and Speed Insights integration

## Tech Stack

- **Framework**: SvelteKit 2
- **Styling**: plain CSS with design tokens in `src/app.css`
- **Markdown**: MDsveX with Shiki highlighting
- **Deployment**: Vercel (Edge Runtime)
- **Typography**: Hanken Grotesk (covers Vietnamese), JetBrains Mono for code
- **Icons**: Phosphor, only the ones used, in `src/lib/components/Icon.svelte`

## Design

Color is five roles in `src/app.css`: `--bg`, `--surface`, `--ink`, `--muted`
and `--accent`. Each holds its light and dark value, so a new palette means
changing those lines only. The branch of blossoms under the site name has three
of its own: `--petal`, `--stamen` and `--bark`.

A post with `status: tree` is finished and shows a tree; any other status shows
a plant. A topic turns from plant to tree at three posts.

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Writing Posts

Create markdown files in `src/posts/` with frontmatter:

```markdown
---
title: 'Your Post Title'
date: '2024-01-01'
categories: ['tech', 'web']
published: true
description: 'Brief description'
---

Your content here...
```

## Deployment

Optimized for Vercel with automatic deployments from GitHub. Edge Runtime
ensures fast cold starts globally.
