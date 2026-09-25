import { useEffect, useState } from 'react';
import type { Product, ProductForm } from '../types/product';
import { toast } from 'sonner';

const API_URL = 'https://api.escuelajs.co/api/v1/products';

export function useProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  async function getProducts() {
    try {
      setLoading(true);
      const response = await fetch(API_URL);
      if (!response.ok) throw new Error('No se pudieron cargar los productos');
      const data: Product[] = await response.json();
      setProducts(data.slice(0, 20));
    } catch {
      toast.error('No se pudieron cargar los productos');
    } finally {
      setLoading(false);
    }
  }

  async function createProduct(product: ProductForm) {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: product.title,
        price: Number(product.price),
        description: product.description,
        categoryId: 1,
        images: ['https://placehold.co/600x400'],
      }),
    });

    if (!response.ok) throw new Error('No se pudo crear el producto');
    const newProduct: Product = await response.json();
    setProducts((current) => [newProduct, ...current]);
    toast.success('Producto creado correctamente');
  }

  async function updateProduct(id: number, product: ProductForm) {
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: product.title,
        price: Number(product.price),
        description: product.description,
      }),
    });

    if (!response.ok) throw new Error('No se pudo actualizar el producto');
    const updatedProduct: Product = await response.json();
    setProducts((current) => current.map((item) => item.id === id ? { ...item, ...updatedProduct } : item));
    toast.success('Producto actualizado correctamente');
  }

  async function deleteProduct(id: number) {
    const response = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    if (!response.ok) throw new Error('No se pudo eliminar el producto');
    setProducts((current) => current.filter((item) => item.id !== id));
    toast.success('Producto eliminado correctamente');
  }

  useEffect(() => {
    getProducts();
  }, []);

  return { products, loading, createProduct, updateProduct, deleteProduct };
}
