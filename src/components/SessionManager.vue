<script setup lang="ts">
import { onMounted, ref } from 'vue';

interface SessionItem {
  id: string;
  ip_address: string | null;
  user_agent: string | null;
  last_seen_at: string;
  expires_at: string;
}

defineProps<{
  labels: {
    activeSessions: string;
    revoke: string;
    revokeAll: string;
    signOut: string;
  };
}>();

const sessions = ref<SessionItem[]>([]);
const loading = ref(true);

async function loadSessions() {
  loading.value = true;
  try {
    const res = await fetch('/api/sessions');
    if (res.status === 401) {
      window.location.href = '/login';
      return;
    }
    const data = (await res.json()) as { sessions?: SessionItem[] };
    sessions.value = data.sessions ?? [];
  } finally {
    loading.value = false;
  }
}

async function revoke(id: string) {
  await fetch(`/api/sessions?id=${encodeURIComponent(id)}`, { method: 'DELETE' });
  await loadSessions();
}

async function revokeAll() {
  await fetch('/api/sessions', { method: 'DELETE' });
  window.location.href = '/login';
}

async function logout() {
  await fetch('/api/auth/logout', { method: 'POST' });
  window.location.href = '/login';
}

onMounted(loadSessions);
</script>

<template>
  <div class="card">
    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem;">
      <h3 style="margin: 0;">{{ labels.activeSessions }}</h3>
      <div style="display: flex; gap: 0.5rem;">
        <button class="btn btn-danger" type="button" @click="revokeAll">{{ labels.revokeAll }}</button>
        <button class="btn" type="button" @click="logout">{{ labels.signOut }}</button>
      </div>
    </div>

    <p v-if="loading" style="color: var(--muted);">Loading...</p>

    <div v-else style="display: grid; gap: 0.75rem;">
      <div
        v-for="s in sessions"
        :key="s.id"
        style="display: flex; justify-content: space-between; align-items: center; padding: 0.75rem; border: 1px solid var(--border); border-radius: 0.5rem;"
      >
        <div>
          <div style="font-size: 0.875rem; font-weight: 600;">{{ s.ip_address ?? 'unknown' }}</div>
          <div style="font-size: 0.75rem; color: var(--muted);">{{ s.user_agent ?? 'N/A' }}</div>
        </div>
        <button class="btn btn-danger" type="button" @click="revoke(s.id)">{{ labels.revoke }}</button>
      </div>
    </div>
  </div>
</template>
