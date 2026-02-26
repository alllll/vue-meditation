<script setup lang="ts">
import ChartIcon from "@/icons/ChartIcon.vue";
import ExitIcon from "@/icons/ExitIcon.vue";
import PlayIcon from "@/icons/PlayIcon.vue";
import LogoIcon from "../icons/LogoIcon.vue";
</script>

<template>
  <header class="header-container">
    <LogoIcon />
    <nav class="nav">
      <div class="nav-item"><PlayIcon />Медитация</div>
      <div class="nav-separator"></div>
      <div class="nav-item"><ChartIcon />Статистика</div>
      <div class="nav-separator"></div>
      <div class="nav-item"><ExitIcon /> Выход</div>
    </nav>
  </header>
</template>

<style scoped>
.header-container {
  display: flex;
  justify-content: space-between;
}

.nav {
  padding-top: 48px;
  display: flex;
}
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

.nav-separator {
  background-color: #3a5051;
  width: 3px;
  height: 92px;
}
</style>
