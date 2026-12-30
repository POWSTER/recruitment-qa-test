export type FieldType = 'text' | 'email' | 'file' | 'checkbox' | 'radio' | 'textarea';

export interface Option {
  label: string;
  value: string;
}

export interface Field {
  id: string;
  label: string;
  type: FieldType;
  required: boolean;
  name: string;
  accept?: string;
  inputMode?: 'email';
  autoComplete?: string;
  options?: Option[];
  fullWidth?: boolean;
}

export const detailsFields: Field[] = [
  {
    id: 'firstName',
    label: 'First name',
    type: 'text',
    required: true,
    name: 'q4_firstName',
  },
  {
    id: 'lastName',
    label: 'Last name',
    type: 'text',
    required: true,
    name: 'q5_lastName',
  },
  {
    id: 'email',
    label: 'E-mail',
    type: 'text',
    inputMode: 'email',
    autoComplete: 'email',
    required: true,
    name: 'q6_email',
  },
  { id: 'residence', label: 'Place of residence', type: 'text', required: true, name: 'q20_residence' },
  {
    id: 'date',
    label: 'Which evening do you prefer?',
    type: 'radio',
    required: true,
    name: 'q21_preferredDate',
    options: [
      { label: 'Monday 24 November 2025', value: '2025-11-24' },
      { label: 'Tuesday 25 November 2025', value: '2025-11-25' },
    ],
  },
  {
    id: 'fileUpload',
    label: 'Do you have proof that you are a true fan? Add an attachment here (optional!)',
    type: 'file',
    required: false,
    name: 'q7_uploadimage[]',
    accept: 'image/gif, image/jpeg, image/png',
  },
  {
    id: 'reason',
    label: 'I want to be there because…',
    type: 'textarea',
    required: true,
    name: 'q22_motivation',
    fullWidth: true,
  },
];

export const agreementFields: Field[] = [
  {
    id: 'tickbox_1',
    label: 'I agree to the terms and conditions and privacy policy.',
    type: 'checkbox',
    required: true,
    name: 'q10_iAccepts[]',
  },
  {
    id: 'tickbox_2',
    label: 'I understand that participation in the event is only permitted for people aged 18 and over.',
    type: 'checkbox',
    required: true,
    name: 'q24_ageConfirmation[]',
  },
  {
    id: 'tickbox_3',
    label: 'I consent to my image being used for marketing purposes.',
    type: 'checkbox',
    required: false,
    name: 'q31_iConsent[]',
  },
];

export const CHECKBOX_VALUES: Record<string, string> = {
  tickbox_1: 'I agree to the terms and conditions and privacy policy.',
  tickbox_2: 'I understand that participation in the event is only permitted for people aged 18 and over.',
  tickbox_3: 'I consent to my image being used for marketing purposes.',
};
