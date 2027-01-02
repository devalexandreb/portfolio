import { useState, type FormEvent } from 'react';

// Endpoint do Formspree que recebe o POST do formulário e entrega
// a mensagem sem que o endereço de e-mail apareça na página.
const FORM_ENDPOINT = 'https://formspree.io/f/xnpvrpnb';

const EMPTY = { name: '', email: '', message: '', website: '' };
type Fields = typeof EMPTY;
type Errors = Partial<Record<'name' | 'email' | 'message', string>>;
type Note = { kind: 'ok' | 'err'; text: string } | null;

export default function ContactForm() {
  const [fields, setFields] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [note, setNote] = useState<Note>(null);
  const [sending, setSending] = useState(false);

  function setField(key: keyof Fields) {
    return (e: { target: { value: string } }) =>
      setFields((prev) => ({ ...prev, [key]: e.target.value }));
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const name = fields.name.trim();
    const email = fields.email.trim();
    const message = fields.message.trim();

    const errs: Errors = {};
    if (!name) errs.name = 'Conta seu nome pra ele saber quem escreveu.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errs.email = 'Confere o e-mail, parece incompleto.';
    if (!message) errs.message = 'Escreve a mensagem antes de enviar.';
    setErrors(errs);
    if (Object.keys(errs).length) {
      setNote(null);
      return;
    }

    // Robô que preencheu o honeypot: finge sucesso e não envia nada.
    if (fields.website) {
      setFields(EMPTY);
      setNote({ kind: 'ok', text: 'Mensagem enviada!' });
      return;
    }

    setSending(true);
    setNote(null);
    const body = new FormData();
    body.append('name', name);
    body.append('email', email);
    body.append('message', message);
    body.append('website', fields.website);
    body.append('_gotcha', fields.website);
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        body,
        headers: { Accept: 'application/json' },
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setFields(EMPTY);
      setNote({ kind: 'ok', text: 'Mensagem enviada! Obrigado pelo contato.' });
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
        <input
          id="f-nome" name="name" type="text" autoComplete="name"
          placeholder="Como posso te chamar?" value={fields.name}
          onChange={setField('name')} aria-invalid={errors.name ? true : undefined}
        />
        {errors.name && <p className="field-error" role="alert">{errors.name}</p>}
      </div>
      <div className="field">
        <label htmlFor="f-email">Seu e-mail</label>
        <input
          id="f-email" name="email" type="email" autoComplete="email"
          placeholder="voce@empresa.com" value={fields.email}
          onChange={setField('email')} aria-invalid={errors.email ? true : undefined}
        />
        {errors.email && <p className="field-error" role="alert">{errors.email}</p>}
      </div>
      <div className="field">
        <label htmlFor="f-msg">Mensagem</label>
        <textarea
          id="f-msg" name="message" rows={5}
          placeholder="Conta um pouco sobre o projeto ou a oportunidade…"
          value={fields.message} onChange={setField('message')}
          aria-invalid={errors.message ? true : undefined}
        />
        {errors.message && <p className="field-error" role="alert">{errors.message}</p>}
      </div>
      {/* Honeypot anti-spam: invisível para pessoas */}
      <input
        className="honeypot" id="f-website" type="text" name="website"
        tabIndex={-1} autoComplete="off" aria-hidden="true"
        value={fields.website} onChange={setField('website')}
      />
      <button className="btn primary send" type="submit" disabled={sending}>
        {sending ? 'Enviando…' : 'Enviar mensagem ↗'}
      </button>
      {note && (
        <p className={`form-note ${note.kind}`} role="status" aria-live="polite">{note.text}</p>
      )}
    </form>
  );
}
