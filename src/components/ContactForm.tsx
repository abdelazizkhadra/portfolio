'use client';
import { useState } from 'react';
import { profile } from '@/content/profile';
import { ui, type Locale } from '@/lib/i18n';

type Field = 'name' | 'email' | 'message';
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function ContactForm({ locale }: { locale: Locale }) {
  const f = ui.form;
  const [values, setValues] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'failed' | 'mail'>('idle');

  const validate = (v = values) => {
    const e: Partial<Record<Field, string>> = {};
    if (!v.name.trim()) e.name = f.errName[locale];
    if (!EMAIL.test(v.email.trim())) e.email = f.errEmail[locale];
    if (v.message.trim().length < 10) e.message = f.errMessage[locale];
    return e;
  };

  const onSubmit = async (ev: React.FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) {
      (ev.currentTarget.querySelector(`[name="${Object.keys(e)[0]}"]`) as HTMLElement | null)?.focus();
      return;
    }
    if (!profile.formspreeId) {
      const subject = encodeURIComponent(`${locale === 'ar' ? 'رسالة من' : 'Message from'} ${values.name}`);
      const body = encodeURIComponent(`${values.message}\n\n${values.name} · ${values.email}`);
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      setState('mail');
      return;
    }
    setState('sending');
    try {
      const res = await fetch(`https://formspree.io/f/${profile.formspreeId}`, {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      if (!res.ok) throw new Error(String(res.status));
      setState('sent');
      setValues({ name: '', email: '', message: '' });
    } catch {
      setState('failed');
    }
  };

  const input = (name: Field, label: string, type = 'text', multiline = false) => {
    const err = errors[name];
    const cls = `mt-2 w-full rounded-sm border bg-surface px-4 py-3 text-ink placeholder:text-muted focus:border-accent focus:outline-none focus-visible:outline-2 focus-visible:outline-focus ${err ? 'border-danger' : 'border-control'}`;
    const common = {
      id: `f-${name}`,
      name,
      value: values[name],
      'aria-invalid': !!err,
      'aria-describedby': err ? `f-${name}-err` : undefined,
      onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const v = { ...values, [name]: e.target.value };
        setValues(v);
        if (err) setErrors((x) => ({ ...x, [name]: validate(v)[name] }));
      },
    };
    return (
      <div>
        <label htmlFor={`f-${name}`} className="text-sm font-medium">{label}</label>
        {multiline ? <textarea {...common} rows={5} className={cls} /> : <input {...common} type={type} autoComplete={name === 'email' ? 'email' : 'name'} dir={name === 'email' ? 'ltr' : undefined} className={cls} />}
        {err && <p id={`f-${name}-err`} className="mt-1.5 text-sm text-danger">{err}</p>}
      </div>
    );
  };

  return (
    <form onSubmit={onSubmit} noValidate className="card flex flex-col gap-5 p-6 md:p-8">
      {input('name', f.name[locale])}
      {input('email', f.email[locale], 'email')}
      {input('message', f.message[locale], 'text', true)}
      <button type="submit" className="btn-primary self-start" disabled={state === 'sending'} aria-busy={state === 'sending'}>
        {state === 'sending' ? f.sending[locale] : f.send[locale]}
      </button>
      <p role="status" aria-live="polite" className={`text-sm ${state === 'failed' ? 'text-danger' : 'text-done'}`}>
        {state === 'sent' && f.sent[locale]}
        {state === 'failed' && f.failed[locale]}
        {state === 'mail' && <span className="text-muted">{f.mailFallback[locale]}</span>}
      </p>
    </form>
  );
}
