'use client';
import { useState } from 'react';

export default function AuthForm({ title, fields, button, onSubmit, children }) {
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);

  async function send(e) {
    e.preventDefault();
    const form = e.currentTarget;
    setBusy(true);
    setMsg('');
    try {
      setMsg((await onSubmit(Object.fromEntries(new FormData(form)))) || '');
    } catch (err) {
      setMsg(err.message);
    }
    setBusy(false);
  }

  return (
    <form onSubmit={send}>
      <h1>{title}</h1>
      {fields.includes('email') && (
        <label>Correo<input name="email" type="email" autoComplete="email" required /></label>
      )}
      {fields.includes('password') && (
        <label>Contraseña<input name="password" type="password" minLength={8} required /></label>
      )}
      <button disabled={busy}>{busy ? 'Espera…' : button}</button>
      {msg && <p role="status">{msg}</p>}
      {children}
    </form>
  );
}
