import Link from 'next/link';

export default function Home() {
  return (
    <div className="card">
      <h1>Mi Plataforma</h1>
      <Link href="/login">Iniciar sesión</Link>
      <Link href="/register">Crear cuenta</Link>
    </div>
  );
}
