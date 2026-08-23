/**
 * Dynamic Sitemap Generator
 * Generates sitemap.xml with current date for lastmod
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const baseUrl = 'https://neomindstechhub.com';
const currentDate = new Date().toISOString().split('T')[0];

const courses = [
  { slug: 'agentx-agentic-ai-automations', priority: 0.9 },
  { slug: 'ai-engineer-vibe-coding', priority: 0.9 },
  { slug: 'ai-power-user', priority: 0.8 },
  { slug: 'ai-for-pharma-healthcare', priority: 0.8 },
  { slug: 'digital-marketing-analyst', priority: 0.8 },
  { slug: 'applied-data-science-genai', priority: 0.8 },
  { slug: 'ai-for-ecommerce', priority: 0.8 },
  { slug: 'ai-for-banking-fintech', priority: 0.8 },
];

const pages = [
  { path: '/', priority: 1.0, changefreq: 'daily' },
  { path: '/courses', priority: 0.9, changefreq: 'weekly' },
  { path: '/about', priority: 0.7, changefreq: 'monthly' },
  { path: '/contact', priority: 0.9, changefreq: 'monthly' },
  { path: '/placements', priority: 0.8, changefreq: 'weekly' },
  { path: '/services', priority: 0.7, changefreq: 'monthly' },
  { path: '/custom-training', priority: 0.7, changefreq: 'monthly' },
  { path: '/certifications', priority: 0.7, changefreq: 'monthly' },
  { path: '/partners', priority: 0.6, changefreq: 'monthly' },
  { path: '/blog', priority: 0.7, changefreq: 'weekly' },
  { path: '/faq', priority: 0.6, changefreq: 'monthly' },
];

function generateSitemap() {
  let sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"
        xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9
        http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd">
  
  <!-- Homepage -->
  <url>
    <loc>${baseUrl}/</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
    <image:image>
      <image:loc>${baseUrl}/images/neominds-logo.png</image:loc>
      <image:title>neominds TechHub - AI Bootcamp India</image:title>
      <image:caption>Hands-on AI Training with Real Client Projects</image:caption>
    </image:image>
  </url>
  
  <!-- Courses Listing -->
  <url>
    <loc>${baseUrl}/courses</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
    <image:image>
      <image:loc>${baseUrl}/images/neominds-logo.png</image:loc>
      <image:title>AI Courses - neominds TechHub</image:title>
      <image:caption>AI training programs with real client projects</image:caption>
    </image:image>
  </url>
  
  <!-- Course Pages -->
`;

  // Add course pages
  courses.forEach((course, index) => {
    const imageFile = index < 5 ? `card${index + 1}.jpg` : 'neominds-logo.png';
    sitemap += `  <url>
    <loc>${baseUrl}/courses/${course.slug}</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>${course.priority}</priority>
    <image:image>
      <image:loc>${baseUrl}/images/${imageFile}</image:loc>
      <image:title>${course.slug.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())} Course</image:title>
      <image:caption>AI training course with real client projects</image:caption>
    </image:image>
  </url>
  
`;
  });

  // Add other pages
  pages.forEach((page) => {
    if (page.path !== '/' && page.path !== '/courses') {
      sitemap += `  <url>
    <loc>${baseUrl}${page.path}</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
    <image:image>
      <image:loc>${baseUrl}/images/neominds-logo.png</image:loc>
      <image:title>neominds TechHub - ${page.path.replace('/', '').replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}</image:title>
      <image:caption>neominds TechHub - India's First AI-Focused Bootcamp</image:caption>
    </image:image>
  </url>
  
`;
    }
  });

  sitemap += `</urlset>`;

  // Write to public directory
  const publicDir = path.join(__dirname, '..', 'public');
  const sitemapPath = path.join(publicDir, 'sitemap.xml');
  
  fs.writeFileSync(sitemapPath, sitemap, 'utf8');
  console.log(`✅ Sitemap generated successfully at ${sitemapPath}`);
  console.log(`   Last modified date: ${currentDate}`);
  console.log(`   Total URLs: ${pages.length + courses.length}`);
}

// Run if called directly
generateSitemap();

export { generateSitemap };

