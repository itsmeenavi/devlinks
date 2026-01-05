<template>
  <form @submit.prevent="handleSubmit" class="add-link-form">
    <div class="form-group">
      <label for="title" class="form-label">Title</label>
      <input
        id="title"
        v-model="formData.title"
        type="text"
        class="form-input"
        placeholder="e.g., Vue.js Documentation"
        required
        :disabled="isSubmitting"
      />
    </div>

    <div class="form-group">
      <label for="url" class="form-label">URL</label>
      <input
        id="url"
        v-model="formData.url"
        type="url"
        class="form-input"
        placeholder="https://vuejs.org/"
        required
        :disabled="isSubmitting"
      />
    </div>

    <button
      type="submit"
      class="submit-btn"
      :disabled="isSubmitting || !isFormValid"
    >
      <span v-if="!isSubmitting">Add Link</span>
      <div v-else class="spinner"></div>
    </button>
  </form>
</template>

<script setup lang="ts">
import { ref, computed, reactive } from 'vue';

interface Emits {
  (e: 'submit', data: { title: string; url: string }): void;
}

const emit = defineEmits<Emits>();

const formData = reactive({
  title: '',
  url: ''
});

const isSubmitting = ref(false);

const isFormValid = computed(() => {
  return formData.title.trim().length > 0 &&
         formData.url.trim().length > 0 &&
         isValidUrl(formData.url);
});

const isValidUrl = (url: string): boolean => {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
};

const handleSubmit = async () => {
  if (!isFormValid.value || isSubmitting.value) return;

  isSubmitting.value = true;
  try {
    emit('submit', {
      title: formData.title.trim(),
      url: formData.url.trim()
    });

    // Reset form on success
    formData.title = '';
    formData.url = '';
  } finally {
    isSubmitting.value = false;
  }
};
</script>

<style scoped>
.add-link-form {
  background: white;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  padding: 20px;
  margin-bottom: 24px;
}

.form-group {
  margin-bottom: 16px;
}

.form-label {
  display: block;
  font-size: 14px;
  font-weight: 500;
  color: #374151;
  margin-bottom: 6px;
}

.form-input {
  width: 100%;
  padding: 10px 12px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  font-size: 16px;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

.form-input:focus {
  outline: none;
  border-color: #3b82f6;
  box-shadow: 0 0 0 3px rgb(59 130 246 / 0.1);
}

.form-input:disabled {
  background-color: #f9fafb;
  cursor: not-allowed;
}

.submit-btn {
  width: 100%;
  background: #3b82f6;
  color: white;
  border: none;
  padding: 12px 16px;
  border-radius: 6px;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 44px;
}

.submit-btn:hover:not(:disabled) {
  background: #2563eb;
}

.submit-btn:disabled {
  background: #9ca3af;
  cursor: not-allowed;
}

.spinner {
  width: 20px;
  height: 20px;
  border: 2px solid #ffffff;
  border-top: 2px solid transparent;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}
</style>
