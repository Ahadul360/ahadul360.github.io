# Ahadul Islam — Fullstack Web Developer Portfolio

A modern, 3D-inspired personal portfolio website built with **HTML5**, **CSS3**, **Vanilla JavaScript**, **Three.js**, and **GSAP**.

---

## Project Structure

```text
Ahadul360.github.io/
├── index.html                  # Semantic HTML5, SEO metadata, Open Graph, Twitter Card & JSON-LD
├── assets/
│   ├── css/
│   │   ├── style.css           # Design system, layout, typography, glassmorphism & components
│   │   ├── animations.css      # Keyframes & reduced-motion support
│   │   └── responsive.css      # Tablet (<=1024px) & Mobile (<=768px, <=480px) breakpoints
│   ├── js/
│   │   ├── main.js             # Loader, navigation, dynamic year, availability & safe project renderer
│   │   ├── three-scene.js      # Three.js 3D hero scene + WebGL fallback & cleanup
│   │   ├── animations.js       # GSAP + ScrollTrigger entrance animations
│   │   └── interactions.js     # Desktop custom cursor, magnetic buttons & 3D card tilt
│   ├── icons/
│   │   └── favicon.svg         # Custom SVG favicon
│   └── images/
│       └── ahadul-profile.jpg  # Enhanced portfolio portrait
├── .nojekyll                   # Disables Jekyll processing for faster static GitHub Pages deploys
├── CNAME                       # Custom domain configuration for GitHub Pages (ahadul.com)
├── robots.txt                  # Search engine crawling rules & sitemap reference
├── sitemap.xml                 # Sitemap for search engines
└── README.md                   # Documentation & deployment guide
```

---

## Customization

### 1. Adding Projects
Open `assets/js/main.js` and add project objects to the `PROJECTS` array. The UI automatically switches from the empty state to the project grid when `PROJECTS` has items:

```js
const PROJECTS = [
  {
    name: 'Project Name',
    category: 'Fullstack',
    description: 'Short description of the project.',
    technologies: ['Node.js', 'PostgreSQL', 'JavaScript'],
    screenshot: 'assets/images/project-preview.webp',
    liveUrl: 'https://example.com',
    sourceUrl: 'https://github.com/Ahadul360/repo'
  }
];
```

> All project fields are rendered via `textContent` and URL-sanitized (`http:`, `https:`, or relative paths only) to prevent XSS.

### 2. Availability Indicator
In `assets/js/main.js`, update `AVAILABILITY_CONFIG` when you want to show a specific status:

```js
const AVAILABILITY_CONFIG = {
  configured: true,
  label: 'Available for freelance & full-time roles'
};
```

### 3. Canonical URL & Sitemap
The site is pre-configured for the custom domain `https://ahadul.com/`. If you ever change the domain:
1. Update `CNAME` in the repository root.
2. Update the canonical and Open Graph URL tags (plus JSON-LD `url`) in `index.html`:
   `<link rel="canonical" href="https://yourdomain.com/" />`
3. Update `<loc>https://yourdomain.com/</loc>` in `sitemap.xml` and `Sitemap:` in `robots.txt`.

---

## Deployment Guide

Because this is a pure static site (no build step or Node runtime required), all asset paths are relative and work out of the box on **GitHub Pages**, **Shared Hosting**, **VPS**, or **Coolify**.

---

### Option 1: GitHub Pages (Current Setup)
1. Create or rename your repository on GitHub to `Ahadul360.github.io` under `https://github.com/Ahadul360`.
2. Initialize Git in your project folder (or update your existing remote) and push to `main`:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio release"
   git branch -M main
   git remote add origin https://github.com/Ahadul360/Ahadul360.github.io.git
   git push -u origin main
   ```
3. On GitHub, open your repository's **Settings → Pages**.
4. Under **Build and deployment**:
   - **Source**: `Deploy from a branch`
   - **Branch**: `main` and folder `/ (root)`
5. Under **Custom domain**, enter `ahadul.com` (also tracked in `CNAME`), click **Save**, and enable **Enforce HTTPS** once the SSL certificate is provisioned.
6. Within 1–2 minutes (after DNS propagation), your portfolio will be live at:
   `https://ahadul.com/`

