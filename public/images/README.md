# Image Directory Structure Guide

This guide explains where to upload images for different parts of your ANTI CHAOS e-commerce website.

## 📁 Directory Structure

```
public/images/
├── products/
│   ├── women/              # Women's product images
│   ├── men/                # Men's product images
│   ├── accessories/        # Accessories product images
│   └── new-arrivals/       # New arrivals product images
├── banners/
│   ├── hero/               # Homepage hero banners
│   └── collections/        # Collection page banners
├── categories/             # Category thumbnail images
├── logos/                  # Brand logos and icons
└── splash/                 # Splash screen images
```

## 🖼️ Where to Upload Images

### Product Images

**Women's Products** → `public/images/products/women/`
- Upload all women's clothing and apparel images here
- Example: `public/images/products/women/black-dress.jpg`

**Men's Products** → `public/images/products/men/`
- Upload all men's clothing and apparel images here
- Example: `public/images/products/men/blue-shirt.jpg`

**Accessories** → `public/images/products/accessories/`
- Upload bags, jewelry, watches, hats, etc.
- Example: `public/images/products/accessories/leather-bag.jpg`

**New Arrivals** → `public/images/products/new-arrivals/`
- Upload newly added product images here
- Example: `public/images/products/new-arrivals/summer-collection.jpg`

### Banner Images

**Homepage Hero Banners** → `public/images/banners/hero/`
- Upload large hero/banner images for the homepage
- Recommended size: 1920x1080px or larger
- Example: `public/images/banners/hero/out-of-office.jpg`

**Collection Banners** → `public/images/banners/collections/`
- Upload banner images for collection pages (Women, Men, Accessories)
- Recommended size: 1920x600px
- Example: `public/images/banners/collections/women-collection.jpg`

### Category Images

**Category Thumbnails** → `public/images/categories/`
- Upload thumbnail images representing each category
- Recommended size: 600x600px
- Example: `public/images/categories/women.jpg`

### Logos & Branding

**Logos** → `public/images/logos/`
- Upload brand logos, favicons, and icons
- Example: `public/images/logos/anti-chaos-logo.png`

### Splash Screens

**Splash Images** → `public/images/splash/`
- Upload full-screen splash/intro images
- Recommended size: 1920x1080px or larger
- Example: `public/images/splash/splash-hero.jpg`

## 📝 Image Naming Conventions

### Best Practices:
- ✅ Use lowercase letters
- ✅ Use hyphens to separate words: `blue-summer-dress.jpg`
- ✅ Be descriptive: `womens-red-floral-maxi-dress.jpg`
- ❌ Avoid spaces: `blue dress.jpg` (BAD)
- ❌ Avoid special characters: `dress@2024!.jpg` (BAD)

### Examples:
```
✅ GOOD:
- womens-black-leather-jacket.jpg
- mens-slim-fit-jeans.jpg
- gold-chain-necklace.jpg

❌ BAD:
- IMG_1234.jpg
- photo 1.jpg
- product@new!.jpg
```

## 🎨 Image Specifications

### Product Images
- **Format**: JPG, PNG, or WebP
- **Aspect Ratio**: 3:4 (portrait) recommended
- **Recommended Size**: 1200x1600px
- **Max File Size**: 2MB per image
- **Background**: White or transparent preferred

### Banner Images
- **Format**: JPG or WebP
- **Aspect Ratio**: 16:9 for hero banners
- **Recommended Size**: 1920x1080px
- **Max File Size**: 3MB per image

### Category Images
- **Format**: JPG, PNG, or WebP
- **Aspect Ratio**: 1:1 (square)
- **Recommended Size**: 600x600px
- **Max File Size**: 1MB per image

## 🔗 How to Reference Images in Code

Once you upload an image, reference it in your code using the path relative to the `public` directory:

### In Product Data:
```typescript
{
  id: "1",
  title: "Black Leather Jacket",
  images: ["/images/products/women/black-leather-jacket.jpg"],
  category: "women"
}
```

