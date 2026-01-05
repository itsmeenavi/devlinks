<script setup lang="ts">
import { ref, onMounted } from 'vue';
import AddLinkForm from './components/AddLinkForm.vue';
import LinkCard from './components/LinkCard.vue';
import { apiService, type DevLink, type CreateLinkRequest } from './services/api';

const links = ref<DevLink[]>([]);
const isLoading = ref(false);
const error = ref<string | null>(null);

const loadLinks = async () => {
  try {
    isLoading.value = true;
    error.value = null;
    links.value = await apiService.getLinks();
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Failed to load links';
    console.error('Failed to load links:', err);
  } finally {
    isLoading.value = false;
  }
};

const handleAddLink = async (linkData: CreateLinkRequest) => {
  try {
    const newLink = await apiService.createLink(linkData);
    links.value.unshift(newLink); // Add to beginning of list
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Failed to add link';
    console.error('Failed to add link:', err);
    throw err; // Re-throw so the form can handle it
  }
};

const handleDeleteLink = async (id: string) => {
  try {
    await apiService.deleteLink(id);
    links.value = links.value.filter(link => link.id !== id);
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Failed to delete link';
    console.error('Failed to delete link:', err);
    throw err; // Re-throw so the card can handle it
  }
};

onMounted(() => {
  loadLinks();
});
</script>

<template>
  <div class="app">
    <header class="app-header">
      <h1 class="app-title">DevLinks</h1>
      <p class="app-subtitle">Your personal collection of developer resources</p>
    </header>

    <main class="app-main">
      <div class="container">
        <AddLinkForm @submit="handleAddLink" />

        <div v-if="error" class="error-message">
          {{ error }}
        </div>

        <div v-if="isLoading" class="loading">
          <div class="spinner"></div>
          <p>Loading your links...</p>
        </div>

        <div v-else-if="links.length === 0" class="empty-state">
          <h2>No links yet</h2>
          <p>Add your first developer resource above!</p>
        </div>

        <div v-else class="links-grid">
          <LinkCard
            v-for="link in links"
            :key="link.id"
            :link="link"
            @delete="handleDeleteLink"
          />
        </div>
      </div>
    </main>
  </div>
</template>

<style scoped>
.app {
  min-height: 100vh;
  background: #f8fafc;
}

.app-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 40px 20px;
  text-align: center;
}

.app-title {
  font-size: 2.5rem;
  font-weight: 700;
  margin: 0 0 8px 0;
}

.app-subtitle {
  font-size: 1.1rem;
  opacity: 0.9;
  margin: 0;
}

.app-main {
  padding: 40px 20px;
}

.container {
  max-width: 800px;
  margin: 0 auto;
}

.error-message {
  background: #fef2f2;
  color: #dc2626;
  padding: 12px 16px;
  border-radius: 6px;
  border: 1px solid #fecaca;
  margin-bottom: 24px;
}

.loading {
  text-align: center;
  padding: 40px 20px;
}

.spinner {
  width: 32px;
  height: 32px;
  border: 3px solid #e5e7eb;
  border-top: 3px solid #3b82f6;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin: 0 auto 16px;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

.empty-state {
  text-align: center;
  padding: 60px 20px;
  color: #6b7280;
}

.empty-state h2 {
  font-size: 1.5rem;
  font-weight: 600;
  margin: 0 0 8px 0;
  color: #374151;
}

.empty-state p {
  margin: 0;
}

.links-grid {
  display: grid;
  gap: 16px;
}

@media (min-width: 640px) {
  .app-header {
    padding: 60px 20px;
  }

  .app-title {
    font-size: 3rem;
  }

  .app-main {
    padding: 60px 20px;
  }

  .links-grid {
    grid-template-columns: repeat(auto-fill, minmax(400px, 1fr));
    gap: 20px;
  }
}
</style>
