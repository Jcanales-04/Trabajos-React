import { useState } from 'react';
import { Toaster, toast } from 'sonner';
import { ProductForm } from './components/ProductForm';
import { ProductList } from './components/ProductList';
import { useProducts } from './hooks/useProducts';
import type { Product, ProductForm as ProductFormData } from './types/product';

function App() {
  const { products, loading, createProduct, updateProduct, deleteProduct } = useProducts();
  const [productToEdit, setProductToEdit] = useState<Product | null>(null);

  async function saveProduct(data: ProductFormData) {
    if (productToEdit) {
      await updateProduct(productToEdit.id, data);
      setProductToEdit(null);
    } else {
      await createProduct(data);
    }
  }

  function handleDelete(id: number) {
    const product = products.find((item) => item.id === id);
    if (!product) return;

    toast(`¿Eliminar "${product.title}"?`, {
      action: { label: 'Eliminar', onClick: () => deleteProduct(id) },
      cancel: { label: 'Cancelar', onClick: () => undefined },
    });
  }

  return (
    <main className="min-h-screen bg-zinc-950 px-4 py-8 text-white">
      <Toaster theme="dark" position="top-right" />
      <div className="mx-auto max-w-6xl">
        <header className="mb-8 border-b border-purple-900 pb-4">
          <p className="text-sm font-bold tracking-widest text-orange-500">EVA SYSTEM</p>
          <h1 className="text-3xl font-bold text-green-400">Product Manager</h1>
          <p className="mt-1 text-gray-400">Gestión sencilla de productos mediante API</p>
        </header>

        <section className="mb-8">
          <ProductForm productToEdit={productToEdit} onSave={saveProduct} onCancel={() => setProductToEdit(null)} />
        </section>

        <section>
          <h2 className="mb-4 text-xl font-bold text-white">Productos</h2>
          <ProductList products={products} loading={loading} onEdit={setProductToEdit} onDelete={handleDelete} />
        </section>
      </div>
    </main>
  );
}

export default App;
