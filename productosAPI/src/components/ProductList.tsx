import type { Product } from '../types/product';

interface ProductListProps {
  products: Product[];
  loading: boolean;
  onEdit: (product: Product) => void;
  onDelete: (id: number) => void;
}

export function ProductList({ products, loading, onEdit, onDelete }: ProductListProps) {
  if (loading) return <p className="py-8 text-center text-green-400">Cargando productos...</p>;

  return (
    <div className="overflow-x-auto rounded-lg border border-purple-900">
      <table className="w-full text-left text-sm text-gray-300">
        <thead className="bg-purple-950 text-green-400">
          <tr><th className="p-3">ID</th><th className="p-3">Producto</th><th className="p-3">Precio</th><th className="p-3">Categoría</th><th className="p-3">Acciones</th></tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product.id} className="border-t border-zinc-800 bg-zinc-900 hover:bg-zinc-800">
              <td className="p-3">{product.id}</td>
              <td className="max-w-xs p-3 font-medium text-white">{product.title}</td>
              <td className="p-3 text-green-400">${product.price}</td>
              <td className="p-3">{product.category?.name ?? 'Sin categoría'}</td>
              <td className="p-3">
                <div className="flex gap-2">
                  <button onClick={() => onEdit(product)} className="rounded bg-purple-700 px-3 py-1 text-white hover:bg-purple-600">Editar</button>
                  <button onClick={() => onDelete(product.id)} className="rounded bg-orange-600 px-3 py-1 text-white hover:bg-orange-500">Eliminar</button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
