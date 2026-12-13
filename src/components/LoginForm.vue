<script setup lang="ts">
import { ref } from 'vue';
import { AlertCircle, CheckCircle2, ShieldCheck } from '@lucide/vue';
import Alert from './ui/Alert.vue';
import Button from './ui/Button.vue';
import Card from './ui/Card.vue';
import Input from './ui/Input.vue';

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
    forgotPassword: string;
    verifyEmailLink: string;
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
  <Card class="mx-auto mt-8 max-w-md p-6 sm:p-8">
    <div class="mb-6 flex items-center gap-3">
      <div class="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/15 text-primary">
        <ShieldCheck class="h-5 w-5" />
      </div>
      <div>
        <h1 class="text-xl font-bold tracking-tight">
          {{ isRegister ? labels.register : labels.signIn }}
        </h1>
        <p class="text-xs text-muted-foreground">BFF HttpOnly Cookie Session</p>
      </div>
    </div>

    <Alert v-if="errorMsg" variant="destructive" class="mb-4">
      <AlertCircle class="mt-0.5 h-4 w-4 shrink-0" />
      <span>{{ errorMsg }}</span>
    </Alert>

    <Alert v-if="successMsg" variant="success" class="mb-4">
      <CheckCircle2 class="mt-0.5 h-4 w-4 shrink-0" />
      <span>{{ successMsg }}</span>
    </Alert>

    <form class="space-y-4" @submit.prevent="submit">
      <div class="space-y-1.5">
        <label class="block text-sm font-medium text-foreground">{{ labels.email }}</label>
        <Input v-model="email" type="email" required autocomplete="email" placeholder="user@garudabase.dev" />
      </div>

      <div class="space-y-1.5">
        <label class="block text-sm font-medium text-foreground">{{ labels.password }}</label>
        <Input v-model="password" type="password" required minlength="12" autocomplete="current-password" />
      </div>

      <div v-if="!isRegister" class="space-y-1.5">
        <label class="block text-sm font-medium text-foreground">{{ labels.mfaCode }}</label>
        <Input v-model="mfaCode" type="text" maxlength="6" pattern="[0-9]{6}" inputmode="numeric" placeholder="123456" />
      </div>

      <Button type="submit" :disabled="loading" class="w-full">
        {{ loading ? '...' : (isRegister ? labels.register : labels.signIn) }}
      </Button>
    </form>

    <div class="mt-4 flex justify-between text-xs text-muted-foreground">
      <a href="/forgot-password" class="hover:text-primary hover:underline">{{ labels.forgotPassword }}</a>
      <a href="/verify-email" class="hover:text-primary hover:underline">{{ labels.verifyEmailLink }}</a>
    </div>

    <div class="mt-6 flex items-center justify-center gap-2 border-t border-border pt-4 text-sm text-muted-foreground">
      <span>{{ isRegister ? labels.haveAccount : labels.noAccount }}</span>
      <Button
        type="button"
        variant="outline"
        size="sm"
        @click="isRegister = !isRegister; errorMsg = ''; successMsg = '';"
      >
        {{ isRegister ? labels.signIn : labels.register }}
      </Button>
    </div>
  </Card>
</template>