### In JSX/TSX Components:
```tsx
<Image 
  src="/images/products/women/black-leather-jacket.jpg" 
  alt="Black Leather Jacket"
  width={1200}
  height={1600}
/>
```

### For Banners:
```tsx
<div 
  style={{
    backgroundImage: 'url(/images/banners/hero/out-of-office.jpg)'
  }}
>
  {/* Banner content */}
</div>
```

## 📦 Multiple Product Images

When you have multiple images for the same product (different angles, colors, or variations), use a consistent naming pattern with suffixes.

### Naming Pattern for Multiple Images

**Format:** `[product-name]-[suffix].[extension]`

### Common Suffixes

| Suffix | Use Case | Example |
|--------|----------|---------|
| `-front` | Front view | `black-jacket-front.jpg` |
| `-back` | Back view | `black-jacket-back.jpg` |
| `-side` | Side view | `black-jacket-side.jpg` |
| `-detail` | Close-up details | `black-jacket-detail.jpg` |
| `-1`, `-2`, `-3` | Multiple angles | `black-jacket-1.jpg`, `black-jacket-2.jpg` |
| `-red`, `-blue` | Color variations | `dress-red.jpg`, `dress-blue.jpg` |
| `-lifestyle` | Lifestyle/model shot | `black-jacket-lifestyle.jpg` |
| `-flat` | Flat lay | `black-jacket-flat.jpg` |

### Examples by Scenario

#### Scenario 1: Single Product, Multiple Angles
```
black-leather-jacket-front.jpg
black-leather-jacket-back.jpg
black-leather-jacket-side.jpg
black-leather-jacket-detail.jpg
```

#### Scenario 2: Single Product, Numbered
```
summer-dress-1.jpg
summer-dress-2.jpg
summer-dress-3.jpg
summer-dress-4.jpg
```

#### Scenario 3: Product with Color Variations
```
basic-tshirt-white.jpg
basic-tshirt-black.jpg
basic-tshirt-grey.jpg
basic-tshirt-navy.jpg
```

#### Scenario 4: Product with Mixed Views
```
sneakers-front.jpg
sneakers-side.jpg
sneakers-top.jpg
sneakers-sole.jpg
sneakers-detail.jpg
sneakers-lifestyle.jpg
```

### Reference in Product Data

**For multiple angles of the same product:**
```typescript
{
  id: "1",
  title: "Black Leather Jacket",
  images: [
    "/images/products/women/black-leather-jacket-front.jpg",
    "/images/products/women/black-leather-jacket-back.jpg",
    "/images/products/women/black-leather-jacket-side.jpg",
    "/images/products/women/black-leather-jacket-detail.jpg"
  ],
  category: "women"
}
```

**For color variations (create separate products):**
```typescript
{
  id: "1",
  title: "Basic T-Shirt - White",
  images: ["/images/products/men/basic-tshirt-white.jpg"],
  category: "men"
},
{
  id: "2",
  title: "Basic T-Shirt - Black",
  images: ["/images/products/men/basic-tshirt-black.jpg"],
  category: "men"
}
```

## 🚀 Quick Upload Checklist

Before uploading an image:
- [ ] Image is properly sized and optimized
- [ ] Filename follows naming conventions (lowercase, hyphens)
- [ ] File size is under the recommended limit
- [ ] Image is in the correct category folder
- [ ] Image quality is good (not blurry or pixelated)

## 💡 Tips

1. **Optimize images** before uploading using tools like TinyPNG or Squoosh
2. **Use WebP format** for better compression and quality
3. **Keep consistent aspect ratios** for product images
4. **Use high-quality images** - they significantly impact sales
5. **Test images** on the website after uploading to ensure they display correctly

## 📞 Need Help?

If you need to add a new image category or have questions about where to upload specific images, create a new subdirectory under `public/images/` with a descriptive name.
