const fs = require('fs');
const { parse } = require('csv-parse/sync');

module.exports = function(eleventyConfig) {
  // Add passthrough for CSS
  eleventyConfig.addPassthroughCopy("css");
  
  // Parse CSV data and make it available globally
  eleventyConfig.addGlobalData("products", () => {
    const csvContent = fs.readFileSync('_data/products_full.csv', 'utf-8');
    const records = parse(csvContent, {
      columns: true,
      skip_empty_lines: true,
      relax_quotes: true,
      relax_column_count: true
    });
    
    // Group products by Handle to combine variants and images
    const productMap = new Map();
    
    records.forEach(record => {
      const handle = record.Handle;
      const title = record.Title;
      
      if (!handle || !title) return;
      
      // Skip if status is not active/published
      if (record.Status && record.Status.toLowerCase() === 'draft') {
        // Allow drafts for now, can filter later if needed
      }
      
      if (!productMap.has(handle)) {
        productMap.set(handle, {
          id: record.ID,
          handle: handle,
          title: title,
          description: record['Body HTML'] || '',
          vendor: record.Vendor || 'HyperX',
          type: record.Type || '',
          tags: record.Tags || '',
          url: record.URL || '',
          images: [],
          variants: []
        });
      }
      
      const product = productMap.get(handle);
      
      // Add image if present
      if (record['Image Src'] && record['Image Src'].trim()) {
        const imagePosition = parseInt(record['Image Position']) || product.images.length + 1;
        const existingImage = product.images.find(img => img.src === record['Image Src']);
        
        if (!existingImage) {
          product.images.push({
            src: record['Image Src'],
            alt: record['Image Alt Text'] || title,
            position: imagePosition,
            width: record['Image Width'] || '',
            height: record['Image Height'] || ''
          });
        }
      }
      
      // Add variant information if present
      if (record['Option1 Value'] || record['Variant ID']) {
        const variant = {
          variantId: record['Variant ID'],
          option1Name: record['Option1 Name'],
          option1Value: record['Option1 Value'],
          option2Name: record['Option2 Name'],
          option2Value: record['Option2 Value'],
          option3Name: record['Option3 Name'],
          option3Value: record['Option3 Value'],
          sku: record['Variant SKU'],
          price: record['Variant Price'],
          compareAtPrice: record['Variant Compare At Price']
        };
        
        // Only add if not duplicate
        const isDuplicate = product.variants.some(v => 
          v.variantId === variant.variantId && 
          v.option1Value === variant.option1Value &&
          v.option2Value === variant.option2Value
        );
        
        if (!isDuplicate && variant.option1Value) {
          product.variants.push(variant);
        }
      }
    });
    
    // Convert map to array and sort images by position
    const productsArray = Array.from(productMap.values());
    productsArray.forEach(product => {
      product.images.sort((a, b) => a.position - b.position);
    });
    
    return productsArray;
  });
  
  // Extract unique categories from products
  eleventyConfig.addGlobalData("categories", () => {
    const csvContent = fs.readFileSync('_data/products_full.csv', 'utf-8');
    const records = parse(csvContent, {
      columns: true,
      skip_empty_lines: true,
      relax_quotes: true,
      relax_column_count: true
    });
    
    const categorySet = new Set();
    records.forEach(record => {
      if (record.Type && record.Type.trim()) {
        categorySet.add(record.Type.trim());
      }
    });
    
    return Array.from(categorySet).sort();
  });
  
  // Add a filter to strip HTML tags
  eleventyConfig.addFilter("stripHtml", function(value) {
    if (!value) return '';
    return value.replace(/<[^>]*>/g, '').trim();
  });
  
  // Add a filter to truncate text
  eleventyConfig.addFilter("truncate", function(value, length = 150) {
    if (!value) return '';
    const stripped = value.replace(/<[^>]*>/g, '').trim();
    if (stripped.length <= length) return stripped;
    return stripped.substring(0, length) + '...';
  });
  
  return {
    dir: {
      input: "src",
      output: "_site",
      includes: "_includes"
    }
  };
};

