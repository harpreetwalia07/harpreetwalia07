export interface Product {
  id: string
  name: string
  brand: string
  category: "skincare" | "makeup" | "haircare" | "fragrance" | "tools"
  subcategory: string
  price: number
  originalPrice?: number
  description: string
  ingredients: string[]
  benefits: string[]
  howToUse: string
  images: string[]
  inStock: boolean
  rating: number
  reviewCount: number
  featured: boolean
  tags: string[]
  createdAt: string
  updatedAt: string
}

export interface CartItem {
  product: Product
  quantity: number
}

export interface Review {
  id: string
  productId: string
  userName: string
  rating: number
  comment: string
  createdAt: string
}
