// Base URL for all images (adjust if using a CDN in production)
const IMAGE_BASE_URL = '/images';

export const imagePaths = {
  categories: {
    men: `${IMAGE_BASE_URL}/categories/men.jpg`,
    women: `${IMAGE_BASE_URL}/categories/women.jpg`,
    accessories: `${IMAGE_BASE_URL}/categories/accessories.jpg`
  },
  newArrivals: {
    men: {
      featured: `${IMAGE_BASE_URL}/new-arrivals/men/featured.jpg`,
      // Add more as needed
    },
    women: {
      featured: `${IMAGE_BASE_URL}/new-arrivals/women/featured.jpg`,
      // Add more as needed
    },
    accessories: {
      featured: `${IMAGE_BASE_URL}/new-arrivals/accessories/featured.jpg`,
      // Add more as needed
    }
  },
  // Example product image path (you can expand this)
  products: (productId: string, imageName: string) => 
    `${IMAGE_BASE_URL}/products/${productId}/${imageName}.jpg`
};

// Example usage:
// import { imagePaths } from '@/lib/image-paths';
// <Image src={imagePaths.categories.men} alt="Men's Collection" width={500} height={500} />
