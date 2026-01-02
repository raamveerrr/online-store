# Splash Screen Images Directory

Upload your splash screen hero images here.

## Image Specifications
- **Format**: JPG, PNG, or WebP
- **Recommended Size**: 1920x1080px or larger (16:9 or full-width)
- **Max File Size**: 3MB per image
- **Naming Convention**: Use descriptive names like `splash-hero.jpg`, `splash-1.jpg`, etc.

## Current Splash Image
- `splash-hero.jpg` - Main splash screen image (currently in use)

## Usage

The splash screen component automatically uses the image from this directory. To change the splash image:

1. Upload your new image to this directory
2. Update the image path in `app/page.tsx` or `lib/constants.ts`

Example:
```tsx
<SplashScreen
  imageUrl="/images/splash/your-new-image.jpg"
  onComplete={handleSplashComplete}
/>
```

## Tips
- Use high-quality, high-fashion images
- Ensure good contrast for text overlays
- Images should work well with dark overlays
- Consider the "WELCOME TO THE DROP" text placement when choosing images


