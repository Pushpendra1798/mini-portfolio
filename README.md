# Retro Arcade Developer Portfolio

A static, responsive portfolio built with HTML, CSS and vanilla JavaScript. No build command or framework is required.

## Files

- `index.html` — page structure
- `styles.css` — black-and-white arcade styling and responsive layout
- `content.js` — **edit this file to change your name, intro, projects, skills, achievements and links**
- `script.js` — renders content, mobile navigation and scroll reveal animations

## Before publishing

Open `content.js` and replace:
- `your.email@example.com`
- `YOUR-LINKEDIN-USERNAME`
- `YOUR-GITHUB-USERNAME` and project repository URLs

Add a public resume PDF URL to `resumeUrl` if you want the Resume button to appear. If you do not have a resume link yet, leave it as an empty string.

Check every project description, skill and achievement for accuracy.

## Preview locally

You can open `index.html` directly in a browser. For a local development server, use VS Code's Live Server extension.

## Deploy to Vercel

1. Create a GitHub repository, for example `retro-arcade-portfolio`.
2. Upload all five files in this folder to the repository root.
3. Visit https://vercel.com and sign in with GitHub.
4. Click **Add New → Project** and import your repository.
5. Framework Preset: **Other**.
6. Build Command: leave blank.
7. Output Directory: leave blank (or `.` if Vercel requires a value).
8. Click **Deploy**.
9. Vercel will provide a public `*.vercel.app` URL.

Whenever you push changes to the connected GitHub repository, Vercel will redeploy automatically.

## Notes

This is a frontend-only static portfolio. It does not require environment variables, a database, or a backend.
