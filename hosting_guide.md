# Portfolio Hosting Guide

Your website is currently hosted locally and exposed via a secure tunnel for public viewing.

## Public Preview Link
**[View Website Here](https://assurance-gaming-standing-infectious.trycloudflare.com)**
> [!NOTE]  
> This link is active as long as the local server and tunnel are running on this machine.

## How to Run Locally
To start the hosting yourself in the future, follow these steps:

1. **Start the Local Server**:
   ```bash
   python3 -m http.server 8080
   ```
   This makes the site accessible at `http://localhost:8080`.

2. **Expose to the Internet**:
   To share the link with others, you can use a tunnel. If you have `cloudflared` installed:
   ```bash
   cloudflared tunnel --url http://localhost:8080
   ```
   It will provide a temporary `.trycloudflare.com` link.

## Permanent Hosting (Recommended)
If you want your site to be online 24/7 without keeping your computer on, I recommend these free services:
- **Vercel**: Just connect your GitHub repository.
- **GitHub Pages**: Free and easy for static sites.
- **Netlify**: Similar to Vercel, very beginner-friendly.
