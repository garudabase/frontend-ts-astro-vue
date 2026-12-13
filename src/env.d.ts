/// <reference types="astro/client" />

declare namespace App {
  interface Locals {
    locale: 'en' | 'id';
    user: {
      id: string;
      email: string;
      status: string;
      mfa_enabled: boolean;
      roles: string[];
      permissions: string[];
    } | null;
  }
}
