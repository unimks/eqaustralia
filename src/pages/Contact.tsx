import { useState, type FormEvent } from 'react';
import { useT } from '../i18n';
import { PageHero, CtaBand } from '../components/Parts';
import { facts } from '../data/facts';

// 상담·견적 문의 — 메일 앱을 열지 않고 페이지에서 바로 info@eqaustralia.com.au 로 보냄(FormSubmit).
// 처음 한 번 FormSubmit 이 info@ 로 보내는 'Activate Form' 메일의 링크를 눌러야 수신이 시작된다.
const ENDPOINT = `https://formsubmit.co/ajax/${facts.email.value}`;

export function Contact() {
  const { t } = useT();
  const c = t.contact;
  const f = c.f;
  const [err, setErr] = useState('');
  const [state, setState] = useState<'idle' | 'sending' | 'done'>('idle');
  const fields: [string, string, boolean][] = [['org', f.org, true], ['name', f.name, true], ['email', f.email, true], ['msg', f.msg, false]];

  const on = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (state === 'sending') return;
    const form = e.currentTarget;
    const fd = new FormData(form);
    if (String(fd.get('_honey') ?? '')) return;
    const get = (k: string) => String(fd.get(k) ?? '').trim();
    const miss = fields.filter(([k, , req]) => req && !get(k));
    if (miss.length) { setErr(miss.map(([, l]) => l).join(', ') + f.need); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(get('email'))) { setErr(f.badEmail); return; }
    if (!fd.get('agree')) { setErr(f.needAgree); return; }
    setErr('');
    setState('sending');
    const data: Record<string, string> = {
      [f.org]: get('org'), [f.name]: get('name'), [f.role]: get('role') || '-', [f.email]: get('email'), [f.phone]: get('phone') || '-',
      [f.type]: fd.getAll('type').join(', ') || '-', [f.level]: fd.getAll('level').join(', ') || '-',
      [f.size]: get('size') || '-', [f.when]: get('when') || '-', [f.length]: get('length') || '-', [f.msg]: get('msg') || '-',
      _subject: `[EQA 상담·견적 문의] ${get('org')} ${get('name')}`, _replyto: get('email'), _template: 'table', _captcha: 'false',
    };
    try {
      const r = await fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) });
      const j = (await r.json().catch(() => ({}))) as { success?: string | boolean };
      if (!r.ok || String(j.success) !== 'true') throw new Error('send');
      form.reset();
      setState('done');
    } catch {
      setState('idle');
      setErr(f.fail);
    }
  };

  return (
    <>
      <PageHero {...c.hero} />
      <section className="sec sec--tight">
        <div className="wrap cgrid">
          {state === 'done' ? (
            <div className="form form--done" role="status">
              <h2>{f.done}</h2><p className="lead">{f.doneD}</p>
              <button type="button" className="btn btn--line" onClick={() => setState('idle')}>{f.again}</button>
            </div>
          ) : (
            <form className="form" onSubmit={on} noValidate>
              <div className="form__row">
                <label className="fld"><span>{f.org} *</span><input name="org" autoComplete="organization" /></label>
                <label className="fld"><span>{f.name} *</span><input name="name" autoComplete="name" /></label>
              </div>
              <div className="form__row">
                <label className="fld"><span>{f.role}</span><input name="role" autoComplete="organization-title" /></label>
                <label className="fld"><span>{f.phone}</span><input name="phone" type="tel" autoComplete="tel" /></label>
              </div>
              <label className="fld"><span>{f.email} *</span><input name="email" type="email" autoComplete="email" /></label>
              <fieldset className="fld"><legend>{f.type}</legend><div className="opts">{f.types.map((x) => <label key={x}><input type="checkbox" name="type" value={x} /><span>{x}</span></label>)}</div></fieldset>
              <fieldset className="fld"><legend>{f.level}</legend><div className="opts">{f.levels.map((x) => <label key={x}><input type="checkbox" name="level" value={x} /><span>{x}</span></label>)}</div></fieldset>
              <div className="form__row form__row--3">
                <label className="fld"><span>{f.size}</span><input name="size" placeholder={f.ph.size} /></label>
                <label className="fld"><span>{f.when}</span><input name="when" placeholder={f.ph.when} /></label>
                <label className="fld"><span>{f.length}</span><input name="length" placeholder={f.ph.length} /></label>
              </div>
              <label className="fld"><span>{f.msg}</span><textarea name="msg" rows={6} placeholder={f.msgPh} /></label>
              <input type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hp" />
              <label className="agree"><input type="checkbox" name="agree" /><span>{f.agree}</span></label>
              {err && <p className="form__err" role="alert">{err}</p>}
              <button className="btn btn--y btn--lg" type="submit" disabled={state === 'sending'}>{state === 'sending' ? f.sending : f.send}</button>
            </form>
          )}
          <aside className="cside">
            <h2>{c.side.h}</h2>
            <dl>
              <div><dt>{c.side.email}</dt><dd><a href={`mailto:${facts.email.value}`}>{facts.email.value}</a></dd></div>
              <div><dt>{c.side.phone}</dt><dd><a href={`tel:${facts.phone.value.replace(/\s/g, '')}`}>{facts.phone.value}</a></dd></div>
            </dl>
            <p>{c.side.hours}</p>
            <img src="/logo/eqa.png" alt="" width="120" height="74" />
          </aside>
        </div>
      </section>
      <CtaBand page="contact" />
    </>
  );
}
