// src/data/products.js
export const products = [
  // ===========================================T-Shirts
  { 
    id: 1, 
    name: "Premium Cotton T-Shirt",
    shortName: "Cotton T-Shirt", 
    category: "T-Shirts", 
    brand: "Fashion Point",
    price: "$24.99",
    originalPrice: "$34.99",
    discount: 28,
    description: "Premium quality cotton t-shirt made from 100% organic cotton. Soft, breathable, and comfortable for everyday wear.",
    bulletPoints: [
      "100% Organic Cotton for maximum comfort",
      "Pre-shrunk fabric maintains shape after washing",
      "Breathable material suitable for all seasons",
      "Machine washable for easy maintenance",
      "Made in USA with premium quality standards"
    ],
    sizes: [
      { size: 'S', inStock: true },
      { size: 'M', inStock: true },
      { size: 'L', inStock: true },
      { size: 'XL', inStock: true },
      { size: 'XXL', inStock: false }
    ],
    colors: [
      { 
        name: 'White', 
        code: '#ffffff',
        images: [
          "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        ]
      },
      { 
        name: 'Black', 
        code: '#000000',
        images: [
          "https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1503341504253-dff4815485f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        ]
      },
      { 
        name: 'Gray', 
        code: '#808080',
        images: [
          "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        ]
      },
      { 
        name: 'Navy', 
        code: '#000080',
        images: [
          "https://images.unsplash.com/photo-1503341504253-dff4815485f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        ]
      }
    ],
    stock: 50,
    sku: "TSH001",
    rating: 4.5,
    reviewCount: 128,
    tags: ['cotton', 'premium', 'organic', 'basic'],
    careInstructions: "Machine wash cold, tumble dry low",
    material: "100% Organic Cotton",
    fit: "Regular Fit",
    shipping: "Free shipping on orders over $50"
  },
  { 
    id: 2, 
    name: "V-Neck Casual T-Shirt",
    shortName: "V-Neck T-Shirt", 
    category: "T-Shirts", 
    brand: "Fashion Point",
    price: "$22.99",
    originalPrice: "$29.99",
    discount: 23,
    description: "Classic V-neck t-shirt with a modern fit. Perfect for casual outings and everyday comfort.",
    bulletPoints: [
      "Modern V-neck design for stylish look",
      "100% combed cotton for extra softness",
      "Ribbed collar maintains shape",
      "Tag-free label for added comfort",
      "Available in multiple colors"
    ],
    sizes: [
      { size: 'S', inStock: true },
      { size: 'M', inStock: true },
      { size: 'L', inStock: true },
      { size: 'XL', inStock: true }
    ],
    colors: [
      { 
        name: 'White', 
        code: '#ffffff',
        images: [
          "https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        ]
      },
      { 
        name: 'Black', 
        code: '#000000',
        images: [
          "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1503341504253-dff4815485f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        ]
      },
      { 
        name: 'Red', 
        code: '#ff0000',
        images: [
          "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        ]
      }
    ],
    stock: 35,
    sku: "TSH002",
    rating: 4.3,
    reviewCount: 89,
    tags: ['v-neck', 'casual', 'cotton'],
    careInstructions: "Machine wash cold, do not bleach",
    material: "100% Combed Cotton",
    fit: "Slim Fit",
    shipping: "Free shipping on orders over $50"
  },
  
  // ==============================================Casual Shirts
  { 
    id: 3, 
    name: "Classic Casual Shirt", 
    category: "Casual Shirts", 
    shortName: "Casual Shirt",
    brand: "Fashion Point",
    price: "$39.99",
    originalPrice: "$49.99",
    discount: 20,
    description: "Versatile casual shirt made from high-quality cotton. Perfect for both casual and semi-formal occasions.",
    bulletPoints: [
      "100% Cotton fabric for premium feel",
      "Button-down collar for stylish look",
      "Chest pocket for functionality",
      "Regular fit for comfortable wear",
      "Wrinkle-resistant for easy maintenance"
    ],
    sizes: [
      { size: 'S', inStock: true },
      { size: 'M', inStock: true },
      { size: 'L', inStock: true },
      { size: 'XL', inStock: false }
    ],
    colors: [
      { 
        name: 'Blue', 
        code: '#0000ff',
        images: [
          "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1525441273400-056e9c7517b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        ]
      },
      { 
        name: 'White', 
        code: '#ffffff',
        images: [
          "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1525441273400-056e9c7517b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        ]
      },
      { 
        name: 'Gray', 
        code: '#808080',
        images: [
          "https://images.unsplash.com/photo-1525441273400-056e9c7517b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        ]
      }
    ],
    stock: 40,
    sku: "SHR001",
    rating: 4.6,
    reviewCount: 156,
    tags: ['casual', 'shirt', 'cotton'],
    careInstructions: "Machine wash cold, iron medium heat",
    material: "100% Cotton",
    fit: "Regular Fit",
    shipping: "Free shipping on orders over $50"
  },
  
  // ==================================================Jeans
  { 
    id: 4, 
    name: "Slim Fit Jeans",
    shortName: "Slim Jeans", 
    category: "Jeans", 
    brand: "Denim Co.",
    price: "$49.99",
    originalPrice: "$59.99",
    discount: 17,
    description: "Modern slim fit jeans made from premium denim. Comfortable stretch with a contemporary look.",
    bulletPoints: [
      "Premium denim for durability",
      "2% stretch fabric for comfort",
      "Slim fit for modern look",
      "Five-pocket style for functionality",
      "Distressed options available"
    ],
    sizes: [
      { size: '30', inStock: true },
      { size: '32', inStock: true },
      { size: '34', inStock: true },
      { size: '36', inStock: true },
      { size: '38', inStock: false }
    ],
    colors: [
      { 
        name: 'Blue', 
        code: '#191970',
        images: [
          "https://images.unsplash.com/photo-1542272604-787c3835535d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        ]
      },
      { 
        name: 'Black', 
        code: '#000000',
        images: [
          "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1542272604-787c3835535d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        ]
      },
      { 
        name: 'Gray', 
        code: '#808080',
        images: [
          "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1542272604-787c3835535d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        ]
      }
    ],
    stock: 45,
    sku: "JNS001",
    rating: 4.5,
    reviewCount: 189,
    tags: ['jeans', 'slim-fit', 'denim'],
    careInstructions: "Wash inside out, hang dry",
    material: "98% Cotton, 2% Elastane",
    fit: "Slim Fit",
    shipping: "Free shipping on orders over $50"
  },
  
  // Add more products...
];

// Function to get related products
export const getRelatedProducts = (currentProductId, category, limit = 4) => {
  return products
    .filter(product => product.id !== currentProductId && product.category === category)
    .slice(0, limit);
};

// Function to get product by ID
export const getProductById = (id) => {
  return products.find(product => product.id === parseInt(id));
};