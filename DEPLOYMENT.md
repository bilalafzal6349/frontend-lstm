# GitHub Pages Deployment Guide

## Quick Setup

1. **Enable GitHub Pages:**
   - Go to your repository → **Settings** → **Pages**
   - Under "Source", select **GitHub Actions**

2. **Update Base Path (if needed):**
   If your repository name is NOT `LSTM-Neural-Networks`, update `vite.config.ts`:
   
   ```typescript
   base: process.env.GITHUB_PAGES === "true" ? "/YOUR-REPO-NAME/" : "/",
   ```

3. **Push to GitHub:**
   ```bash
   git add .
   git commit -m "Setup GitHub Pages deployment"
   git push origin main
   ```

4. **Wait for Deployment:**
   - Go to **Actions** tab in your repository
   - Wait for the workflow to complete
   - Your site will be live at: `https://YOUR-USERNAME.github.io/YOUR-REPO-NAME/`

## Troubleshooting

### Build Fails
- Check that all dependencies are in `package.json`
- Ensure Node.js version is 20 or higher
- Check the Actions logs for specific errors

### 404 Errors on GitHub Pages
- Verify the base path in `vite.config.ts` matches your repository name
- Ensure the workflow completed successfully
- Clear browser cache and try again

### Environment Variables
- GitHub Pages doesn't support server-side environment variables
- For client-side variables, use `VITE_` prefix
- Update API endpoints to use absolute URLs in production

## Manual Deployment

If you prefer to deploy manually:

```bash
# Install gh-pages package
npm install --save-dev gh-pages

# Add to package.json scripts:
"deploy": "npm run build:gh-pages && gh-pages -d dist"

# Deploy
npm run deploy
```
