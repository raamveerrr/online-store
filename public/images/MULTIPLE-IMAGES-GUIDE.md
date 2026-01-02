# Quick Guide: Naming Multiple Product Images

## 🎯 Quick Answer

When uploading multiple images of the same product, add a **suffix** to the filename:

### Option 1: Descriptive Suffixes (Recommended)
```
product-name-front.jpg
product-name-back.jpg
product-name-side.jpg
product-name-detail.jpg
```

### Option 2: Simple Numbers
```
product-name-1.jpg
product-name-2.jpg
product-name-3.jpg
product-name-4.jpg
```

---

## 📸 Common Suffixes Reference

| Suffix | When to Use | Example |
|--------|-------------|---------|
| **-front** | Front view of product | `blue-jeans-front.jpg` |
| **-back** | Back view of product | `blue-jeans-back.jpg` |
| **-side** | Side view of product | `blue-jeans-side.jpg` |
| **-detail** | Close-up of details (fabric, buttons, etc.) | `blue-jeans-detail.jpg` |
| **-lifestyle** | Product being worn/used | `blue-jeans-lifestyle.jpg` |
| **-flat** | Flat lay on surface | `blue-jeans-flat.jpg` |
| **-top** | Top view (for shoes, bags) | `sneakers-top.jpg` |
| **-sole** | Bottom view (for shoes) | `sneakers-sole.jpg` |
| **-open** | Open view (for bags) | `backpack-open.jpg` |
| **-1, -2, -3** | Generic numbering | `dress-1.jpg`, `dress-2.jpg` |

---

## 💡 Real Examples

### Example 1: Women's Dress
```
black-maxi-dress-front.jpg      ← Front view
black-maxi-dress-back.jpg       ← Back view
black-maxi-dress-detail.jpg     ← Close-up of fabric/pattern
black-maxi-dress-lifestyle.jpg  ← Model wearing it
```

### Example 2: Men's Sneakers
```
white-sneakers-front.jpg   ← Front view
white-sneakers-side.jpg    ← Side view
white-sneakers-top.jpg     ← Top view
white-sneakers-sole.jpg    ← Bottom/sole view
white-sneakers-detail.jpg  ← Close-up of logo/stitching
```

### Example 3: Leather Bag
```
brown-leather-bag-front.jpg
brown-leather-bag-side.jpg
brown-leather-bag-open.jpg
brown-leather-bag-detail.jpg
```

### Example 4: Simple Numbering
```
summer-collection-dress-1.jpg
summer-collection-dress-2.jpg
summer-collection-dress-3.jpg
summer-collection-dress-4.jpg
```

---

## 🎨 Color Variations

If you have the **same product in different colors**, use color suffixes:

```
basic-tshirt-white.jpg
basic-tshirt-black.jpg
basic-tshirt-grey.jpg
basic-tshirt-navy.jpg
basic-tshirt-red.jpg
```

**Note:** Each color should be a separate product in your store!

---

## ✅ Do's and ❌ Don'ts

### ✅ DO:
- `black-jacket-front.jpg` ← Clear and descriptive
- `summer-dress-1.jpg` ← Simple numbering
- `leather-bag-detail.jpg` ← Specific view
- `sneakers-white-front.jpg` ← Color + view

### ❌ DON'T:
- `black-jacket.jpg`, `black-jacket.jpg` ← Same name!
- `IMG_1234.jpg`, `IMG_1235.jpg` ← Not descriptive
- `black jacket front.jpg` ← Has spaces
- `Black-Jacket-Front.jpg` ← Use lowercase

---

## 🔗 How to Use in Your Store

Once uploaded, reference all images in your product data:

```typescript
{
  id: "123",
  title: "Black Leather Jacket",
  images: [
    "/images/products/women/black-leather-jacket-front.jpg",
    "/images/products/women/black-leather-jacket-back.jpg",
    "/images/products/women/black-leather-jacket-side.jpg",
    "/images/products/women/black-leather-jacket-detail.jpg"
  ],
  category: "women",
  price: 199.99
}
```

The first image in the array will be the main/thumbnail image!

---

## 📝 Quick Checklist

Before uploading multiple images:
- [ ] All images have the same base name (e.g., `black-jacket`)
- [ ] Each image has a unique suffix (e.g., `-front`, `-back`)
- [ ] Names are lowercase with hyphens
- [ ] No spaces in filenames
- [ ] Images are optimized and under 2MB each

---

## 🚀 Ready to Upload!

1. **Name your images** using the patterns above
2. **Upload to the correct folder** (women/men/accessories)
3. **Reference in your product data** with all image paths

Need more help? Check the main [README.md](file:///c:/Users/veerr/OneDrive/Desktop/cursor_store/public/images/README.md) for complete documentation!
