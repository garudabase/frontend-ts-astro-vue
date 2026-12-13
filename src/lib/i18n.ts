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
    auditLogs: 'Audit Logs',
    roles: 'Roles',
    permissions: 'Effective Permissions',
    activeSessions: 'Active Sessions',
    revoke: 'Revoke',
    revokeAll: 'Logout Everywhere',
    noAccount: 'Need an account?',
    haveAccount: 'Already have an account?',
    registeredOk: 'Account created. Check Mailpit/email for verification token, then sign in.',
    forgotPassword: 'Forgot Password?',
    verifyEmailLink: 'Verify Email',
    resetPasswordTitle: 'Reset Password',
    sendResetToken: 'Send Reset Token',
    resetSentMsg: 'If the email exists, a reset token has been sent.',
    resetToken: 'Reset Token',
    newPassword: 'New Password (min 12 chars)',
    confirmReset: 'Confirm Password Reset',
    resetDoneMsg: 'Password updated and all sessions revoked. You can sign in now.',
    verifyEmailTitle: 'Verify Email Address',
    verificationToken: 'Verification Token',
    verifyNow: 'Verify Email',
    verifiedOk: 'Email verified successfully.',
    mfaTitle: 'Multi-Factor Authentication (TOTP)',
    mfaSetupBtn: 'Setup / Regenerate MFA',
    mfaVerifyBtn: 'Verify 6-Digit Code',
    mfaVerifiedOk: 'TOTP code verified!',
    dangerZone: 'Privacy & Account Removal (ISO 27701 / UU PDP)',
    anonymizeBtn: 'Anonymize & Deactivate Account',
    anonymizeConfirm: 'Are you sure? This will anonymize your email and revoke all active sessions.',
    backToLogin: 'Back to Sign In',
    prev: 'Previous',
    next: 'Next',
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
    auditLogs: 'Log Audit',
    roles: 'Role',
    permissions: 'Permission Aktif',
    activeSessions: 'Sesi Aktif',
    revoke: 'Cabut',
    revokeAll: 'Keluar dari Semua Perangkat',
    noAccount: 'Belum punya akun?',
    haveAccount: 'Sudah punya akun?',
    registeredOk: 'Akun dibuat. Cek Mailpit/email untuk token verifikasi, lalu masuk.',
    forgotPassword: 'Lupa Kata Sandi?',
    verifyEmailLink: 'Verifikasi Email',
    resetPasswordTitle: 'Reset Kata Sandi',
    sendResetToken: 'Kirim Token Reset',
    resetSentMsg: 'Jika email terdaftar, token reset telah dikirim.',
    resetToken: 'Token Reset',
    newPassword: 'Kata Sandi Baru (min. 12 karakter)',
    confirmReset: 'Konfirmasi Reset Kata Sandi',
    resetDoneMsg: 'Kata sandi diperbarui dan semua sesi dicabut. Silakan masuk.',
    verifyEmailTitle: 'Verifikasi Alamat Email',
    verificationToken: 'Token Verifikasi',
    verifyNow: 'Verifikasi Email',
    verifiedOk: 'Email berhasil diverifikasi.',
    mfaTitle: 'Autentikasi Multi-Faktor (TOTP)',
    mfaSetupBtn: 'Aktifkan / Buat Ulang MFA',
    mfaVerifyBtn: 'Verifikasi Kode 6-Digit',
    mfaVerifiedOk: 'Kode TOTP terverifikasi!',
    dangerZone: 'Privasi & Penghapusan Akun (ISO 27701 / UU PDP)',
    anonymizeBtn: 'Anonimkan & Nonaktifkan Akun',
    anonymizeConfirm: 'Yakin? Email Anda akan dianonimkan dan semua sesi aktif akan dicabut.',
    backToLogin: 'Kembali ke Halaman Masuk',
    prev: 'Sebelumnya',
    next: 'Berikutnya',
  },
} as const;

export function t(locale: Locale) {
  return MESSAGES[locale];
}
