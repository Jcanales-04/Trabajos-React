import { useEffect, useState } from 'react';
import type { Product, ProductForm as ProductFormData } from '../types/product';
import { toast } from 'sonner';

interface ProductFormProps {
  productToEdit: Product | null;
  onSave: (product: ProductFormData) => Promise<void>;
  onCancel: () => void;
}

export function ProductForm({ productToEdit, onSave, onCancel }: ProductFormProps) {
  const [form, setForm] = useState<ProductFormData>({ title: '', price: '', description: '' });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (productToEdit) {
      setForm({ title: productToEdit.title, price: String(productToEdit.price), description: productToEdit.description });
    } else {
      setForm({ title: '', price: '', description: '' });
    }
  }, [productToEdit]);

  function handleChange(field: keyof ProductFormData, value: string) {
    setForm({ ...form, [field]: value });
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();

    if (!form.title.trim() || !form.price.trim() || !form.description.trim()) {
      toast.error('Completa todos los campos');
      return;
    }

    if (Number(form.price) <= 0 || Number.isNaN(Number(form.price))) {
      toast.error('El precio debe ser un número mayor que 0');
      return;
    }

    try {
      setSaving(true);
      await onSave(form);
      if (!productToEdit) setForm({ title: '', price: '', description: '' });
    } catch {
      toast.error(productToEdit ? 'Error al actualizar el producto' : 'Error al crear el producto');
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-lg border border-purple-900 bg-zinc-900 p-5">
      <h2 className="mb-4 text-xl font-bold text-green-400">{productToEdit ? 'Editar producto' : 'Nuevo producto'}</h2>

      <div className="space-y-4">
        <div>
          <label className="mb-1 block text-sm text-gray-300">Nombre</label>
          <input value={form.title} onChange={(e) => handleChange('title', e.target.value)} className="w-full rounded border border-zinc-700 bg-zinc-800 px-3 py-2 text-white outline-none focus:border-green-400" placeholder="Nombre del producto" />
        </div>

        <div>
          <label className="mb-1 block text-sm text-gray-300">Precio</label>
          <input type="number" min="0" step="0.01" value={form.price} onChange={(e) => handleChange('price', e.target.value)} className="w-full rounded border border-zinc-700 bg-zinc-800 px-3 py-2 text-white outline-none focus:border-green-400" placeholder="0.00" />
        </div>

        <div>
          <label className="mb-1 block text-sm text-gray-300">Descripción</label>
          <textarea value={form.description} onChange={(e) => handleChange('description', e.target.value)} rows={3} className="w-full rounded border border-zinc-700 bg-zinc-800 px-3 py-2 text-white outline-none focus:border-green-400" placeholder="Descripción del producto" />
        </div>

        <div className="flex gap-2">
          <button disabled={saving} className="rounded bg-green-400 px-4 py-2 font-bold text-black hover:bg-green-300 disabled:opacity-50">
            {saving ? 'Guardando...' : productToEdit ? 'Guardar cambios' : 'Crear producto'}
          </button>
          {productToEdit && <button type="button" onClick={onCancel} className="rounded bg-zinc-700 px-4 py-2 text-white hover:bg-zinc-600">Cancelar</button>}
        </div>
      </div>
    </form>
  );
}
