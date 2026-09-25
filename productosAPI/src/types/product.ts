export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: {
    id: number;
    name: string;
  };
  images: string[];
}

export interface ProductForm {
  title: string;
  price: string;
  description: string;
}
