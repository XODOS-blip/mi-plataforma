'use client';
import Link from 'next/link';
import AuthForm from '@/components/AuthForm';
import { supabase } from '@/lib/supabase';

export default function Reset() {
  async function submit({ password }) {
    const { error } = await supabase.auth.updateUser({ password });
    if (error) throw error;
    return 'Contraseña cambiada.';
  }
  return (
    <AuthForm title="Nueva contraseña" fields={['password']} button="Guardar contraseña" onSubmit={submit}>
      <Link href="/dashboard">Ir a mi cuenta</Link>
    </AuthForm>
  );
}
