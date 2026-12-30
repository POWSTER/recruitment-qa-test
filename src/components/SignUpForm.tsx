'use client';

import { useEffect, useRef, useState, type FormEvent, type ChangeEvent } from 'react';
import Link from 'next/link';
import {
  detailsFields,
  agreementFields,
  CHECKBOX_VALUES,
  type Field,
} from '@/lib/fields';
import {
  SUBMIT_URL,
  MESSAGES,
  checkEmailDomain,
  isValidEmail,
  parseJotformResponse,
  sanitizeName,
  validateFileSize,
} from '@/lib/submit';
import { restoreDraft, saveDraft } from '@/lib/draft';
import { copy } from '@/lib/copy';
import AssetImage from './AssetImage';
import styles from './SignUpForm.module.scss';

const SUBMITTED_KEY = 'secret-house-form-submitted';

const JOTFORM_SCRIPTS = [
  'https://cdn02.jotfor.ms/static/prototype.forms.js?v=3.3.58368',
  'https://cdn03.jotfor.ms/static/jotform.forms.js?v=3.3.58368',
];

interface JotFormGlobal {
  url?: string;
  uploadServerURL?: string;
  initCaptcha: (id: string) => void;
  reloadCaptcha: (id: string) => void;
}
declare global {
  interface Window {
    JotForm?: JotFormGlobal;
  }
}

function loadScript(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const el = document.createElement('script');
    el.src = src;
    el.async = false;
    el.onload = () => resolve();
    el.onerror = () => reject(new Error(`Failed to load ${src}`));
    document.head.appendChild(el);
  });
}

function ChevronIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" height="18">
      <path d="M8.6 3.6 17 12l-8.4 8.4-1.4-1.4L14.2 12 7.2 5z" />
    </svg>
  );
}

function ShareIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" width="24" height="24">
      <path d="M12 3 7 8l1.4 1.4L11 6.8V16h2V6.8l2.6 2.6L17 8zM5 18v3h14v-3h-2v1H7v-1z" />
    </svg>
  );
}

