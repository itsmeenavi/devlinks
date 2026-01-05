<template>
  <div class="link-card">
    <div class="link-header">
      <h3 class="link-title">{{ link.title }}</h3>
      <button
        @click="handleDelete"
        class="delete-btn"
        :disabled="isDeleting"
        title="Delete link"
      >
        <svg v-if="!isDeleting" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M3 6h18"></path>
          <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path>
          <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path>
        </svg>
        <div v-else class="spinner"></div>
      </button>
    </div>
    <a :href="link.url" target="_blank" rel="noopener noreferrer" class="link-url">
      {{ link.url }}
    </a>
    <div class="link-meta">
      Added {{ formatDate(link.createdAt) }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import type { DevLink } from '@/services/api';

interface Props {
  link: DevLink;
}

const props = defineProps<Props>();

interface Emits {
  (e: 'delete', id: string): void;
}

const emit = defineEmits<Emits>();

const isDeleting = ref(false);

const handleDelete = async () => {
  if (isDeleting.value) return;

  isDeleting.value = true;
  try {
    emit('delete', props.link.id);
  } finally {
    isDeleting.value = false;
  }
};

const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });
};
</script>

<style scoped>
.link-card {
  background: white;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  padding: 16px;
  transition: box-shadow 0.2s ease;
}

.link-card:hover {
  box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1);
}

.link-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 8px;
}

.link-title {
  font-size: 18px;
  font-weight: 600;
  color: #1f2937;
  margin: 0;
  flex: 1;
  margin-right: 12px;
}

.delete-btn {
  background: none;
  border: none;
  color: #6b7280;
  cursor: pointer;
  padding: 4px;
  border-radius: 4px;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: center;
}

.delete-btn:hover {
  color: #ef4444;
  background: #fef2f2;
}

.delete-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.link-url {
  color: #3b82f6;
  text-decoration: none;
  font-size: 14px;
  word-break: break-all;
  display: block;
  margin-bottom: 8px;
}

.link-url:hover {
  text-decoration: underline;
}

.link-meta {
  font-size: 12px;
  color: #6b7280;
}

.spinner {
  width: 16px;
  height: 16px;
  border: 2px solid #e5e7eb;
  border-top: 2px solid #3b82f6;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}
</style>
