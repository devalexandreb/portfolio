import { useState, type FormEvent } from 'react';

// Endpoint do Formspree que recebe o POST do formulário e entrega
// a mensagem sem que o endereço de e-mail apareça na página.
const FORM_ENDPOINT = 'https://formspree.io/f/xnpvrpnb';

type Note = { kind: 'ok' | 'err' | ''; text: string };

export default function ContactForm() {
  const [errors, setErrors] = useState({ name: '', email: '', message: '' });
  const [note, setNote] = useState<Note>({ kind: '', text: '' });
  const [sending, setSending] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get('name') ?? '').trim();
    const email = String(data.get('email') ?? '').trim();
    const message = String(data.get('message') ?? '').trim();
    const honeypot = String(data.get('website') ?? '');

    const next = {
      name: name ? '' : 'Conta seu nome pra ele saber quem escreveu.',
      email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? '' : 'Confere o e-mail, parece incompleto.',
      message: message ? '' : 'Escreve a mensagem antes de enviar.',
    };
    setErrors(next);
    if (next.name || next.email || next.message) return;

    // Robô que preencheu o honeypot: finge sucesso e não envia nada.
    if (honeypot) {
      form.reset();
      setNote({ kind: 'ok', text: 'Mensagem enviada!' });
      return;
    }

    setSending(true);
    setNote({ kind: '', text: '' });
    const body = new FormData();
    body.append('name', name);
    body.append('email', email);
    body.append('message', message);
    body.append('website', honeypot);
    body.append('_gotcha', honeypot);
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        body,
        headers: { Accept: 'application/json' },
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      form.reset();
      setNote({ kind: 'ok', text: 'Mensagem enviada!' });
    } catch {
      setNote({ kind: 'err', text: 'Não consegui enviar agora. Confere os campos e tenta de novo em instantes.' });
    } finally {
      setSending(false);
    }
  }

  return (
    <form className="contact-form" noValidate onSubmit={onSubmit}>
      <div className="field">
        <label htmlFor="f-nome">Seu nome</label>
        <input id="f-nome" name="name" type="text" autoComplete="name" placeholder="Como posso te chamar?" />
        {errors.name && <p className="field-error" role="alert">{errors.name}</p>}
      </div>
      <div className="field">
        <label htmlFor="f-email">Seu e-mail</label>
        <input id="f-email" name="email" type="email" autoComplete="email" placeholder="voce@empresa.com" />
        {errors.email && <p className="field-error" role="alert">{errors.email}</p>}
      </div>
      <div className="field">
        <label htmlFor="f-msg">Mensagem</label>
        <textarea id="f-msg" name="message" placeholder="Conta um pouco sobre o projeto ou a oportunidade…" />
        {errors.message && <p className="field-error" role="alert">{errors.message}</p>}
      </div>
      {/* Honeypot anti-spam: invisível para pessoas */}
      <input className="honeypot" type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <button className="btn primary btn-send" type="submit" disabled={sending}>
        {sending ? 'Enviando…' : 'Enviar mensagem'}
      </button>
      {note.text && (
        <p className={`form-note ${note.kind}`} role="status" aria-live="polite">{note.text}</p>
      )}
    </form>
  );
}
