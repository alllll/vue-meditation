<script setup lang="ts">
const { label = "" } = defineProps<{
  label?: string;
}>();
</script>

<template>
  <div class="feeling">
    <div class="feeling-button">
      <slot />
    </div>
    <div class="feeling-label">
      {{ label }}
    </div>
  </div>
</template>

<style scoped>
.feeling {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 5px;
}

.feeling-button {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 62px;
  height: 65px;
  background-color: var(--color-card);
  border-radius: 20px;
  opacity: 0.9;
}

.feeling-label {
  color: var(--color-text);
  font-size: 12px;
}
</style>
