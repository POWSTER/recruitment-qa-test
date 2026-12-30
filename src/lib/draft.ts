const DRAFT_KEY = 'secret-house-form-draft';

const DRAFT_FIELDS = ['q4_firstName', 'q5_lastName', 'q6_email', 'q20_residence', 'q22_motivation'];

export function saveDraft(form: HTMLFormElement): void {
  try {
    const data = new FormData(form);
    const draft: Record<string, string> = {};
    for (const name of DRAFT_FIELDS) draft[name] = String(data.get(name) ?? '');
    localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
  } catch {
  }
}

export function restoreDraft(form: HTMLFormElement): void {
  try {
    const raw = localStorage.getItem(DRAFT_KEY);
    if (!raw) return;
    const draft = JSON.parse(raw) as Record<string, string>;
    for (const name of DRAFT_FIELDS) {
      const el = form.elements.namedItem(name);
      if (el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement) el.value = draft[name] ?? '';
    }
  } catch {
  }
}
