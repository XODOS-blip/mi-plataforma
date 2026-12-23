'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';

export default function Dashboard() {
  const router = useRouter();
  const [user, setUser] = useState(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) setUser(data.session.user);
      else router.replace('/login');
    });
  }, [router]);

  if (!user) return <p>Cargando…</p>;
  const seed = user.user_metadata?.avatar_seed || user.id;

  async function newAvatar() {
    const { data, error } = await supabase.auth.updateUser({
      data: { avatar_seed: crypto.randomUUID() },
    });
    if (!error) setUser(data.user);
  }

  async function logout() {
    await supabase.auth.signOut();
    router.push('/login');
  }

  return (
    <div className="card">
      <img src={`https://api.dicebear.com/9.x/bottts/svg?seed=${seed}`} alt="Tu avatar" />
      <p>{user.email}</p>
      <button onClick={newAvatar}>Cambiar avatar</button>
      <Link href="/reset-password">Cambiar contraseña</Link>
      <button onClick={logout}>Cerrar sesión</button>
    </div>
  );
}