export default function SignUpForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [closed, setClosed] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const [captchaReady, setCaptchaReady] = useState(false);

  useEffect(() => {
    try {
      if (localStorage.getItem(SUBMITTED_KEY) === 'true') setSubmitted(true);
    } catch {
    }
  }, []);

  useEffect(() => {
    if (submitted || closed || !formRef.current) return;
    restoreDraft(formRef.current);
  }, [submitted, closed]);

  useEffect(() => {
    if (submitted || closed) return;
    let cancelled = false;
    (async () => {
      try {
        for (const src of JOTFORM_SCRIPTS) await loadScript(src);
        if (cancelled || !window.JotForm) return;
        window.JotForm.url = 'https://www.jotform.com/';
        window.JotForm.uploadServerURL = 'https://upload.jotform.com/upload';
        window.JotForm.initCaptcha('jotCaptcha');
        setCaptchaReady(true);
      } catch {
        if (!cancelled) setError(MESSAGES.captcha);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [submitted, closed]);

  function onSuccess() {
    setSubmitted(true);
    try {
      localStorage.setItem(SUBMITTED_KEY, 'true');
    } catch {
    }
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submitting) return;
    setError(null);

    const form = formRef.current;
    if (!form) return;

    const payload = new FormData(form);
    const email = String(payload.get('q6_email') ?? '');
    if (!isValidEmail(email)) {
      setError(MESSAGES.invalidEmail);
      return;
    }

    if (!validateFileSize(fileRef.current?.files?.[0])) {
      setError(MESSAGES.fileUpload);
      return;
    }

    await checkEmailDomain(email);
    setSubmitting(true);

    payload.set('q4_firstName', sanitizeName(String(payload.get('q4_firstName') ?? '')));
    payload.set('q5_lastName', sanitizeName(String(payload.get('q5_lastName') ?? '')));

    const response = await fetch(SUBMIT_URL, { method: 'POST', body: payload });
    const text = await response.text();
    const result = parseJotformResponse(text);

    if (result.kind === 'success') {
      onSuccess();
    } else if (result.kind === 'closed') {
      setClosed(true);
    } else {
      setError(result.message);
    }
    setSubmitting(false);
  }

  function renderField(field: Field) {
    if (field.type === 'checkbox') {
      const label =
        field.id === 'tickbox_1' ? (
          <span>
            I agree to the <Link href="/terms">terms and conditions and privacy policy.</Link>
          </span>
        ) : (
          field.label
        );
      return (
        <div className={styles.checkbox} key={field.id}>
          <input
            type="checkbox"
            id={field.id}
            name={field.name}
            value={CHECKBOX_VALUES[field.id]}
            required={field.required}
            disabled={submitting}
          />
          <label htmlFor={field.id}>{label}</label>
        </div>
      );
    }

    if (field.type === 'radio') {
      return (
        <fieldset className={styles.radioInput} key={field.id} disabled={submitting}>
          <legend className={styles.radioLabel}>{field.label}</legend>
          {field.options?.map((option) => (
            <div className={styles.radioOption} key={option.value}>
              <input
                type="radio"
                id={`${field.id}-${option.value}`}
                name={field.name}
                value={option.value}
                required={field.required}
              />
              <label htmlFor={`${field.id}-${option.value}`}>{option.label}</label>
            </div>
          ))}
        </fieldset>
      );
    }

    if (field.type === 'file') {
      const setFile = (file: File | undefined) => {
        setFileName(file?.name ?? null);
        setError(null);
      };
      return (
        <div className={styles.fileInput} key={field.id}>
          <input
            ref={fileRef}
            type="file"
            id={field.id}
            name={field.name}
            accept={field.accept}
            required={field.required}
            disabled={submitting}
            onChange={(ev: ChangeEvent<HTMLInputElement>) => setFile(ev.target.files?.[0])}
          />
          <label
            htmlFor={field.id}
            className={`${styles.fileLabel} ${dragOver ? styles.dragOver : ''}`}
            onDragEnter={(ev) => {
              ev.preventDefault();
              setDragOver(true);
            }}
            onDragOver={(ev) => {
              ev.preventDefault();
              setDragOver(true);
            }}
            onDragLeave={(ev) => {
              ev.preventDefault();
              setDragOver(false);
            }}
            onDrop={(ev) => {
              ev.preventDefault();
              setDragOver(false);
              if (ev.dataTransfer.files.length > 0 && fileRef.current) {
                fileRef.current.files = ev.dataTransfer.files;
                setFile(ev.dataTransfer.files[0]);
              }
            }}
          >
            <span>{field.label}</span>
            <div>
              {fileName} <ShareIcon />
            </div>
          </label>
        </div>
      );
    }

    if (field.type === 'textarea') {
      return (
        <textarea
          key={field.id}
          className={field.fullWidth ? styles.fullWidth : undefined}
          id={field.id}
          name={field.name}
          placeholder={field.label}
          aria-label={field.label}
          required={field.required}
          disabled={submitting}
        />
      );
    }

    return (
      <input
        key={field.id}
        className={field.fullWidth ? styles.fullWidth : undefined}
        type={field.type}
        inputMode={field.inputMode}
        autoComplete={field.autoComplete}
        id={field.id}
        name={field.name}
        placeholder={field.label}
        aria-label={field.label}
        required={field.required}
        disabled={submitting}
      />
    );
  }

  if (closed) {
    return (
      <section className={styles.wrapper} id="sign-up">
        <div className={styles.container}>
          <div className={styles.confirmation}>
            <h2 className={styles.title}>{copy.closedTitle}</h2>
          </div>
        </div>
      </section>
    );
  }

  if (submitted) {
    return (
      <section className={styles.wrapper} id="sign-up">
        <div className={styles.container}>
          <div className={styles.confirmation}>
            <h2 className={styles.title}>{copy.submittedTitle}</h2>
            <p className={styles.description}>{copy.submittedDescription}</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className={styles.wrapper} id="sign-up">
      <div className={styles.container}>
        <form
          className={styles.form}
          ref={formRef}
          onSubmit={onSubmit}
          onInput={() => formRef.current && saveDraft(formRef.current)}
        >
          <input type="hidden" name="q31_iConsent[]" value={CHECKBOX_VALUES.tickbox_3} />
          <div className={styles.detailsSection}>
            <div className={`${styles.detailsContent} ${styles.divider}`}>
              <h2 className={styles.title}>{copy.formTitle}</h2>
              <p className={styles.description}>{copy.formDescription}</p>
              <div className={styles.inputs}>{detailsFields.map(renderField)}</div>
            </div>
            <div className={styles.imageContainer}>
              <AssetImage src="/assets/form/radio-tower.webp" alt="" className={styles.radioTower} />
            </div>
          </div>

          <div className={styles.agreementSection}>
            {agreementFields.map(renderField)}

            <div className={styles.captcha} id="jotCaptcha">
              <span>{copy.captchaCta}</span>
              <div className={styles.captchaRow}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img id="jotCaptcha_captcha" alt="Captcha" width={150} height={41} />
                <button
                  type="button"
                  className={styles.reload}
                  onClick={() => window.JotForm?.reloadCaptcha('jotCaptcha')}
                  disabled={!captchaReady}
                  aria-label={copy.captchaReload}
                >
                  ↻
                </button>
              </div>
              <input
                id="captcha"
                name="captcha"
                required
                disabled={submitting}
                placeholder={copy.captchaPlaceholder}
                aria-label={copy.captchaPlaceholder}
              />
              <input type="hidden" id="jotCaptcha_captcha_id" name="captcha_id" />
            </div>
          </div>

          <button type="submit" className={styles.submit} disabled={submitting}>
            {copy.formButton}
            <ChevronIcon />
          </button>
          <span role="alert" className={`${styles.error} ${error ? styles.show : ''}`}>
            {error ?? ''}
          </span>
        </form>
      </div>
    </section>
  );
}
