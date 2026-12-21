/* ==========================================================================
   Configuración de conexión a Supabase (PostgreSQL en la nube)
   Funciona tanto en XAMPP (local) como en Vercel (producción).

   Para activar el guardado real en tu base de datos PostgreSQL:
   1. Ejecuta el archivo supabase/schema.sql en tu proyecto de Supabase.
   2. Reemplaza las dos cadenas vacías con tu Project URL y tu anon public key
      (Settings -> API en el panel de Supabase).
   Mientras estén vacías, el formulario funciona en modo respaldo local + WhatsApp.
   ========================================================================== */
window.URUBO_SUPABASE = {
  url: "https://mxhtbtikbbqdifqktyeb.supabase.co",
  anonKey: "sb_publishable_SWS-s9X8HJzywDkDIiOhyg_WznqNemo",
  table: "consultas"
};
