# 💕 You're Going to Be a Mama Soon!

A beautiful, interactive single-page announcement website with:

- **4 different CSS themes** (Pastel Dream, Soft Pink, Dreamy Blue, Golden Glow)
- Soft floating hearts & musical notes
- Confetti celebration on load
- Gentle lullaby music generated with the Web Audio API (no external files needed)
- Fully responsive & accessible

## Live Demo

After deploying, your site will be available at your Vercel URL (e.g. `https://your-project.vercel.app`)

## How to Deploy

### 1. Push to GitHub

```bash
# If you haven't already
cd mama-announcement
git init
git add .
git commit -m "Initial commit: Mama announcement website"

# Create a new repository on GitHub (https://github.com/new)
# Then:
git remote add origin https://github.com/YOUR_USERNAME/mama-announcement.git
git branch -M main
git push -u origin main
```

### 2. Deploy to Vercel

1. Go to [vercel.com](https://vercel.com) and sign in with your GitHub account.
2. Click **Add New… → Project**.
3. Import the `mama-announcement` repository.
4. Leave all settings as default (Vercel auto-detects static sites).
5. Click **Deploy**.

In less than a minute your site will be live!

### Optional: Custom Domain

In the Vercel project settings you can add your own domain.

## Local Preview

Just open `index.html` in any modern browser, or run a simple server:

```bash
npx serve .
# or
python3 -m http.server 3000
```

## Customization Ideas

- Change the main message in `index.html`
- Add a photo or ultrasound image
- Adjust colors in `css/styles.css` under the theme sections
- Extend the melody in `js/app.js`

Made with love 💖
