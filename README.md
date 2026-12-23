# Mi Plataforma
Registro, inicio de sesión, avatar y cambio de contraseña con Next.js y Supabase.

1. Crea un proyecto en Supabase y copia la URL y la clave pública (anon o publishable).
2. En Vercel, importa este repo y añade las variables de `.env.local.example`.
3. En Supabase > Authentication > URL Configuration, pon tu URL de Vercel como Site URL
   y añade `https://TU-APP.vercel.app/**` en Redirect URLs.

No hace falta ejecutar SQL: el avatar se guarda en los datos del usuario.
