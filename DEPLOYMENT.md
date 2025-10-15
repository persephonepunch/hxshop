# Deployment Guide

This guide explains how to deploy your HyperX Product Catalog site to various hosting platforms.

## Quick Deploy Options

### 1. Netlify (Recommended)

**Via Netlify Drop**
1. Build the site: `pnpm run build`
2. Visit [Netlify Drop](https://app.netlify.com/drop)
3. Drag and drop the `_site` folder
4. Your site is live!

**Via Netlify CLI**
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Build the site
pnpm run build

# Deploy
netlify deploy --prod --dir=_site
```

**Via Git Integration**
1. Push your code to GitHub/GitLab/Bitbucket
2. Connect your repository to Netlify
3. Build settings:
   - Build command: `pnpm run build`
   - Publish directory: `_site`

### 2. Vercel

**Via Vercel CLI**
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel --prod
```

**Via Git Integration**
1. Push your code to GitHub/GitLab/Bitbucket
2. Import project in Vercel dashboard
3. Build settings:
   - Build command: `pnpm run build`
   - Output directory: `_site`

### 3. GitHub Pages

**Setup**
1. Create a GitHub repository
2. Push your code to GitHub
3. Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [ main ]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - uses: pnpm/action-setup@v2
        with:
          version: 8
      
      - uses: actions/setup-node@v3
        with:
          node-version: '22'
          cache: 'pnpm'
      
      - run: pnpm install
      - run: pnpm run build
      
      - uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./_site
```

4. Enable GitHub Pages in repository settings
5. Set source to `gh-pages` branch

### 4. Cloudflare Pages

1. Push your code to GitHub/GitLab
2. Connect repository in Cloudflare Pages dashboard
3. Build settings:
   - Build command: `pnpm run build`
   - Build output directory: `_site`

### 5. Traditional Web Hosting

For traditional web hosts (cPanel, FTP, etc.):

1. Build the site locally:
   ```bash
   pnpm run build
   ```

2. Upload the contents of `_site/` directory to your web host's public directory (usually `public_html` or `www`)

3. Ensure your `.htaccess` file (if Apache) includes:
   ```apache
   # Enable gzip compression
   <IfModule mod_deflate.c>
     AddOutputFilterByType DEFLATE text/html text/css application/javascript
   </IfModule>
   ```

## Build Optimization

### Before Deployment

1. **Minify CSS** (optional):
   ```bash
   npm install -g csso-cli
   csso css/styles.css -o css/styles.min.css
   ```
   Update the link in `base.njk` to use `styles.min.css`

2. **Check build output**:
   ```bash
   pnpm run build
   ls -lh _site/
   ```

### Environment Variables

No environment variables are required for this static site.

## Custom Domain

After deploying to any platform:

1. Add your custom domain in the hosting platform's dashboard
2. Update your DNS records:
   - **A Record**: Point to hosting provider's IP
   - **CNAME**: Point to hosting provider's domain
3. Enable HTTPS/SSL (usually automatic on modern platforms)

## Performance Tips

- All assets are already optimized for production
- The site is fully static with no server-side processing
- Consider adding a CDN for global distribution
- Enable HTTP/2 on your hosting platform
- Enable Brotli compression if available

## Updating the Site

To update product data:

1. Replace `_data/products.csv` with new data
2. Rebuild: `pnpm run build`
3. Redeploy the `_site` folder

For continuous deployment, push changes to your Git repository and the site will automatically rebuild.

## Troubleshooting

**Build fails**: Ensure Node.js 22+ and pnpm are installed
**Missing products**: Check CSV file format and published status
**Styling issues**: Clear browser cache and rebuild
**404 errors**: Ensure `_site/index.html` exists after build

## Support

For issues with:
- **Eleventy**: Check [11ty documentation](https://www.11ty.dev/docs/)
- **Hosting platforms**: Refer to platform-specific documentation
- **This project**: Review README.md and code comments

