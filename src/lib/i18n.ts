export type Locale = 'en' | 'id';

export function resolveLocale(acceptLanguage: string | null, cookieLocale?: string): Locale {
  if (cookieLocale === 'id' || cookieLocale === 'en') {
    return cookieLocale;
  }

  if (acceptLanguage && acceptLanguage.toLowerCase().startsWith('id')) {
    return 'id';
  }

  return 'en';
}

const MESSAGES = {
  en: {
    appTitle: 'GarudaBase Enterprise Portal',
    signIn: 'Sign In',
    register: 'Create Account',
    email: 'Email Address',
    password: 'Password',
    mfaCode: 'MFA Code (if enabled)',
    signOut: 'Sign Out',
    dashboard: 'Security Dashboard',
    roles: 'Roles',
    permissions: 'Effective Permissions',
    activeSessions: 'Active Sessions',
    revoke: 'Revoke',
    revokeAll: 'Logout Everywhere',
    noAccount: 'Need an account?',
    haveAccount: 'Already have an account?',
    registeredOk: 'Account created. Please sign in.',
  },
  id: {
    appTitle: 'Portal Enterprise GarudaBase',
    signIn: 'Masuk',
    register: 'Buat Akun',
    email: 'Alamat Email',
    password: 'Kata Sandi',
    mfaCode: 'Kode MFA (jika aktif)',
    signOut: 'Keluar',
    dashboard: 'Dasbor Keamanan',
    roles: 'Role',
    permissions: 'Permission Aktif',
    activeSessions: 'Sesi Aktif',
    revoke: 'Cabut',
    revokeAll: 'Keluar dari Semua Perangkat',
    noAccount: 'Belum punya akun?',
    haveAccount: 'Sudah punya akun?',
    registeredOk: 'Akun berhasil dibuat. Silakan masuk.',
  },
} as const;

export function t(locale: Locale) {
  return MESSAGES[locale];
}
