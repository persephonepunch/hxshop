# HyperX Product Catalog

A static website built with **Eleventy (11ty)** that displays products from a CSV catalog with real product images, descriptions, and variant information.

## Features

- **190 Products** from the HyperX catalog
- **Real Product Images** - High-quality product photos from CDN
- **Rich Descriptions** - Full HTML product descriptions with formatting
- **Responsive Design** - Works on all device sizes
- **Product Grid Layout** - Clean, modern card-based design
- **Product Details Modal** - Click any product to view full details, multiple images, and variants
- **Variant Information** - Shows colors, sizes, and pricing for each variant
- **CSV-Powered** - All product data loaded from `products_full.csv`
- **Static Site Generation** - Fast, SEO-friendly HTML output

## Project Structure

```
hyperx-catalog-site/
├── _data/
│   └── products_full.csv     # Complete product catalog with images & descriptions
├── src/
│   ├── _includes/
│   │   └── base.njk          # Base layout template
│   └── index.njk             # Homepage with product grid
├── css/
│   └── styles.css            # Stylesheet
├── _site/                    # Generated static site (output)
├── .eleventy.js              # Eleventy configuration
└── package.json              # Project dependencies
```

## How It Works

### Data Processing

The `.eleventy.js` configuration file:
1. Reads the CSV file from `_data/products_full.csv`
2. Parses the CSV using the `csv-parse` library
3. Groups products by handle to combine:
   - Multiple product images
   - Product variants (colors, sizes, etc.)
   - Pricing information
4. Makes the processed data available to templates as `products`

### Product Data

Each product includes:
- **Title** - Product name
- **Description** - Full HTML description with formatting
- **Images** - Multiple high-resolution product images from Shopify CDN
- **Vendor** - Brand (HyperX)
- **Type** - Product category (Gaming Headsets, Gaming Keyboards, etc.)
- **Variants** - Multiple variants with:
  - Option names and values (Color, Size, Switch type, etc.)
  - SKU numbers
  - Pricing (in EUR)
  - Compare at prices
- **Tags** - Product tags and categories
- **URL** - Link to product page

### Templates

- **base.njk** - Base HTML layout with header, footer, and main content area
- **index.njk** - Product grid with cards and modals using Nunjucks templating

### Styling

The CSS follows modern design principles:
- CSS custom properties for theming
- Responsive grid layout
- Product card hover effects
- Modal dialogs with backdrop
- Image galleries with thumbnails
- WCAG-compliant color contrast
- Mobile-first responsive design

## Installation & Usage

### Prerequisites

- Node.js 22.13.0
- pnpm package manager

### Install Dependencies

```bash
pnpm install
```

### Development Server

Start the development server with live reload:

```bash
pnpm run serve
```

The site will be available at `http://localhost:8080/`

### Build for Production

Generate the static site:

```bash
pnpm run build
```

The output will be in the `_site/` directory.

## Customization

### Update Product Data

Replace `_data/products_full.csv` with your own CSV file. The CSV should have these columns:
- ID
- Handle
- Title
- Body HTML (description)
- Vendor
- Type
- Tags
- Status
- URL
- Image Src
- Image Position
- Image Alt Text
- Option1 Name, Option1 Value
- Option2 Name, Option2 Value
- Option3 Name, Option3 Value
- Variant SKU
- Variant Price
- Variant Compare At Price

### Modify Styling

Edit `css/styles.css` to customize:
- Colors (CSS variables in `:root`)
- Spacing and layout
- Typography
- Component styles
- Product card design
- Modal appearance

### Change Templates

Edit files in `src/` and `src/_includes/` to modify:
- Page structure
- Product card layout
- Modal design
- Header/footer content
- Image gallery layout

## Technologies Used

- **Eleventy (11ty)** - Static site generator
- **Nunjucks** - Templating engine
- **csv-parse** - CSV parsing library
- **Modern CSS** - Custom properties, Grid, Flexbox
- **Vanilla JavaScript** - Modal interactions
- **HTML5 Dialog** - Native modal dialogs

## Features Highlights

### Product Images
- Multiple images per product
- Thumbnail gallery in modals
- Lazy loading for performance
- Responsive images with proper alt text

### Product Descriptions
- Full HTML support
- Formatted text with paragraphs, lists, and links
- Truncated previews on cards
- Full content in modals

### Variant Display
- Organized by option types (Color, Size, etc.)
- SKU and pricing information
- Visual badges for quick scanning
- Supports up to 3 option types per variant

### Responsive Design
- Mobile-first approach
- Breakpoints for tablets and desktops
- Touch-friendly interface
- Optimized for all screen sizes

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## Performance

- Static HTML generation
- Lazy image loading
- Minimal JavaScript
- Optimized CSS
- Fast page loads

## License

ISC

