import type { MemberRegistrationCopy } from '../i18n/translations';
import type {
  MemberRegistrationAddress,
  MemberRegistrationGender,
  MemberRegistrationInput,
} from '../services/memberRegistrationApiService';

export interface MemberRegistrationAddressValues {
  street: string;
  number: string;
  complement: string;
  district: string;
  city: string;
  state: string;
  zipCode: string;
}

export interface MemberRegistrationFormValues {
  fullName: string;
  phone: string;
  email: string;
  dni: string;
  /** HTML date input value (YYYY-MM-DD). */
  birthdate: string;
  /** HTML date input value (YYYY-MM-DD). Required at registration. */
  conversionDate: string;
  gender: '' | MemberRegistrationGender;
  lgpdConsentAccepted: boolean;
  address: MemberRegistrationAddressValues;
}

export type MemberRegistrationField =
  | 'fullName'
  | 'phone'
  | 'email'
  | 'birthdate'
  | 'conversionDate'
  | 'lgpdConsentAccepted'
  | 'photo';

export type MemberRegistrationErrors = Partial<
  Record<MemberRegistrationField, string>
>;

export function createEmptyMemberRegistrationForm(): MemberRegistrationFormValues {
  return {
    fullName: '',
    phone: '',
    email: '',
    dni: '',
    birthdate: '',
    conversionDate: '',
    gender: '',
    lgpdConsentAccepted: false,
    address: {
      street: '',
      number: '',
      complement: '',
      district: '',
      city: '',
      state: '',
      zipCode: '',
    },
  };
}

export function isBrazilCountry(country?: string): boolean {
  return (country ?? '').trim().toUpperCase() === 'BR';
}

const CPF_MASK = '###.###.###-##';

/** Keeps digits and applies the CPF mask while the member types. */
export function formatCpfInput(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, CPF_MASK.length);
  let result = '';
  let digitIndex = 0;

  for (const slot of CPF_MASK) {
    if (digitIndex >= digits.length) break;
    if (slot === '#') {
      result += digits[digitIndex];
      digitIndex += 1;
    } else {
      result += slot;
    }
  }

  return result;
}

export function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());
}

export function todayIsoDate(): string {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${now.getFullYear()}-${month}-${day}`;
}

export function validateMemberRegistrationForm(
  values: MemberRegistrationFormValues,
  hasPhoto: boolean,
  copy: MemberRegistrationCopy
): MemberRegistrationErrors {
  const errors: MemberRegistrationErrors = {};

  if (!values.fullName.trim()) errors.fullName = copy.fullNameRequired;
  if (!values.phone.trim()) errors.phone = copy.phoneRequired;

  if (values.email.trim() && !isValidEmail(values.email)) {
    errors.email = copy.emailInvalid;
  }

  if (values.birthdate && values.birthdate > todayIsoDate()) {
    errors.birthdate = copy.birthdateFuture;
  }

  if (!values.conversionDate) {
    errors.conversionDate = copy.conversionDateRequired;
  } else if (values.conversionDate > todayIsoDate()) {
    errors.conversionDate = copy.conversionDateFuture;
  }

  if (!values.lgpdConsentAccepted) {
    errors.lgpdConsentAccepted = copy.lgpdRequired;
  }

  if (!hasPhoto) errors.photo = copy.photoRequired;

  return errors;
}

function toAddress(
  values: MemberRegistrationAddressValues
): MemberRegistrationAddress | undefined {
  const address: MemberRegistrationAddress = {
    street: values.street.trim(),
    number: values.number.trim(),
    complement: values.complement.trim(),
    district: values.district.trim(),
    city: values.city.trim(),
    state: values.state.trim(),
    zipCode: values.zipCode.trim(),
  };

  const hasAnyValue = Object.values(address).some((value) => value.length > 0);

  return hasAnyValue ? address : undefined;
}

export function buildMemberRegistrationInput(
  values: MemberRegistrationFormValues
): MemberRegistrationInput {
  const email = values.email.trim();
  const dni = values.dni.trim();

  return {
    fullName: values.fullName.trim(),
    phone: values.phone.trim(),
    email: email || undefined,
    dni: dni || undefined,
    birthdate: values.birthdate
      ? `${values.birthdate}T00:00:00.000Z`
      : undefined,
    conversionDate: values.conversionDate
      ? `${values.conversionDate}T00:00:00.000Z`
      : undefined,
    gender: values.gender || undefined,
    lgpdConsentAccepted: values.lgpdConsentAccepted,
    address: toAddress(values.address),
  };
}
