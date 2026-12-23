'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import AuthForm from '@/components/AuthForm';
import { supabase } from '@/lib/supabase';

export default function Login() {
  const router = useRouter();
  async function submit({ email, password }) {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw error;
    router.push('/dashboard');
  }
  return (
    <AuthForm title="Iniciar sesión" fields={['email', 'password']} button="Entrar" onSubmit={submit}>
      <Link href="/forgot-password">Olvidé mi contraseña</Link>
      <Link href="/register">Crear cuenta</Link>
    </AuthForm>
  );
}
