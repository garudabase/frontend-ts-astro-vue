<script setup lang="ts">
import { ref } from 'vue';
import { AlertTriangle } from '@lucide/vue';
import Button from './ui/Button.vue';
import Card from './ui/Card.vue';

const props = defineProps<{
  labels: {
    dangerZone: string;
    anonymizeBtn: string;
    anonymizeConfirm: string;
  };
}>();

const loading = ref(false);

async function anonymize() {
  if (!window.confirm(props.labels.anonymizeConfirm)) {
    return;
  }

  loading.value = true;
  try {
    await fetch('/api/auth/me', { method: 'DELETE' });
    window.location.href = '/login';
  } finally {
    loading.value = false;
  }
}
</script>

<template>
  <Card class="mt-6 border-destructive/30 p-6">
    <div class="flex flex-wrap items-center justify-between gap-3">
      <div class="flex items-center gap-2.5 text-red-400">
        <AlertTriangle class="h-5 w-5" />
        <h2 class="text-base font-semibold">{{ labels.dangerZone }}</h2>
      </div>
      <Button variant="destructive" size="sm" type="button" :disabled="loading" @click="anonymize">
        {{ labels.anonymizeBtn }}
      </Button>
    </div>
  </Card>
</template>
