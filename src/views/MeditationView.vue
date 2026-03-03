<template>
  <div class="meditation-grid">
    <div v-if="loading">Loading meditations...</div>
    <div v-else-if="!loading && error">
      {{ error }}
    </div>
    <MeditationTile
      v-for="meditation in meditationStore.meditations"
      :key="meditation.id"
      v-bind="meditation"
      class="meditation-tile"
    />
  </div>
</template>

<script setup lang="ts">
import MeditationTile from "@/components/MeditationTile.vue";
import { useMeditationStore } from "@/stores/meditation.store";
import { onMounted, ref } from "vue";

const meditationStore = useMeditationStore();

const loading = ref(false);
const error = ref<string | null>(null);

onMounted(async () => {
  loading.value = true;
  error.value = null;
  try {
    await meditationStore.fetchMeditations();
  } catch (err) {
    error.value = "Failed to fetch meditations";
    console.error(err);
  } finally {
    loading.value = false;
  }
});
</script>

<style scoped>
.meditation-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
  padding: 16px;
}

@media (max-width: 768px) {
  .meditation-grid {
    grid-template-columns: 1fr;
  }
}
</style>
