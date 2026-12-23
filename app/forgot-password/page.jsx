'use client';
import AuthForm from '@/components/AuthForm';
import { supabase } from '@/lib/supabase';

export default function Forgot() {
  async function submit({ email }) {
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${location.origin}/reset-password`,
    });
    if (error) throw error;
    return 'Si el correo existe, te llegará un enlace.';
  }
  return <AuthForm title="Recuperar contraseña" fields={['email']} button="Enviar enlace" onSubmit={submit} />;
}
