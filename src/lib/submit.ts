import { copy } from './copy';

export const SUBMIT_URL =
  process.env.NEXT_PUBLIC_JOTFORM_SUBMIT_URL ??
  'https://eu-submit.jotform.com/submit/250513789121051';

export const MAX_FILE_SIZE_BYTES = 10_000_000;

const EMAIL_RE = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/;

export function isValidEmail(value: string): boolean {
  return EMAIL_RE.test(value.trim());
}

export function sanitizeName(value: string): string {
  return value
    .replace(/[^A-Za-z\- ]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function validateFileSize(file: File | undefined): boolean {
  if (!file) return true;
  return file.size <= MAX_FILE_SIZE_BYTES;
}

export async function checkEmailDomain(email: string): Promise<boolean> {
  await new Promise((resolve) => setTimeout(resolve, 400));
  return email.includes('@');
}

export const MESSAGES = {
  captcha: copy.errors.captcha,
  alreadySubmitted: copy.errors.alreadySubmitted,
  invalidEmail: copy.errors.invalidEmail,
  fileUpload: copy.errors.fileUpload,
  submission: copy.errors.submission,
  unknown: copy.errors.unknown,
} as const;

export type ParsedResponse =
  | { kind: 'success' }
  | { kind: 'closed' }
  | { kind: 'error'; message: string };

export function parseJotformResponse(text: string): ParsedResponse {
  if (text.includes('submission-completed')) return { kind: 'success' };
  if (text.includes('submission-pending-captcha')) return { kind: 'error', message: MESSAGES.captcha };
  if (text.includes('Only one entry is allowed')) return { kind: 'error', message: MESSAGES.alreadySubmitted };
  if (text.includes('can only contain a valid email address')) return { kind: 'error', message: MESSAGES.invalidEmail };
  if (text.includes('Form Disabled')) return { kind: 'closed' };
  if (text.includes('Upload Error')) return { kind: 'error', message: MESSAGES.fileUpload };
  if (text.includes('submission-error')) return { kind: 'error', message: MESSAGES.submission };
  return { kind: 'error', message: MESSAGES.unknown };
}
