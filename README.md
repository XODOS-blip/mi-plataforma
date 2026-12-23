# XODOS Mi Plataforma + Game Store
Next.js 15 static export para GitHub Pages, autenticación Supabase y catálogo de juegos.

## Configuración
1. En Supabase > SQL Editor ejecuta `supabase/schema.sql`.
2. En Supabase > Authentication > Users abre tu usuario y asigna en **App Metadata** `{"role":"admin"}`. No uses User Metadata: el usuario puede modificarlo.
3. En GitHub > Settings > Secrets and variables > Actions configura `NEXT_PUBLIC_SUPABASE_URL` y `NEXT_PUBLIC_SUPABASE_ANON_KEY` con la clave pública anon/publishable. Nunca publiques `service_role`.
4. Mantén GitHub Pages desplegando `out/` con el workflow incluido.
5. En Supabase > Authentication > URL Configuration añade el dominio publicado y sus rutas de redirección.
6. El administrador entra en `/mi-plataforma/admin/`; los usuarios en `/mi-plataforma/store/`.

## Límites técnicos
La tienda registra la solicitud de descarga, pero una web estática no puede confirmar el fin de una descarga ni instalar CIA directamente. FBI debe realizar su propio flujo de red/QR y el usuario confirma la instalación. Para una tienda nativa 3DS hace falta un cliente homebrew separado. Publica solo homebrew, software autorizado o contenido que tengas derecho a distribuir.
