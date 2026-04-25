"use server";

export interface Category {
  _id: string;
  name: string;
  slug: string;
  image: string;
  createdAt: string;
  updatedAt: string;
}

export interface CategoriesResponse {
  results: number;
  metadata: {
    currentPage: number;
    numberOfPages: number;
    limit: number;
  };
  data: Category[];
}

export async function getAllCategories(): Promise<CategoriesResponse> {
  try {
    const response = await fetch('https://ecommerce.routemisr.com/api/v1/categories', {
      next: { revalidate: 3600 } // Revalidate every hour
    });
    
    if (!response.ok) {
      throw new Error('Failed to fetch categories');
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching categories:', error);
    return {
      results: 0,
      metadata: {
        currentPage: 1,
        numberOfPages: 0,
        limit: 40
      },
      data: []
    };
  }
}

export async function getCategoryById(id: string): Promise<Category | null> {
  try {
    const response = await fetch(`https://ecommerce.routemisr.com/api/v1/categories/${id}`, {
      next: { revalidate: 3600 }
    });
    
    if (!response.ok) {
      return null;
    }
    
    const data = await response.json();
    return data.data;
  } catch (error) {
    console.error('Error fetching category:', error);
    return null;
  }
}
