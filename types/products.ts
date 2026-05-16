/**
 * Product types and data for Jewelry Store
 */

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string;
  description: string;
  specs: {
    metal: string;
    carat: string;
    cut?: string;
    color?: string;
    clarity?: string;
  };
}

export interface Collection {
  id: string;
  name: string;
  cta: string;
  image: string;
}
