# Deploy to Netlify - Step by Step Guide

This guide will walk you through deploying your HyperX Product Catalog to Netlify using three different methods.

## Method 1: Netlify Drop (Easiest - No Account Required Initially)

This is the fastest way to get your site online.

### Steps:

1. **Build your site locally**
   ```bash
   cd hyperx-catalog-site
   pnpm install
   pnpm run build
   ```

2. **Visit Netlify Drop**
   - Go to [https://app.netlify.com/drop](https://app.netlify.com/drop)
   - You'll see a drag-and-drop area

3. **Drag and drop the `_site` folder**
   - Open your file manager
   - Navigate to `hyperx-catalog-site/_site`
   - Drag the entire `_site` folder onto the Netlify Drop page

4. **Your site is live!**
   - Netlify will give you a random URL like `https://random-name-123456.netlify.app`
   - You can claim the site by signing up (optional)
   - You can change the site name in settings

**Pros:** Instant deployment, no configuration needed
**Cons:** Manual rebuild and upload needed for updates

---

## Method 2: Netlify CLI (Recommended for Frequent Updates)

This method allows you to deploy from your terminal.

### Steps:

1. **Install Netlify CLI**
   ```bash
   npm install -g netlify-cli
   ```

2. **Login to Netlify**
   ```bash
   netlify login
   ```
   - This will open your browser
   - Sign in or create a free Netlify account
   - Authorize the CLI

3. **Navigate to your project**
   ```bash
   cd hyperx-catalog-site
   ```

4. **Initialize Netlify site**
   ```bash
   netlify init
   ```
   - Choose "Create & configure a new site"
   - Select your team
   - Give your site a name (or accept the random one)
   - Build command: `pnpm run build`
   - Publish directory: `_site`

5. **Deploy your site**
   ```bash
   netlify deploy --prod
   ```

6. **Your site is live!**
   - The CLI will show you the URL
   - Example: `https://your-site-name.netlify.app`

### Future Updates:
Just run `netlify deploy --prod` whenever you make changes!

**Pros:** Easy updates, preview deployments available
**Cons:** Requires CLI installation

---

## Method 3: Git Integration (Best for Automatic Deployments)

This method automatically rebuilds your site whenever you push changes to GitHub.

### Steps:

1. **Create a GitHub repository**
   - Go to [https://github.com/new](https://github.com/new)
   - Create a new repository (public or private)
   - Don't initialize with README

2. **Push your code to GitHub**
   ```bash
   cd hyperx-catalog-site
   git init
   git add .
   git commit -m "Initial commit - HyperX Product Catalog"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
   git push -u origin main
   ```

3. **Connect to Netlify**
   - Go to [https://app.netlify.com](https://app.netlify.com)
   - Click "Add new site" → "Import an existing project"
   - Choose "GitHub"
   - Authorize Netlify to access your repositories
   - Select your repository

4. **Configure build settings**
   - Build command: `pnpm run build`
   - Publish directory: `_site`
   - Click "Deploy site"

5. **Your site is live!**
   - Netlify will build and deploy your site
   - You'll get a URL like `https://your-site-name.netlify.app`

### Automatic Updates:
Every time you push to GitHub, Netlify will automatically rebuild and deploy your site!

**Pros:** Automatic deployments, version control, collaboration
**Cons:** Requires GitHub account and repository

---

## Post-Deployment Configuration

### Change Your Site Name

1. Go to your site dashboard on Netlify
2. Click "Site settings"
3. Under "Site details" → "Site information"
4. Click "Change site name"
5. Enter your desired name (e.g., `hyperx-catalog`)
6. Your site will be at `https://hyperx-catalog.netlify.app`

### Add a Custom Domain

1. In site settings, go to "Domain management"
2. Click "Add custom domain"
3. Enter your domain (e.g., `catalog.yourdomain.com`)
4. Follow the DNS configuration instructions
5. Netlify will automatically provision SSL certificate

### Environment Variables (if needed in future)

If you add any API keys or secrets:
1. Go to "Site settings" → "Environment variables"
2. Add your variables
3. Redeploy the site

---

## Updating Your Site

### If using Netlify Drop:
1. Make changes locally
2. Run `pnpm run build`
3. Drag the new `_site` folder to Netlify Drop

### If using Netlify CLI:
1. Make changes locally
2. Run `netlify deploy --prod`

### If using Git integration:
1. Make changes locally
2. Commit and push:
   ```bash
   git add .
   git commit -m "Update products"
   git push
   ```
3. Netlify automatically deploys!

---

## Troubleshooting

### Build fails on Netlify

**Problem:** Build command not found
**Solution:** Make sure build settings use `pnpm run build` not `npm run build`

**Problem:** pnpm not found
**Solution:** Add this to your `netlify.toml` file:
```toml
[build]
  command = "pnpm run build"
  publish = "_site"

[build.environment]
  NPM_FLAGS = "--version"
```

### Site shows 404 errors

**Problem:** Wrong publish directory
**Solution:** Ensure publish directory is set to `_site` (not `dist` or `build`)

### Images not loading

**Problem:** Images are external URLs from Shopify CDN
**Solution:** This is normal - images load from Shopify's CDN. Make sure you have internet connection.

### Products not showing

**Problem:** CSV file missing or not parsed
**Solution:** Check that `_data/products_full.csv` exists in your repository

---

## Performance Optimization

Netlify automatically provides:
- ✅ **Global CDN** - Fast loading worldwide
- ✅ **Automatic HTTPS** - Free SSL certificate
- ✅ **Gzip compression** - Smaller file sizes
- ✅ **HTTP/2** - Faster loading
- ✅ **Asset optimization** - Automatic image optimization (on paid plans)

---

## Free Plan Limits

Netlify's free plan includes:
- 100 GB bandwidth per month
- 300 build minutes per month
- Unlimited sites
- Automatic HTTPS
- Deploy previews
- Form handling (100 submissions/month)

This is more than enough for most product catalogs!

---

## Support

- **Netlify Documentation:** [https://docs.netlify.com](https://docs.netlify.com)
- **Netlify Community:** [https://answers.netlify.com](https://answers.netlify.com)
- **Status Page:** [https://www.netlifystatus.com](https://www.netlifystatus.com)

---

## Quick Reference Commands

```bash
# Install dependencies
pnpm install

# Build site locally
pnpm run build

# Run development server
pnpm run serve

# Deploy to Netlify (CLI method)
netlify deploy --prod

# Check Netlify CLI status
netlify status

# Open site in browser
netlify open:site
```

---

## Next Steps After Deployment

1. ✅ Test your site thoroughly
2. ✅ Set up a custom domain (optional)
3. ✅ Configure redirects if needed
4. ✅ Set up form handling (if you add contact forms)
5. ✅ Monitor analytics in Netlify dashboard
6. ✅ Share your site URL!

Your HyperX Product Catalog is now live on Netlify! 🚀

