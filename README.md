# Cosmic Glass Portfolio

A stunning, fully customizable portfolio website built with **Next.js**. It features a modern "Cosmic Glass" aesthetic with deep dark themes, neon gradients, glassmorphism, and a secure dynamic admin dashboard.

## Features
- **Dynamic Content**: Every detail (profile, skills, projects) is loaded dynamically from `data.json`.
- **Admin Dashboard**: Secure `/admin` path (default password: `admin8686`) to edit your portfolio seamlessly.
- **Cosmic Glass Theme**: Premium design using Vanilla CSS, micro-animations, and glassmorphic UI.
- **Next.js App Router**: Fast, responsive, and SEO-friendly.

## Getting Started

First, install the dependencies:
```bash
npm install
```

Then, run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Admin Dashboard

To edit your portfolio content, navigate to `http://localhost:3000/admin`.
- **Default Password**: `admin8686`

Once logged in, you can modify your profile details, manage your skills, and add/remove projects. All changes are saved to `data.json` and immediately reflected on the main site.

## Deployment

This portfolio is ready to be deployed on platforms like [Vercel](https://vercel.com) or [Render](https://render.com). Because the data is stored locally in `data.json`, ensure your deployment environment supports persisting local files, or switch to a database like SQLite/PostgreSQL if deploying to serverless platforms that have ephemeral filesystems.
