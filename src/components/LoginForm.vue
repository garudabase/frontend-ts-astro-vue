<script setup lang="ts">
import { ref } from 'vue';

const props = defineProps<{
  labels: {
    signIn: string;
    register: string;
    email: string;
    password: string;
    mfaCode: string;
    noAccount: string;
    haveAccount: string;
    registeredOk: string;
  };
}>();

const isRegister = ref(false);
const email = ref('');
const password = ref('');
const mfaCode = ref('');
const loading = ref(false);
const errorMsg = ref('');
const successMsg = ref('');

async function submit() {
  loading.value = true;
  errorMsg.value = '';
  successMsg.value = '';

  try {
    const endpoint = isRegister.value ? '/api/auth/register' : '/api/auth/login';
    const body = isRegister.value
      ? { email: email.value, password: password.value }
      : {
          email: email.value,
          password: password.value,
          mfaCode: mfaCode.value.trim() || null,
        };

    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });

    if (!res.ok) {
      const err = (await res.json().catch(() => ({}))) as { detail?: string };
      errorMsg.value = err.detail ?? `Request failed (${res.status})`;
      return;
    }

    if (isRegister.value) {
      successMsg.value = props.labels.registeredOk;
      isRegister.value = false;
      return;
    }

    window.location.href = '/app';
  } finally {
    loading.value = false;
  }
}
</script>

<template>
  <div class="card" style="max-width: 440px; margin: 2rem auto;">
    <h2 style="margin-top: 0;">{{ isRegister ? labels.register : labels.signIn }}</h2>

    <p v-if="errorMsg" style="color: var(--danger); font-size: 0.9rem;">{{ errorMsg }}</p>
    <p v-if="successMsg" style="color: var(--success); font-size: 0.9rem;">{{ successMsg }}</p>

    <form @submit.prevent="submit">
      <label>
        {{ labels.email }}
        <input v-model="email" type="email" required autocomplete="email" />
      </label>

      <label>
        {{ labels.password }}
        <input v-model="password" type="password" required minlength="12" autocomplete="current-password" />
      </label>

      <label v-if="!isRegister">
        {{ labels.mfaCode }}
        <input v-model="mfaCode" type="text" maxlength="6" pattern="[0-9]{6}" inputmode="numeric" />
      </label>

      <button class="btn btn-primary" type="submit" :disabled="loading" style="width: 100%; padding: 0.7rem;">
        {{ loading ? '...' : (isRegister ? labels.register : labels.signIn) }}
      </button>
    </form>

    <div style="margin-top: 1rem; text-align: center; font-size: 0.875rem; color: var(--muted);">
      <span>{{ isRegister ? labels.haveAccount : labels.noAccount }}</span>
      <button
        type="button"
        class="btn"
        style="margin-left: 0.5rem;"
        @click="isRegister = !isRegister; errorMsg = ''; successMsg = '';"
      >
        {{ isRegister ? labels.signIn : labels.register }}
      </button>
    </div>
  </div>
</template>
