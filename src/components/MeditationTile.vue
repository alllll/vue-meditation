<template>
  <div class="meditation-tile">
    <div class="meditation-title">{{ meditation.title }}</div>
    <div class="meditation-description">{{ meditation.description }}</div>
    <div class="meditation-footer">
      <button class="meditation-button">Начать<StartIcon /></button>
      {{ meditation.duration_min }} мин
    </div>
  </div>
</template>

<script setup lang="ts">
import StartIcon from "@/icons/StartIcon.vue";
import type { Meditation } from "@/interfaces/meditation.interface";

const meditation = defineProps<Meditation>();
</script>

<style scoped>
.meditation-tile {
  display: flex;
  flex-direction: column;
  border: 1px solid #ccc;
  border-radius: 20px;
  background-color: var(--color-card);
  color: #000;
  padding: 16px;
  margin: 8px;
  text-align: left;
}

.meditation-title {
  font-size: 25px;
  font-weight: 500;
}

.meditation-description {
  font-size: 16px;
  font-weight: 500;
  padding-bottom: 16px;
}

.meditation-footer {
  display: flex;
  font-size: 15px;
  font-weight: 500;
  color: var(--color-background);
  justify-content: space-between;
  align-items: center;
}

.meditation-button {
  display: flex;
  gap: 11px;
  border-radius: 10px;
  align-items: center;
  border: none;
  font-size: 15px;
  font-weight: 500;
  background-color: var(--color-background);
  color: var(--color-text);
  padding: 10px 13px 10px 26px;
}

img {
  max-width: 100%;
  height: auto;
}
</style>
