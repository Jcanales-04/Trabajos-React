import { useState, ChangeEvent, FormEvent } from 'react';

interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const ContactForm = () => {
  // 3. Manejo de estado centralizado y tipado
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    message: ''
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);

  // 4. Lógica de validación dinámica
  const validateField = (name: keyof ContactFormData, value: string): string => {
    switch (name) {
      case 'name':
        return value.trim().length < 3 ? 'El nombre debe tener al menos 3 caracteres.' : '';
      case 'email':
        return !EMAIL_REGEX.test(value) ? 'Por favor, ingresa un email válido.' : '';
      case 'message':
        return value.trim().length < 10 ? 'El mensaje debe ser más descriptivo (mínimo 10 caracteres).' : '';
      default:
        return '';
    }
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Validamos en tiempo real para mejorar la UX
    const errorMsg = validateField(name as keyof ContactFormData, value);
    setErrors(prev => ({
      ...prev,
      [name]: errorMsg
    }));
  };

  const isFormValid = 
    formData.name.trim() !== '' &&
    formData.email.trim() !== '' &&
    formData.message.trim() !== '' &&
    Object.values(errors).every(err => err === '');

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    if (isFormValid) {
      // Aquí simularíamos la llamada a una API (ej. fetch a tu backend)
      console.log('Datos listos para enviar:', formData);
      setIsSubmitted(true);
      
      // Limpiamos el formulario tras 3 segundos para permitir nuevos envíos
      setTimeout(() => {
        setFormData({ name: '', email: '', message: '' });
        setIsSubmitted(false);
      }, 3000);
    }
  };

  return (
    <div className="w-full max-w-lg mx-auto p-8 rounded-xl bg-green-900 border-4 border-green-500 shadow-[0_0_20px_rgba(34,197,94,0.3)]">
      <h2 className="text-3xl font-black text-green-400 uppercase tracking-widest mb-6 drop-shadow-md">
        Contacto <span className="text-purple-500">Incontenible</span>
      </h2>

      {isSubmitted ? (
        <div className="p-6 bg-purple-900 border-2 border-purple-500 rounded-lg text-center animate-pulse">
          <p className="text-xl font-bold text-white uppercase tracking-wide">
            ¡Mensaje aplastado y enviado!
          </p>
          <p className="text-purple-200 mt-2">Gracias por tu mensaje, Carlos lo revisará pronto.</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Campo: Nombre */}
          <div className="flex flex-col">
            <label htmlFor="name" className="text-green-300 font-bold mb-2 uppercase text-sm">
              Tu Nombre
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className={`p-3 bg-zinc-900 text-green-100 rounded-md border-2 outline-none transition-colors duration-200
                ${errors.name ? 'border-red-500' : 'border-green-700 focus:border-purple-500 focus:ring-1 focus:ring-purple-500'}`}
              placeholder="Bruce Banner"
            />
            {errors.name && <span className="text-red-400 text-sm mt-1 font-semibold">{errors.name}</span>}
          </div>

          {/* Campo: Email */}
          <div className="flex flex-col">
            <label htmlFor="email" className="text-green-300 font-bold mb-2 uppercase text-sm">
              Correo Electrónico
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={`p-3 bg-zinc-900 text-green-100 rounded-md border-2 outline-none transition-colors duration-200
                ${errors.email ? 'border-red-500' : 'border-green-700 focus:border-purple-500 focus:ring-1 focus:ring-purple-500'}`}
              placeholder="tu.email@dominio.com"
            />
            {errors.email && <span className="text-red-400 text-sm mt-1 font-semibold">{errors.email}</span>}
          </div>

          <div className="flex flex-col">
            <label htmlFor="message" className="text-green-300 font-bold mb-2 uppercase text-sm">
              Asunto
            </label>
            <textarea
              id="message"
              name="message"
              rows={4}
              value={formData.message}
              onChange={handleChange}
              className={`p-3 bg-zinc-900 text-green-100 rounded-md border-2 outline-none transition-colors duration-200 resize-none
                ${errors.message ? 'border-red-500' : 'border-green-700 focus:border-purple-500 focus:ring-1 focus:ring-purple-500'}`}
              placeholder="Escribe tu mensaje aquí..."
            />
            {errors.message && <span className="text-red-400 text-sm mt-1 font-semibold">{errors.message}</span>}
          </div>

          <button
            type="submit"
            disabled={!isFormValid}
            className={`w-full py-4 rounded-md font-black text-xl uppercase tracking-widest transition-all duration-300
              ${isFormValid 
                ? 'bg-purple-600 text-white hover:bg-purple-500 hover:scale-[1.02] active:scale-95 shadow-[0_0_15px_rgba(147,51,234,0.5)]' 
                : 'bg-zinc-700 text-zinc-500 cursor-not-allowed border-2 border-zinc-600'
              }`}
          >
            Enviar Mensaje
          </button>
        </form>
      )}
    </div>
  );
};