> **Note:**
> - `.nojekyll` is included in the repository root so GitHub Pages serves your static assets directly without running Jekyll.
> - `CNAME` keeps `ahadul.com` bound to your GitHub Pages deployment across pushes.
> - Moving from GitHub Pages to Shared Hosting or a VPS later requires no code changes because all CSS, JS, and icon paths are relative.

---

### Option 2: Shared Hosting (cPanel / DirectAdmin / FTP) — Later
1. Log in to your hosting **cPanel → File Manager** (or connect via SFTP/FTP using FileZilla).
2. Navigate to the web root directory (usually `public_html/` or your addon domain's folder).
3. Upload all files and folders (`index.html`, `robots.txt`, `sitemap.xml`, and `assets/`) directly into `public_html/` so `index.html` is at `public_html/index.html` (`.nojekyll` and `CNAME` are only used by GitHub Pages and can be omitted on cPanel).
4. Enable **SSL/TLS (AutoSSL / Let's Encrypt)** in cPanel so your site loads over `https://`.
5. *(Recommended)* Create a `.htaccess` file in `public_html/` to enforce HTTPS, security headers, and static asset caching:

```apache
RewriteEngine On
RewriteCond %{HTTPS} off
RewriteRule ^ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]

<IfModule mod_headers.c>
  Header always set X-Content-Type-Options "nosniff"
  Header always set X-Frame-Options "SAMEORIGIN"
  Header always set Referrer-Policy "strict-origin-when-cross-origin"
  Header always set Permissions-Policy "geolocation=(), microphone=(), camera=()"
</IfModule>

<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType text/css "access plus 1 month"
  ExpiresByType application/javascript "access plus 1 month"
  ExpiresByType image/svg+xml "access plus 1 year"
</IfModule>
```

---

### Option 3: VPS & Ops Deployment — Later

#### 1. Deploy with Coolify (Recommended for Ops)
1. Push this repository to GitHub (e.g. `https://github.com/Ahadul360/Ahadul360.github.io`).
2. In your **Coolify** dashboard, click **+ New Resource → Public Repository** (or Private Repository with GitHub App).
3. Select your repository and branch (`main`).
4. Set **Build Pack** to **Static** (or **Nixpacks** with static site enabled) and **Publish Directory** to `/` (root).
5. Add your domain under **Domains** (e.g. `https://yourdomain.com`) — Coolify automatically provisions Let's Encrypt SSL via Traefik.
6. Click **Deploy**. Enable **Auto Deploy** webhook if you want updates on every `git push`.

#### 2. Deploy Directly on a Linux VPS with Nginx
1. Copy the project files to your VPS (e.g. `/var/www/Ahadul360.github.io`):
   ```bash
   sudo mkdir -p /var/www/Ahadul360.github.io
   scp -r ./* user@your-vps-ip:/var/www/Ahadul360.github.io/
   ```
2. Create an Nginx server block at `/etc/nginx/sites-available/Ahadul360.github.io`:
   ```nginx
   server {
       listen 80;
       server_name yourdomain.com www.yourdomain.com;

       root /var/www/Ahadul360.github.io;
       index index.html;

       # Security headers
       add_header X-Content-Type-Options "nosniff" always;
       add_header X-Frame-Options "SAMEORIGIN" always;
       add_header Referrer-Policy "strict-origin-when-cross-origin" always;
       add_header Permissions-Policy "geolocation=(), microphone=(), camera=()" always;

       location / {
           try_files $uri $uri/ =404;
       }

       location ~* \.(css|js|svg|png|jpg|jpeg|webp|woff2)$ {
           expires 30d;
           add_header Cache-Control "public, immutable";
       }
   }
   ```
3. Enable the site, test config, and issue an SSL certificate with Certbot:
   ```bash
   sudo ln -s /etc/nginx/sites-available/Ahadul360.github.io /etc/nginx/sites-enabled/
   sudo nginx -t && sudo systemctl reload nginx
   sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com
   ```

---

## Security Notes
- **XSS Prevention**: Dynamic project cards in `assets/js/main.js` use `document.createElement` + `textContent` and URL protocol validation (`http:`, `https:`, or relative paths) instead of raw `innerHTML`.
- **External Links**: All `target="_blank"` links include `rel="noopener noreferrer"`.
- **Pinned CDN Versions**: External libraries (`lucide@0.468.0`, `three@r128`, `gsap@3.12.5`) are pinned to explicit versions.
- **No Backend Secrets**: Pure static frontend with zero exposed tokens or credentials.
