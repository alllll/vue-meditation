<template>
  <RouterLink :to="to" class="nav-link">
    <div class="nav-item">
      <ChartIcon
        :color="isActive ? activeColor : defaultColor"
        :opacity="isActive ? 1 : defaultOpacity"
        :size="size"
      />
      <div :class="isActive ? 'nav-item-label-active' : 'nav-item-label'">
        Статистика
      </div>
    </div>
  </RouterLink>
</template>

<script setup lang="ts">
import ChartIcon from "@/icons/ChartIcon.vue";
import { computed } from "vue";
import { useRoute } from "vue-router";

const props = defineProps<{
  to: string;
  activeColor?: string;
  defaultColor?: string;
  defaultOpacity?: number;
  size?: number;
}>();

const route = useRoute();
const isActive = computed(() => route.path === props.to);

const activeColor = props.activeColor || "#42b983";
const defaultColor = props.defaultColor || "white";
const defaultOpacity = props.defaultOpacity || 0.5;
</script>

<style scoped>
.nav-item {
  display: flex;
  padding: 12px;
  width: 209px;
  flex-direction: column;
  gap: 1px;
  font-size: 22px;
  color: #ffffff;
  align-items: center;
}

.nav-item-label {
  display: flex;
  padding: 12px;
  width: 209px;
  flex-direction: column;
  gap: 1px;
  font-size: 22px;
  color: #ffffff;
  align-items: center;
  opacity: 0.5;
}

.nav-item-label-active {
  display: flex;
  padding: 12px;
  width: 209px;
  flex-direction: column;
  gap: 1px;
  font-size: 22px;
  color: #ffffff;
  align-items: center;
}

.nav-link {
  text-decoration: none;
}
</style>
