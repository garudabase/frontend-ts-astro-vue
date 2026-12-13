<script setup lang="ts">
import { ref } from 'vue';
import QRCode from 'qrcode';
import { AlertCircle, CheckCircle2, QrCode } from '@lucide/vue';
import Alert from './ui/Alert.vue';
import Button from './ui/Button.vue';
import Card from './ui/Card.vue';
import Input from './ui/Input.vue';

const props = defineProps<{
  labels: {
    mfaTitle: string;
    mfaSetupBtn: string;
    mfaVerifyBtn: string;
    mfaVerifiedOk: string;
  };
}>();

const qrDataUrl = ref('');
const secret = ref('');
const code = ref('');
const loading = ref(false);
const errorMsg = ref('');
const successMsg = ref('');

async function setupMfa() {
  loading.value = true;
  errorMsg.value = '';
  successMsg.value = '';

  try {
    const res = await fetch('/api/auth/mfa/setup', { method: 'POST' });
    if (!res.ok) {
      errorMsg.value = `Failed (${res.status})`;
      return;
    }
    const data = (await res.json()) as { secret: string; provisioning_uri: string };
    secret.value = data.secret;
    qrDataUrl.value = await QRCode.toDataURL(data.provisioning_uri);
  } finally {
    loading.value = false;
  }
}

async function verifyCode() {
  loading.value = true;
  errorMsg.value = '';
  successMsg.value = '';

  try {
    const res = await fetch('/api/auth/mfa/verify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code: code.value }),
    });
    if (!res.ok) {
      const err = (await res.json().catch(() => ({}))) as { detail?: string };
      errorMsg.value = err.detail ?? `Invalid code (${res.status})`;
      return;
    }
    successMsg.value = props.labels.mfaVerifiedOk;
    code.value = '';
  } finally {
    loading.value = false;
  }
}
</script>

<template>
  <Card class="mb-6 p-6">
    <div class="mb-4 flex flex-wrap items-center justify-between gap-3">
      <div class="flex items-center gap-2.5">
        <QrCode class="h-5 w-5 text-primary" />
        <h2 class="text-lg font-semibold tracking-tight">{{ labels.mfaTitle }}</h2>
      </div>
      <Button variant="outline" size="sm" type="button" :disabled="loading" @click="setupMfa">
        {{ labels.mfaSetupBtn }}
      </Button>
    </div>

    <Alert v-if="errorMsg" variant="destructive" class="mb-4">
      <AlertCircle class="mt-0.5 h-4 w-4 shrink-0" />
      <span>{{ errorMsg }}</span>
    </Alert>

    <Alert v-if="successMsg" variant="success" class="mb-4">
      <CheckCircle2 class="mt-0.5 h-4 w-4 shrink-0" />
      <span>{{ successMsg }}</span>
    </Alert>

    <div v-if="qrDataUrl" class="flex flex-col gap-5 sm:flex-row sm:items-center">
      <img :src="qrDataUrl" alt="TOTP QR Code" class="h-40 w-40 rounded-lg border border-border bg-white p-2" />
      <div class="flex-1 space-y-3">
        <div class="text-xs text-muted-foreground">
          Secret: <code class="rounded bg-secondary px-1.5 py-0.5 text-foreground">{{ secret }}</code>
        </div>
        <form class="flex gap-2" @submit.prevent="verifyCode">
          <Input v-model="code" type="text" maxlength="6" pattern="[0-9]{6}" inputmode="numeric" placeholder="123456" class="max-w-40" />
          <Button type="submit" :disabled="loading">{{ labels.mfaVerifyBtn }}</Button>
        </form>
      </div>
    </div>
  </Card>
</template>
