import { useState, type ChangeEvent, type FormEvent } from 'react';

interface FormData {
  username: string;
  email: string;
  password: string;
}

interface TouchedFields {
  username: boolean;
  email: boolean;
  password: boolean;
}

export default function RegisterForm() {
  const [formData, setFormData] = useState<FormData>({
    username: '',
    email: '',
    password: '',
  });

  const [touched, setTouched] = useState<TouchedFields>({
    username: false,
    email: false,
    password: false,
  });

  const [isSuccess, setIsSuccess] = useState(false);

  const usernameValid = formData.username.trim().length >= 3;
  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email);
  const passwordValid = formData.password.length >= 6;

  const formValid = usernameValid && emailValid && passwordValid;

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;

    setFormData((form) => ({
      ...form,
      [name]: value,
    }));
  };

  const handleBlur = (event: ChangeEvent<HTMLInputElement>) => {
    const { name } = event.target;

    setTouched((fields) => ({
      ...fields,
      [name]: true,
    }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!formValid) {
      return;
    }

    setIsSuccess(true);
  };

  if (isSuccess) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-950 p-4">
        <div className="w-full max-w-md rounded-lg border border-red-600 bg-zinc-900 p-8 text-center">
          <h2 className="mb-2 text-3xl font-bold text-white">
            ¡Registro exitoso!
          </h2>

          <p className="text-lg text-red-500">
            ¡Bienvenido,{' '}
            <span className="font-bold text-white">
              {formData.username.trim()}
            </span>
            !
          </p>

          <button
            type="button"
            onClick={() => setIsSuccess(false)}
            className="mt-6 rounded bg-red-600 px-6 py-2 font-semibold text-white hover:bg-red-700"
          >
            Volver
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-950 p-4">
      <div className="w-full max-w-md rounded-xl border border-zinc-800 bg-zinc-900 p-8">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold uppercase italic text-white">
            Únete al <span className="text-red-600">Equipo</span>
          </h1>

          <p className="mt-2 text-sm text-zinc-400">
            Crea tu cuenta para continuar con tu compra.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label
              htmlFor="username"
              className="mb-1 block text-sm text-zinc-300"
            >
              Nombre de Usuario
            </label>

            <input
              id="username"
              name="username"
              type="text"
              value={formData.username}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="Ej. canales04"
              className={`w-full rounded-md border bg-zinc-950 p-3 text-white outline-none ${
                !usernameValid && touched.username
                  ? 'border-red-500'
                  : 'border-zinc-700 focus:border-red-600'
              }`}
            />

            {!usernameValid && touched.username && (
              <p className="mt-1 text-xs text-red-500">
                Debe tener al menos 3 caracteres.
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="email"
              className="mb-1 block text-sm text-zinc-300"
            >
              Correo Electrónico
            </label>

            <input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="tucorreo@gmail.com"
              className={`w-full rounded-md border bg-zinc-950 p-3 text-white outline-none ${
                !emailValid && touched.email
                  ? 'border-red-500'
                  : 'border-zinc-700 focus:border-red-600'
              }`}
            />

            {!emailValid && touched.email && (
              <p className="mt-1 text-xs text-red-500">
                Ingresa un correo electrónico válido.
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="password"
              className="mb-1 block text-sm text-zinc-300"
            >
              Contraseña
            </label>

            <input
              id="password"
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="••••••••"
              className={`w-full rounded-md border bg-zinc-950 p-3 text-white outline-none ${
                !passwordValid && touched.password
                  ? 'border-red-500'
                  : 'border-zinc-700 focus:border-red-600'
              }`}
            />

            {!passwordValid && touched.password && (
              <p className="mt-1 text-xs text-red-500">
                Debe tener al menos 6 caracteres.
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={!formValid}
            className={`w-full rounded-md py-3 font-bold uppercase text-white ${
              formValid
                ? 'bg-red-600 hover:bg-red-700'
                : 'cursor-not-allowed bg-zinc-800 text-zinc-500'
            }`}
          >
            Registrar
          </button>
        </form>
      </div>
    </div>
  );
}