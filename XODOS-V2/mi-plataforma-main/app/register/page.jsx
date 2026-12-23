'use client';
import Link from 'next/link';
import AuthForm from '@/components/AuthForm';
import { supabase } from '@/lib/supabase';

export default function Register() {
  async function submit({ email, password }) {
    const { error } = await supabase.auth.signUp({
      email, password, options: { emailRedirectTo: `${location.origin}/dashboard` },
    });
    if (error) throw error;
    return 'Revisa tu correo para confirmar la cuenta.';
  }
  return (
    <AuthForm title="Crear cuenta" fields={['email', 'password']} button="Crear cuenta" onSubmit={submit}>
      <Link href="/login">Ya tengo cuenta</Link>
    </AuthForm>
  );
}
